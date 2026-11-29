// NR Capitals website - zero-dependency Node.js server with Supabase Cloud Sync
// Run: node server.js   (Node 18+)
'use strict';
process.env.TZ = 'Asia/Kolkata'; // hamesha Indian time (IST), server kahin bhi chale
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// ---------- tiny .env loader ----------
try {
  const env = fs.readFileSync(path.join(__dirname, '.env'), 'utf8');
  for (const line of env.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !line.trim().startsWith('#') && process.env[m[1]] === undefined) process.env[m[1]] = m[2];
  }
} catch (_) { /* .env optional */ }

const PORT = Number(process.env.PORT) || 3000;
const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASS || 'Quark@1997';
const TG_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const TG_CHAT = process.env.TELEGRAM_CHAT_ID || '';
const TRUST_PROXY = process.env.TRUST_PROXY !== '0'; // Render proxy ke liye default ON

const SB_URL = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
const SB_KEY = process.env.SUPABASE_SERVICE_KEY || '';
const CLOUD_ON = !!(SB_URL && SB_KEY);

const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });
const FILES = {
  visits: path.join(DATA_DIR, 'visits.jsonl'),
  events: path.join(DATA_DIR, 'events.jsonl'),
  demos: path.join(DATA_DIR, 'demos.jsonl'),
};

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8',
};

// ---------- Supabase Cloud Sync (website_storage table) ----------
const pendingSync = new Set();
let syncTimer = null;

function sbHeaders(extra) {
  return Object.assign({
    'apikey': SB_KEY,
    'Authorization': 'Bearer ' + SB_KEY,
    'Content-Type': 'application/json'
  }, extra || {});
}

async function sbFetch(query, opts) {
  const res = await fetch(SB_URL + '/rest/v1/website_storage' + query, opts);
  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error('Supabase HTTP ' + res.status + ': ' + txt);
  }
  return res;
}

function readAll(file) {
  try {
    return fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => {
      try { return JSON.parse(l); } catch (_) { return null; }
    }).filter(Boolean);
  } catch (_) { return []; }
}

async function flushCloud() {
  if (!CLOUD_ON || !pendingSync.size) return;
  const keys = Array.from(pendingSync);
  pendingSync.clear();
  for (const key of keys) {
    try {
      const filePath = path.join(DATA_DIR, key);
      const rows = readAll(filePath).slice(-2000); // latest 2000 records safe rakhein
      const payload = [{ key, value: rows, updated_at: new Date().toISOString() }];
      await sbFetch('?on_conflict=key', {
        method: 'POST',
        headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.error('[Supabase Sync Error]', key, e.message);
      pendingSync.add(key);
    }
  }
}

function scheduleSync(file) {
  if (!CLOUD_ON) return;
  pendingSync.add(path.basename(file));
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(flushCloud, 1500);
}

async function cloudBoot() {
  if (!CLOUD_ON) {
    console.log('Cloud Sync: BAND (Supabase keys nahi mili)');
    return;
  }
  try {
    const res = await sbFetch('?select=key,value', { headers: sbHeaders() });
    const rows = await res.json();
    let restored = 0;
    for (const r of rows) {
      if (r && r.key && Array.isArray(r.value)) {
        const lines = r.value.map((item) => JSON.stringify(item)).join('\n');
        fs.writeFileSync(path.join(DATA_DIR, r.key), lines ? lines + '\n' : '');
        restored++;
      }
    }
    console.log('Cloud Sync: CHALU (Supabase website_storage) | Restored files: ' + restored);
  } catch (e) {
    console.error('[Supabase Boot Error]', e.message);
    process.exit(1); // Data overwrite se bachane ke liye fail-safe
  }
}

// ---------- helpers ----------
const IST = 'Asia/Kolkata';
const fmtIST = (d) => new Date(d).toLocaleString('en-IN', { timeZone: IST, day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });
const dayIST = (d) => new Date(d).toLocaleDateString('en-CA', { timeZone: IST }); // YYYY-MM-DD
const clip = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n);

function getIp(req) {
  if (TRUST_PROXY) {
    const xf = req.headers['x-forwarded-for'];
    if (xf) return clip(xf.split(',')[0], 64);
  }
  return clip(req.socket.remoteAddress || '', 64);
}

function deviceOf(ua) {
  ua = ua || '';
  const os = /Android/i.test(ua) ? 'Android' : /iPhone|iPad|iOS/i.test(ua) ? 'iOS'
    : /Windows/i.test(ua) ? 'Windows' : /Mac OS/i.test(ua) ? 'Mac' : /Linux/i.test(ua) ? 'Linux' : 'Other';
  const type = /Mobi|Android|iPhone/i.test(ua) ? 'Mobile' : 'Desktop';
  return `${type} / ${os}`;
}

function sourceOf(ref, host) {
  if (!ref) return 'Direct';
  try {
    const h = new URL(ref).hostname.replace(/^www\./, '');
    if (!h || h === String(host).replace(/:\d+$/, '').replace(/^www\./, '')) return 'Direct';
    return h;
  } catch (_) { return 'Direct'; }
}

function append(file, obj) {
  fs.appendFile(file, JSON.stringify(obj) + '\n', (e) => {
    if (e) console.error('write error:', e.message);
    else scheduleSync(file);
  });
}

function notify(text) {
  text += '\n🕐 ' + fmtIST(Date.now()) + ' IST';
  console.log('[ALERT]', text.replace(/\n/g, ' | '));
  if (!TG_TOKEN || !TG_CHAT) return;
  const body = JSON.stringify({ chat_id: TG_CHAT, text });
  const r = https.request({
    hostname: 'api.telegram.org', path: `/bot${TG_TOKEN}/sendMessage`, method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) },
  }, (res) => res.resume());
  r.on('error', (e) => console.error('telegram error:', e.message));
  r.setTimeout(8000, () => r.destroy());
  r.end(body);
}

