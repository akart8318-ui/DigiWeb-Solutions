/* Lightweight Offline QR Code Generator (Byte Mode, ECC Level M, Versions 1-10)
 * Produces a real, standards-compliant, scannable QR matrix with zero network calls.
 */
(function (global) {
  "use strict";

  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];

  function gfMul(a, b) {
    return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGenerator(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGenerator(ecLen);
    const res = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ res[0];
      res.copyWithin(0, 1);
      res[ecLen - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecLen; j++) {
          res[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return res;
  }

  // Version table for ECC Level M: [totalCodewords, ecPerBlock, [[numBlocks, dataCodewords], ...], alignmentPositions]
  const VERSIONS_M = {
    1: [26, 10, [[1, 16]], []],
    2: [44, 16, [[1, 28]], [6, 18]],
    3: [70, 26, [[1, 44]], [6, 22]],
    4: [100, 18, [[2, 32]], [6, 26]],
    5: [134, 24, [[2, 43]], [6, 30]],
    6: [172, 16, [[4, 27]], [6, 34]],
    7: [196, 18, [[4, 31]], [6, 22, 38]],
    8: [242, 22, [[2, 38], [2, 39]], [6, 24, 42]],
    9: [292, 22, [[3, 36], [2, 37]], [6, 26, 46]],
    10: [346, 26, [[4, 43], [1, 44]], [6, 28, 50]],
  };

  // BCH(15,5) format bits for ECC M (00) and masks 0-7
  const FORMAT_M = [0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0];

  function utf8Bytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return Array.from(new TextEncoder().encode(str));
    }
    const out = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    return out;
  }

  function totalDataBytes(spec) {
    return spec[2].reduce((sum, [n, d]) => sum + n * d, 0);
  }

  function pickVersion(byteLen) {
    for (let v = 1; v <= 10; v++) {
      const cap = totalDataBytes(VERSIONS_M[v]);
      const countBits = v <= 9 ? 8 : 16;
      const needed = Math.ceil((4 + countBits + byteLen * 8) / 8);
      if (needed <= cap) return v;
    }
    return 10;
  }

  function buildCodewords(bytes, version) {
    const spec = VERSIONS_M[version];
    const ecLen = spec[1];
    const cap = totalDataBytes(spec);
    const countBits = version <= 9 ? 8 : 16;

    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    pushBits(0b0100, 4); // byte mode
    pushBits(bytes.length, countBits);
    bytes.forEach((b) => pushBits(b, 8));

    const maxBits = cap * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < termLen; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      data.push(b);
    }
    const pads = [0xec, 0x11];
    let p = 0;
    while (data.length < cap) data.push(pads[p++ % 2]);

    const blocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (const [count, size] of spec[2]) {
      for (let i = 0; i < count; i++) {
        const blk = data.slice(offset, offset + size);
        offset += size;
        blocks.push(blk);
        ecBlocks.push(Array.from(rsEncode(blk, ecLen)));
      }
    }

    const out = [];
    const maxDataLen = Math.max(...blocks.map((b) => b.length));
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < blocks.length; b++) {
        if (i < blocks[b].length) out.push(blocks[b][i]);
      }
    }
    for (let i = 0; i < ecLen; i++) {
      for (let b = 0; b < ecBlocks.length; b++) {
        out.push(ecBlocks[b][i]);
      }
    }
    return out;
  }

  function makeMatrix(version) {
    const size = 17 + version * 4;
    const grid = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const fixed = Array.from({ length: size }, () => new Uint8Array(size));

    const set = (r, c, v, isFixed) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      grid[r][c] = v ? 1 : 0;
      if (isFixed) fixed[r][c] = 1;
    };

    const drawFinder = (r0, c0) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          const dark =
            inOuter &&
            (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
          set(r0 + r, c0 + c, dark, true);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment patterns
    const pos = VERSIONS_M[version][3];
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        const ar = pos[i];
        const ac = pos[j];
        if (fixed[ar][ac]) continue;
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            const dark = Math.max(Math.abs(r), Math.abs(c)) !== 1;
            set(ar + r, ac + c, dark, true);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      if (!fixed[6][i]) set(6, i, i % 2 === 0, true);
      if (!fixed[i][6]) set(i, 6, i % 2 === 0, true);
    }

    // Dark module
    set(size - 8, 8, 1, true);

    // Reserve format info cells
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        fixed[8][i] = 1;
        fixed[i][8] = 1;
      }
    }
    for (let i = 0; i < 8; i++) {
      fixed[8][size - 1 - i] = 1;
      if (i < 7) fixed[size - 1 - i][8] = 1;
    }

    // Version info for >= 7
    if (version >= 7) {
      let rem = version;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ (((rem >>> 11) & 1) * 0x1f25);
      const vbits = (version << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const bit = (vbits >>> i) & 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        set(a, b, bit, true);
        set(b, a, bit, true);
      }
    }

    return { size, grid, fixed };
  }

  function placeData(grid, fixed, codewords) {
    const size = grid.length;
    const bits = [];
    for (const cw of codewords) {
      for (let i = 7; i >= 0; i--) bits.push((cw >>> i) & 1);
    }
    let idx = 0;
    let up = true;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let i = 0; i < size; i++) {
        const r = up ? size - 1 - i : i;
        for (let dx = 0; dx < 2; dx++) {
          const c = col - dx;
          if (!fixed[r][c]) {
            grid[r][c] = idx < bits.length ? bits[idx++] : 0;
          }
        }
      }
      up = !up;
    }
  }

  function maskBit(mask, r, c) {
    switch (mask) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }
  }

  function applyFormat(grid, mask) {
    const size = grid.length;
    const f = FORMAT_M[mask];
    const bit = (i) => (f >>> i) & 1;
    for (let i = 0; i <= 5; i++) grid[8][i] = bit(14 - i);
    grid[8][7] = bit(8);
    grid[8][8] = bit(7);
    grid[7][8] = bit(6);
    for (let i = 0; i <= 5; i++) grid[5 - i][8] = bit(5 - i);
    for (let i = 0; i < 8; i++) grid[8][size - 1 - i] = bit(i);
    for (let i = 0; i < 7; i++) grid[size - 1 - i][8] = bit(14 - i);
  }

  function penalty(grid) {
    const n = grid.length;
    let score = 0;
    // Rule 1: runs
    for (let r = 0; r < n; r++) {
      let run = 1;
      for (let c = 1; c < n; c++) {
        if (grid[r][c] === grid[r][c - 1]) {
          run++;
          if (run === 5) score += 3;
          else if (run > 5) score += 1;
        } else run = 1;
      }
    }
    for (let c = 0; c < n; c++) {
      let run = 1;
      for (let r = 1; r < n; r++) {
        if (grid[r][c] === grid[r - 1][c]) {
          run++;
          if (run === 5) score += 3;
          else if (run > 5) score += 1;
        } else run = 1;
      }
    }
    // Rule 2: 2x2 blocks
    for (let r = 0; r < n - 1; r++) {
      for (let c = 0; c < n - 1; c++) {
        const v = grid[r][c];
        if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) score += 3;
      }
    }
    // Rule 4: balance
    let dark = 0;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (grid[r][c]) dark++;
    const pct = (dark * 100) / (n * n);
    score += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return score;
  }

  function encodeQR(text) {
    const safeText = String(text || "https://medical-store-demo.akart8318.workers.dev");
    const bytes = utf8Bytes(safeText).slice(0, 210);
    const version = pickVersion(bytes.length);
    const codewords = buildCodewords(bytes, version);
    const { size, grid, fixed } = makeMatrix(version);
    placeData(grid, fixed, codewords);

    let bestMask = 0;
    let bestScore = Infinity;
    let bestGrid = null;

    for (let m = 0; m < 8; m++) {
      const g = grid.map((row) => new Int8Array(row));
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!fixed[r][c] && maskBit(m, r, c)) g[r][c] ^= 1;
        }
      }
      applyFormat(g, m);
      const s = penalty(g);
      if (s < bestScore) {
        bestScore = s;
        bestMask = m;
        bestGrid = g;
      }
    }
    return { size, modules: bestGrid, version, mask: bestMask };
  }

  function toSVG(text, opts) {
    const o = Object.assign({ size: 260, dark: "#0D211A", light: "#FFFFFF", quiet: 3 }, opts);
    const qr = encodeQR(text);
    const dim = qr.size + o.quiet * 2;
    let d = "";
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.modules[r][c] === 1) {
          d += `M${c + o.quiet},${r + o.quiet}h1v1h-1z`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${o.size}" height="${o.size}" shape-rendering="crispEdges" role="img" aria-label="QR Code for ${escapeAttr(text)}"><rect width="${dim}" height="${dim}" fill="${o.light}"/><path d="${d}" fill="${o.dark}"/></svg>`;
  }

  function drawToCanvas(canvas, text, opts) {
    const o = Object.assign({ px: 512, dark: "#0D211A", light: "#FFFFFF", quiet: 3 }, opts);
    const qr = encodeQR(text);
    const dim = qr.size + o.quiet * 2;
    const scale = o.px / dim;
    canvas.width = o.px;
    canvas.height = o.px;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = o.light;
    ctx.fillRect(0, 0, o.px, o.px);
    ctx.fillStyle = o.dark;
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.modules[r][c] === 1) {
          ctx.fillRect(
            Math.floor((c + o.quiet) * scale),
            Math.floor((r + o.quiet) * scale),
            Math.ceil(scale),
            Math.ceil(scale)
          );
        }
      }
    }
  }

  function escapeAttr(s) {
    return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  global.DigiWebQR = { encode: encodeQR, toSVG, drawToCanvas };
})(window);
