export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  /** Secret set via Cloudflare Worker Secrets (never commit values) */
  RESEND_API_KEY?: string;
  /** Optional verified sender address (defaults to Resend onboarding sender) */
  EMAIL_FROM?: string;
  /** Destination inbox for DigiWeb Solutions */
  NOTIFY_EMAIL?: string;
}

const DEFAULT_NOTIFY_EMAIL = 'digiwebsolutions9@gmail.com';
const DEFAULT_FROM_EMAIL = 'DigiWeb Solutions <onboarding@resend.dev>';
const MAX_BODY_BYTES = 16 * 1024; // 16 KB
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const EMAIL_REGEX = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{6,25}$/;

const ALLOWED_SERVICES = new Set([
  'Digital Marketing & Meta Ads',
  'Video, Reels & Creative Design',
  'SEO, Analytics & Local Visibility',
  'Full-Stack Website & AI Integration',
  'Both Digital Marketing & Website',
]);

const API_SECURITY_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
};

function json(data: unknown, status = 200, extraHeaders?: Record<string, string>) {
  return new Response(JSON.stringify(data), {
    status,
    headers: extraHeaders ? { ...API_SECURITY_HEADERS, ...extraHeaders } : API_SECURITY_HEADERS,
  });
}

function methodNotAllowed(allow: string) {
  return json({ ok: false, error: 'Method not allowed.' }, 405, { Allow: allow });
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderControls(input: string): string {
  return input.replace(/[\r\n\0\t]+/g, ' ').trim();
}

function readOptionalString(value: unknown, maxLen: number): string | null {
  if (value === undefined || value === null || value === '') return '';
  if (typeof value !== 'string') return null;
  return value.trim().slice(0, maxLen);
}

function isAllowedOrigin(request: Request, requestUrl: URL): boolean {
  const fetchSite = request.headers.get('Sec-Fetch-Site');
  if (fetchSite === 'cross-site') return false;

  const origin = request.headers.get('Origin');
  if (!origin) return true; // Non-browser clients / same-origin requests without Origin

  try {
    const originUrl = new URL(origin);
    if (originUrl.origin === requestUrl.origin) return true;
    // Allow local development previews
    if (
      (originUrl.hostname === 'localhost' || originUrl.hostname === '127.0.0.1') &&
      (originUrl.protocol === 'http:' || originUrl.protocol === 'https:')
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

async function parseSafeJson(
  request: Request
): Promise<{ ok: true; data: Record<string, unknown> } | { ok: false; response: Response }> {
  const contentType = request.headers.get('Content-Type') ?? '';
  if (!contentType.toLowerCase().startsWith('application/json')) {
    return {
      ok: false,
      response: json({ ok: false, error: 'Content-Type must be application/json.' }, 415),
    };
  }

  const contentLength = Number(request.headers.get('Content-Length') ?? '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return {
      ok: false,
      response: json({ ok: false, error: 'Request payload is too large.' }, 413),
    };
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return { ok: false, response: json({ ok: false, error: 'Unable to read request body.' }, 400) };
  }

  if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
    return {
      ok: false,
      response: json({ ok: false, error: 'Request payload is too large.' }, 413),
    };
  }

  try {
    const parsed = JSON.parse(rawText) as unknown;
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, response: json({ ok: false, error: 'Invalid JSON object.' }, 400) };
    }
    return { ok: true, data: parsed as Record<string, unknown> };
  } catch {
    return { ok: false, response: json({ ok: false, error: 'Invalid JSON request body.' }, 400) };
  }
}

async function hashKey(input: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 32);
}