// simple in-memory rate limit: max N requests / minute / ip / bucket
const hits = new Map();
function limited(ip, bucket, max) {
  const key = bucket + '|' + ip, now = Date.now();
  const rec = hits.get(key) || { t: now, n: 0 };
  if (now - rec.t > 60000) { rec.t = now; rec.n = 0; }
  rec.n++; hits.set(key, rec);
  return rec.n > max;
}
setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (now - v.t > 120000) hits.delete(k); }, 120000).unref();

function readBody(req, limit = 20000) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => { size += c.length; if (size > limit) { reject(new Error('too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); } catch (_) { reject(new Error('bad json')); } });
    req.on('error', reject);
  });
}

function send(res, code, body, headers = {}) {
  const isObj = typeof body === 'object' && !Buffer.isBuffer(body);
  res.writeHead(code, Object.assign({
    'Content-Type': isObj ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8',
    'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin',
  }, headers));
  res.end(isObj ? JSON.stringify(body) : body);
}

function isAdmin(req) {
  if (!ADMIN_PASS) return false;
  const h = req.headers.authorization || '';
  if (!h.startsWith('Basic ')) return false;
  const [u, ...p] = Buffer.from(h.slice(6), 'base64').toString('utf8').split(':');
  const a = crypto.createHash('sha256').update(u + '\0' + p.join(':')).digest();
  const b = crypto.createHash('sha256').update(ADMIN_USER + '\0' + ADMIN_PASS).digest();
  return crypto.timingSafeEqual(a, b);
}
function askAuth(res) {
  if (!ADMIN_PASS) return send(res, 503, 'Admin band hai. .env me ADMIN_PASS set karein aur server restart karein.');
  send(res, 401, 'Login zaroori hai', { 'WWW-Authenticate': 'Basic realm="NR Capitals Admin", charset="UTF-8"' });
}

// ---------- API ----------
async function api(req, res, url) {
  const ip = getIp(req);
  if (limited(ip, 'api', 60)) return send(res, 429, { ok: false, error: 'Bahut zyada requests. Thodi der baad try karein.' });
  let b;
  try { b = await readBody(req); } catch (e) { return send(res, 400, { ok: false, error: 'Galat data bheja gaya.' }); }
  const ua = clip(req.headers['user-agent'], 200);

  if (url.pathname === '/api/visit') {
    const rec = {
      t: new Date().toISOString(), vid: clip(b.vid, 40), ip, device: deviceOf(ua),
      source: sourceOf(clip(b.ref, 300), req.headers.host), path: clip(b.path, 120) || '/',
      lang: clip(b.lang, 12), screen: clip(b.screen, 20),
    };
    append(FILES.visits, rec);
    notify(`🔔 NR Capitals website par naya visitor\n${rec.device} | Source: ${rec.source}\nIP: ${rec.ip}`);
    return send(res, 200, { ok: true });
  }

  if (url.pathname === '/api/event') {
    const name = clip(b.name, 40).replace(/[^\w\-]/g, '');
    if (!name) return send(res, 400, { ok: false });
    append(FILES.events, { t: new Date().toISOString(), vid: clip(b.vid, 40), ip, name, label: clip(b.label, 80) });
    return send(res, 200, { ok: true });
  }

  if (url.pathname === '/api/demo') {
    if (limited(ip, 'demo', 5)) return send(res, 429, { ok: false, error: 'Bahut baar submit hua. Thodi der baad try karein.' });
    if (clip(b.website, 50)) return send(res, 200, { ok: true });
    const d = {
      t: new Date().toISOString(), name: clip(b.name, 80), shop: clip(b.shop, 100),
      phone: clip(b.phone, 20).replace(/[^\d+]/g, ''), city: clip(b.city, 60),
      slot: clip(b.slot, 30), plan: clip(b.plan, 40), message: clip(b.message, 500), vid: clip(b.vid, 40), ip,
    };
    const digits = d.phone.replace(/^\+?91/, '');
    const errors = {};
    if (d.name.length < 2) errors.name = 'Apna naam likhein.';
    if (d.shop.length < 2) errors.shop = 'Dukaan ka naam likhein.';
    if (!/^[6-9]\d{9}$/.test(digits)) errors.phone = '10 digit ka sahi mobile number likhein.';
    if (Object.keys(errors).length) return send(res, 422, { ok: false, errors });
    d.phone = digits;
    append(FILES.demos, d);
    notify(`📅 NAYI DEMO BOOKING\nNaam: ${d.name}\nDukaan: ${d.shop}${d.city ? ' (' + d.city + ')' : ''}\nMobile: ${d.phone}\nSamay: ${d.slot || '-'} | Plan: ${d.plan || '-'}\n${d.message ? 'Msg: ' + d.message : ''}`);
    return send(res, 200, { ok: true });
  }
  return send(res, 404, { ok: false });
}

// ---------- admin ----------
function adminData() {
  const visits = readAll(FILES.visits), events = readAll(FILES.events), demos = readAll(FILES.demos);
  const today = dayIST(Date.now());
  const uniq = (arr) => new Set(arr.map((x) => x.vid || x.ip)).size;
  const todayVisits = visits.filter((v) => dayIST(v.t) === today);
  const evCount = (n) => uniq(events.filter((e) => e.name === n));
  return {
    totals: {
      visitsToday: todayVisits.length, visitsAll: visits.length,
      uniqueToday: uniq(todayVisits), uniqueAll: uniq(visits), demos: demos.length,
      sawPricing: evCount('view_pricing'), clickedDemo: evCount('click_book_demo'),
    },
    demos: demos.slice(-200).reverse(),
    visits: visits.slice(-200).reverse(),
    events: events.slice(-200).reverse(),
  };
}
const csvCell = (v) => { v = String(v == null ? '' : v); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };

// ---------- static ----------
function serveStatic(req, res, url) {
  let p = decodeURIComponent(url.pathname);
  if (p === '/') p = '/index.html';
  const file = path.normalize(path.join(PUBLIC_DIR, p));
  if (!file.startsWith(PUBLIC_DIR + path.sep)) return send(res, 403, 'Forbidden');
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return send(res, 404, 'Page nahi mila (404)');
    const ext = path.extname(file).toLowerCase();
    const headers = {
      'Content-Type': MIME[ext] || 'application/octet-stream', 'Content-Length': st.size,
      'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=86400',
    };
    if (ext === '.html') headers['Content-Security-Policy'] =
      "default-src 'self'; img-src 'self' data:; style-src 'self' https://fonts.googleapis.com; " +
      "font-src https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; frame-ancestors 'self'; form-action 'self'";
    res.writeHead(200, headers);
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

// ---------- server ----------
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/admin') || url.pathname === '/admin' || url.pathname === '/admin/') {
      if (!isAdmin(req)) return askAuth(res);
      if (url.pathname === '/api/admin/data') return send(res, 200, adminData(), { 'Cache-Control': 'no-store' });
      if (url.pathname === '/api/admin/demos.csv') {
        const rows = readAll(FILES.demos);
        const head = ['Time', 'Name', 'Shop', 'Phone', 'City', 'Slot', 'Plan', 'Message'];
        const csv = '\ufeff' + [head.map(csvCell).join(',')].concat(rows.map((r) =>
          [fmtIST(r.t) + ' IST', r.name, r.shop, r.phone, r.city, r.slot, r.plan, r.message].map(csvCell).join(','))).join('\r\n');
        return send(res, 200, csv, { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="demo-requests.csv"' });
      }
      if (url.pathname === '/admin' || url.pathname === '/admin/') {
        const html = fs.readFileSync(path.join(__dirname, 'views', 'admin.html'));
        return send(res, 200, html, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' });
      }
      return send(res, 404, 'Not found');
    }
    if (url.pathname.startsWith('/api/')) {
      if (req.method !== 'POST') return send(res, 405, { ok: false });
      return api(req, res, url);
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');
    serveStatic(req, res, url);
  } catch (e) {
    console.error(e);
    send(res, 500, 'Server error');
  }
});

process.on('SIGTERM', async () => { await flushCloud(); process.exit(0); });
process.on('SIGINT', async () => { await flushCloud(); process.exit(0); });

(async function start() {
  await cloudBoot();
  server.listen(PORT, () => {
    console.log(`\nNR Capitals website chalu hai:  http://localhost:${PORT}`);
    console.log(ADMIN_PASS ? `Admin dashboard:               http://localhost:${PORT}/admin`
      : '⚠️  ADMIN_PASS set nahi hai, isliye /admin band hai.');
    console.log(TG_TOKEN && TG_CHAT ? 'Telegram alerts: ON\n' : 'Telegram alerts: OFF (optional, README dekhein)\n');
  });
})();
