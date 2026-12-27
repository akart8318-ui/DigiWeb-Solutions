export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  /** Secret set via: npx wrangler secret put RESEND_API_KEY */
  RESEND_API_KEY?: string;
  /** Optional custom verified sender address (defaults to Resend onboarding sender) */
  EMAIL_FROM?: string;
  /** Destination inbox for DigiWeb Solutions */
  NOTIFY_EMAIL?: string;
}

const DEFAULT_NOTIFY_EMAIL = 'digiwebsolutions9@gmail.com';
const DEFAULT_FROM_EMAIL = 'DigiWeb Solutions <onboarding@resend.dev>';

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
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

  try {
    const payload: Record<string, unknown> = {
      from: fromEmail,
      to: [toEmail],
      subject,
      html,
    };
    if (replyTo && replyTo.includes('@')) {
      payload.reply_to = replyTo;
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
      return { sent: false, status: `resend_${res.status}:${errText.slice(0, 120)}` };
    }
    return { sent: true, status: 'sent' };
  } catch (err) {
    return {
      sent: false,
      status: err instanceof Error ? err.message.slice(0, 120) : 'email_failed',
    };
  }
}

async function handleCreateInquiry(request: Request, env: Env): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'Invalid JSON request body.' }, 400);
  }

  const name = String(body.name ?? '').trim().slice(0, 120);
  const email = String(body.email ?? '').trim().slice(0, 160);
  const phone = String(body.phone ?? '').trim().slice(0, 40);
  const service = String(body.service ?? '').trim().slice(0, 120);
  const details = String(body.details ?? '').trim().slice(0, 2500);
  const sourcePage = String(body.sourcePage ?? 'home').trim().slice(0, 60);

  if (!name) {
    return json({ ok: false, error: 'Name is required.' }, 400);
  }
  if (!email && !phone) {
    return json({ ok: false, error: 'Provide either an email address or a phone number.' }, 400);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: 'Enter a valid email address.' }, 400);
  }
  if (!service) {
    return json({ ok: false, error: 'Select the service you need.' }, 400);
  }

  let insertId: number | null = null;
  try {
    const result = await env.DB.prepare(
      `INSERT INTO inquiries (name, email, phone, service, details, source_page, email_sent, email_status)
       VALUES (?, ?, ?, ?, ?, ?, 0, 'pending')`
    )
      .bind(name, email || null, phone || null, service, details || null, sourcePage)
      .run();
    insertId = Number(result.meta?.last_row_id ?? 0) || null;
  } catch (err) {
    return json(
      {
        ok: false,
        error: 'Database storage failed.',
        detail: err instanceof Error ? err.message : 'Unknown D1 error',
      },
      500
    );
  }

  // Send direct notification email to digiwebsolutions9@gmail.com
  const emailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #14213D; max-width: 600px; margin: 0 auto; padding: 24px; background: #F7F4EE; border-radius: 16px;">
      <h2 style="margin: 0 0 8px; color: #14213D;">New Inquiry — DigiWeb Solutions</h2>
      <p style="margin: 0 0 20px; color: #FF5A1F; font-weight: 600;">${escapeHtml(service)}</p>
      <table style="width: 100%; border-collapse: collapse; background: #FFFFFF; border-radius: 12px; overflow: hidden;">
        <tr><td style="padding: 12px 16px; border-bottom: 1px solid #eee; font-weight: 600;">Inquiry ID</td><td style="padding: 12px 16px; border-bottom: 1px solid #eee;">#${insertId ?? 'new'}</td></tr>
        <tr><td style="padding: 12px 16px; border-bottom: 1px solid #eee; font-weight: 600;">Name</td><td style="padding: 12px 16px; border-bottom: 1px solid #eee;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 12px 16px; border-bottom: 1px solid #eee; font-weight: 600;">Email</td><td style="padding: 12px 16px; border-bottom: 1px solid #eee;">${escapeHtml(email || 'Not provided')}</td></tr>
        <tr><td style="padding: 12px 16px; border-bottom: 1px solid #eee; font-weight: 600;">Phone</td><td style="padding: 12px 16px; border-bottom: 1px solid #eee;">${escapeHtml(phone || 'Not provided')}</td></tr>
        <tr><td style="padding: 12px 16px; border-bottom: 1px solid #eee; font-weight: 600;">Source Page</td><td style="padding: 12px 16px; border-bottom: 1px solid #eee;">${escapeHtml(sourcePage)}</td></tr>
        <tr><td style="padding: 12px 16px; font-weight: 600; vertical-align: top;">Project Details</td><td style="padding: 12px 16px; white-space: pre-wrap;">${escapeHtml(details || 'No extra details provided.')}</td></tr>
      </table>
    </div>
  `;

  const emailResult = await sendEmailViaResend(
    env,
    `New DigiWeb Solutions Inquiry: ${name} — ${service}`,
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

  return json(
    {
      ok: true,
      id: insertId,
      saved: true,
      emailSent: emailResult.sent,
      emailStatus: emailResult.status,
    },
    201
  );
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
    return json(
      {
        ok: false,
        testimonials: [],
        error: err instanceof Error ? err.message : 'Unable to load testimonials',
      },
      500
    );
  }
}

async function handleCreateTestimonial(request: Request, env: Env): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'Invalid JSON request body.' }, 400);
  }

  const clientName = String(body.clientName ?? '').trim().slice(0, 120);
  const businessName = String(body.businessName ?? '').trim().slice(0, 120);
  const serviceUsed = String(body.serviceUsed ?? '').trim().slice(0, 120);
  const quote = String(body.quote ?? '').trim().slice(0, 1200);
  const ratingRaw = Number(body.rating ?? 5);
  const rating = Number.isFinite(ratingRaw) ? Math.min(5, Math.max(1, Math.round(ratingRaw))) : 5;

  if (!clientName) return json({ ok: false, error: 'Your name is required.' }, 400);
  if (!serviceUsed) return json({ ok: false, error: 'Select the service you used.' }, 400);
  if (quote.length < 15) {
    return json({ ok: false, error: 'Please write at least 15 characters about your experience.' }, 400);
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
    return json(
      {
        ok: false,
        error: 'Unable to save review.',
        detail: err instanceof Error ? err.message : 'Unknown D1 error',
      },
      500
    );
  }

  const emailResult = await sendEmailViaResend(
    env,
    `New Client Review Pending Approval: ${clientName} (${rating}/5)`,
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

  return json(
    {
      ok: true,
      id: insertId,
      saved: true,
      status: 'pending',
      emailSent: emailResult.sent,
    },
    201
  );
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/health' && request.method === 'GET') {
      return json({
        ok: true,
        service: 'digiweb-solutions',
        dbBound: Boolean(env.DB),
        emailConfigured: Boolean(env.RESEND_API_KEY),
      });
    }

    if (url.pathname === '/api/inquiries' && request.method === 'POST') {
      return handleCreateInquiry(request, env);
    }

    if (url.pathname === '/api/testimonials' && request.method === 'GET') {
      return handleGetTestimonials(env);
    }

    if (url.pathname === '/api/testimonials' && request.method === 'POST') {
      return handleCreateTestimonial(request, env);
    }

    if (url.pathname.startsWith('/api/')) {
      return json({ ok: false, error: 'Not found' }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