async function checkRateLimit(
  request: Request,
  env: Env,
  route: string
): Promise<{ allowed: true } | { allowed: false; retryAfterSec: number }> {
  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const key = await hashKey(`${route}:${ip}`);
  const now = Date.now();
  const windowThreshold = now - RATE_LIMIT_WINDOW_MS;

  try {
    const existing = await env.DB.prepare(
      `SELECT count, window_start FROM rate_limits WHERE key = ?`
    )
      .bind(key)
      .first<{ count: number; window_start: number }>();

    if (!existing || existing.window_start < windowThreshold) {
      await env.DB.prepare(
        `INSERT INTO rate_limits (key, count, window_start)
         VALUES (?, 1, ?)
         ON CONFLICT(key) DO UPDATE SET count = 1, window_start = excluded.window_start`
      )
        .bind(key, now)
        .run();
      return { allowed: true };
    }

    if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
      const retryAfterSec = Math.max(
        1,
        Math.ceil((existing.window_start + RATE_LIMIT_WINDOW_MS - now) / 1000)
      );
      return { allowed: false, retryAfterSec };
    }

    await env.DB.prepare(`UPDATE rate_limits SET count = count + 1 WHERE key = ?`)
      .bind(key)
      .run();
    return { allowed: true };
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'rate_limit_error',
        route,
        message: err instanceof Error ? err.message : 'unknown',
      })
    );
    // Allow request through if rate-limit table check encounters a transient error
    return { allowed: true };
  }
}

async function sendEmailViaResend(
  env: Env,
  subject: string,
  html: string,
  replyTo?: string
): Promise<{ sent: boolean; status: string }> {
  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false, status: 'not_configured' };
  }

  const toEmail = env.NOTIFY_EMAIL?.trim() || DEFAULT_NOTIFY_EMAIL;
  const fromEmail = env.EMAIL_FROM?.trim() || DEFAULT_FROM_EMAIL;
  const safeSubject = stripHeaderControls(subject).slice(0, 180);

  try {
    const payload: Record<string, unknown> = {
      from: fromEmail,
      to: [toEmail],
      subject: safeSubject,
      html,
    };
    if (replyTo && EMAIL_REGEX.test(replyTo)) {
      payload.reply_to = stripHeaderControls(replyTo);
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error(
        JSON.stringify({
          event: 'resend_error',
          status: res.status,
          detail: errText.slice(0, 200),
        })
      );
      return { sent: false, status: `resend_${res.status}` };
    }
    return { sent: true, status: 'sent' };
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'resend_exception',
        message: err instanceof Error ? err.message : 'unknown',
      })
    );
    return { sent: false, status: 'email_failed' };
  }
}

async function handleCreateInquiry(request: Request, env: Env, url: URL): Promise<Response> {
  if (!isAllowedOrigin(request, url)) {
    return json({ ok: false, error: 'Forbidden origin.' }, 403);
  }

  const parsed = await parseSafeJson(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  // Honeypot trap — silently succeed for automated spam bots without writing or emailing
  const honeypot = readOptionalString(body.website, 200);
  if (honeypot && honeypot.length > 0) {
    return json({ ok: true }, 201);
  }

  const rate = await checkRateLimit(request, env, 'inquiries');
  if (!rate.allowed) {
    return json(
      { ok: false, error: 'Too many submissions. Please try again shortly.' },
      429,
      { 'Retry-After': String(rate.retryAfterSec) }
    );
  }

  const name = readOptionalString(body.name, 120);
  const email = readOptionalString(body.email, 160);
  const phone = readOptionalString(body.phone, 25);
  const service = readOptionalString(body.service, 120);
  const details = readOptionalString(body.details, 2500);
  const sourcePage = readOptionalString(body.sourcePage, 60);

  if (
    name === null ||
    email === null ||
    phone === null ||
    service === null ||
    details === null ||
    sourcePage === null
  ) {
    return json({ ok: false, error: 'Invalid input types.' }, 400);
  }

  if (!name) return json({ ok: false, error: 'Name is required.' }, 400);
  if (!email && !phone) {
    return json({ ok: false, error: 'Provide either an email address or a phone number.' }, 400);
  }
  if (email && !EMAIL_REGEX.test(email)) {
    return json({ ok: false, error: 'Enter a valid email address.' }, 400);
  }
  if (phone && !PHONE_REGEX.test(phone)) {
    return json({ ok: false, error: 'Enter a valid phone number.' }, 400);
  }
  if (!service || !ALLOWED_SERVICES.has(service)) {
    return json({ ok: false, error: 'Select a valid service option.' }, 400);
  }

  const safeSource = sourcePage || 'home';

  let insertId: number | null = null;
  try {
    const result = await env.DB.prepare(
      `INSERT INTO inquiries (name, email, phone, service, details, source_page, email_sent, email_status)
       VALUES (?, ?, ?, ?, ?, ?, 0, 'pending')`
    )
      .bind(name, email || null, phone || null, service, details || null, safeSource)
      .run();
    insertId = Number(result.meta?.last_row_id ?? 0) || null;
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'd1_insert_inquiry_error',
        message: err instanceof Error ? err.message : 'unknown',
      })
    );
    return json({ ok: false, error: 'Unable to process inquiry right now.' }, 500);
  }

  const emailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #14213D; max-width: 600px; margin: 0 auto; padding: 24px; background: #F7F4EE; border-radius: 16px;">
      <h2 style="margin: 0 0 8px; color: #14213D;">New Inquiry — DigiWeb Solutions</h2>
      <p style="margin: 0 0 20px; color: #FF5A1F; font-weight: 600;">${escapeHtml(service)}</p>
      <table style="width: 100%; border-collapse: collapse; background: #FFFFFF; border-radius: 12px; overflow: hidden;">
        <tr><td style="padding: 12px 16px; border-bottom: 1px solid #eee; font-weight: 600;">Inquiry ID</td><td style="padding: 12px 16px; border-bottom: 1px solid #eee;">#${insertId ?? 'new'}</td></tr>
        <tr><td style="padding: 12px 16px; border-bottom: 1px solid #eee; font-weight: 600;">Name</td><td style="padding: 12px 16px; border-bottom: 1px solid #eee;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 12px 16px; border-bottom: 1px solid #eee; font-weight: 600;">Email</td><td style="padding: 12px 16px; border-bottom: 1px solid #eee;">${escapeHtml(email || 'Not provided')}</td></tr>
        <tr><td style="padding: 12px 16px; border-bottom: 1px solid #eee; font-weight: 600;">Phone</td><td style="padding: 12px 16px; border-bottom: 1px solid #eee;">${escapeHtml(phone || 'Not provided')}</td></tr>
        <tr><td style="padding: 12px 16px; border-bottom: 1px solid #eee; font-weight: 600;">Source Page</td><td style="padding: 12px 16px; border-bottom: 1px solid #eee;">${escapeHtml(safeSource)}</td></tr>
        <tr><td style="padding: 12px 16px; font-weight: 600; vertical-align: top;">Project Details</td><td style="padding: 12px 16px; white-space: pre-wrap;">${escapeHtml(details || 'No extra details provided.')}</td></tr>
      </table>
    </div>
  `;

  const emailResult = await sendEmailViaResend(
    env,
    `New DigiWeb Solutions Inquiry: ${stripHeaderControls(name)} — ${stripHeaderControls(service)}`,
    emailHtml,
    email || undefined
  );

  if (insertId) {
    try {
      await env.DB.prepare(
        `UPDATE inquiries SET email_sent = ?, email_status = ? WHERE id = ?`
      )
        .bind(emailResult.sent ? 1 : 0, emailResult.status, insertId)
        .run();
    } catch {
      // Non-fatal; record is already safely saved in D1
    }
  }

  // Return minimal public confirmation (no internal IDs or upstream provider details)
  return json({ ok: true }, 201);
}

async function handleGetTestimonials(env: Env): Promise<Response> {
  try {
    const { results } = await env.DB.prepare(
      `SELECT id, client_name, business_name, service_used, rating, quote, created_at
       FROM testimonials
       WHERE status = 'approved'
       ORDER BY created_at DESC
       LIMIT 30`
    ).all();
    return json({ ok: true, testimonials: results ?? [] });
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'd1_select_testimonials_error',
        message: err instanceof Error ? err.message : 'unknown',
      })
    );
    return json({ ok: false, testimonials: [], error: 'Unable to load testimonials.' }, 500);
  }
}

async function handleCreateTestimonial(request: Request, env: Env, url: URL): Promise<Response> {
  if (!isAllowedOrigin(request, url)) {
    return json({ ok: false, error: 'Forbidden origin.' }, 403);
  }

  const parsed = await parseSafeJson(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  // Honeypot trap
  const honeypot = readOptionalString(body.website, 200);
  if (honeypot && honeypot.length > 0) {
    return json({ ok: true, status: 'pending' }, 201);
  }

  const rate = await checkRateLimit(request, env, 'testimonials');
  if (!rate.allowed) {
    return json(
      { ok: false, error: 'Too many submissions. Please try again shortly.' },
      429,
      { 'Retry-After': String(rate.retryAfterSec) }
    );
  }

  const clientName = readOptionalString(body.clientName, 120);
  const businessName = readOptionalString(body.businessName, 120);
  const serviceUsed = readOptionalString(body.serviceUsed, 120);
  const quote = readOptionalString(body.quote, 1200);

  if (clientName === null || businessName === null || serviceUsed === null || quote === null) {
    return json({ ok: false, error: 'Invalid input types.' }, 400);
  }

  const ratingRaw = Number(body.rating ?? 5);
  const rating = Number.isInteger(ratingRaw) && ratingRaw >= 1 && ratingRaw <= 5 ? ratingRaw : 5;

  if (!clientName) return json({ ok: false, error: 'Your name is required.' }, 400);
  if (!serviceUsed || !ALLOWED_SERVICES.has(serviceUsed)) {
    return json({ ok: false, error: 'Select a valid service option.' }, 400);
  }
  if (quote.length < 15) {
    return json(
      { ok: false, error: 'Please write at least 15 characters about your experience.' },
      400
    );
  }

  let insertId: number | null = null;
  try {
    const result = await env.DB.prepare(
      `INSERT INTO testimonials (client_name, business_name, service_used, rating, quote, status)
       VALUES (?, ?, ?, ?, ?, 'pending')`
    )
      .bind(clientName, businessName || null, serviceUsed, rating, quote)
      .run();
    insertId = Number(result.meta?.last_row_id ?? 0) || null;
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'd1_insert_testimonial_error',
        message: err instanceof Error ? err.message : 'unknown',
      })
    );
    return json({ ok: false, error: 'Unable to save review right now.' }, 500);
  }

  await sendEmailViaResend(
    env,
    `New Client Review Pending Approval: ${stripHeaderControls(clientName)} (${rating}/5)`,
    `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #14213D; max-width: 600px; margin: 0 auto; padding: 24px; background: #F7F4EE; border-radius: 16px;">
        <h2 style="margin: 0 0 8px;">New Testimonial Submitted (#${insertId ?? 'new'})</h2>
        <p style="margin: 0 0 16px; color: #FF5A1F; font-weight: 600;">Status: Pending manual approval</p>
        <p><strong>Client:</strong> ${escapeHtml(clientName)}${businessName ? ` — ${escapeHtml(businessName)}` : ''}</p>
        <p><strong>Service:</strong> ${escapeHtml(serviceUsed)} | <strong>Rating:</strong> ${rating}/5</p>
        <blockquote style="background: #fff; padding: 14px 18px; border-left: 4px solid #FF5A1F; border-radius: 8px; margin: 16px 0;">${escapeHtml(quote)}</blockquote>
      </div>
    `
  );

  return json({ ok: true, status: 'pending' }, 201);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return methodNotAllowed('GET, HEAD');
      }
      if (request.method === 'HEAD') {
        return new Response(null, { status: 200, headers: API_SECURITY_HEADERS });
      }
      return json({ ok: true });
    }

    if (url.pathname === '/api/inquiries') {
      if (request.method !== 'POST') {
        return methodNotAllowed('POST');
      }
      return handleCreateInquiry(request, env, url);
    }

    if (url.pathname === '/api/testimonials') {
      if (request.method === 'GET') {
        return handleGetTestimonials(env);
      }
      if (request.method === 'POST') {
        return handleCreateTestimonial(request, env, url);
      }
      return methodNotAllowed('GET, POST');
    }

    if (url.pathname.startsWith('/api/')) {
      return json({ ok: false, error: 'Not found.' }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
