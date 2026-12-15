// Blue Creative Agency — site + yönetim paneli (Cloudflare Worker + D1)
import CONTENT from './content.json';
import SEED from './seed.json';

const SCHEMA_VERSION = '1';
const KINDS = ['services', 'groups', 'packages', 'refs', 'slides', 'faq'];
const PUBLIC_SETTINGS = ['wa_ring', 'phone', 'email', 'address', 'whatsapp', 'instagram_url', 'facebook_url', 'linkedin_url', 'tiktok_url', 'youtube_url', 'appt_enabled'];
const DEMO_EMAIL = 'demo@bluecreativeagency.com', DEMO_PW = 'demo1234';
const DEMO_MSG = 'Bu bir demo hesabı: yapılan değişiklikler kaydedilmez. Gerçek düzenleme için yönetici hesabıyla giriş yapın.';
const ADMIN_ONLY_SETTINGS = ['notify_email', 'resend_key', 'mail_from', 'ig_token', 'youtube_channel'];
const DEFAULT_SETTINGS = {
  phone: '0532 399 13 41', email: 'info@kiyireklamcilik.com', whatsapp: '905323991341',
  address: 'Körfez Mh. Salim Dervişoğlu Cd. No:25, Nefise Yıldız İş Merkezi Kat:2 Daire:3, İzmit / Kocaeli',
  demo_enabled: '1', wa_ring: "BLUE CREATIVE ● WHATSAPP'TAN YAZIN ●",
  appt_enabled: '1', appt_days: '1,2,3,4,5', appt_start: '10:00', appt_end: '17:00', appt_slot: '30', appt_horizon: '21', appt_closed: '',
  mail_from: 'Blue Creative <onboarding@resend.dev>'
};
const STATUSES = ['yeni', 'arandi', 'teklif', 'anlasildi', 'olumsuz'];
const BOT = /bot|crawl|spider|slurp|preview|curl|wget|python|headless|lighthouse|monitor/i;

// ---------- helpers ----------
const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers } });
const bad = (msg, status = 400) => json({ error: msg }, status);
const now = () => Math.floor(Date.now() / 1000);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clip = (s, n = 2000) => String(s ?? '').slice(0, n);
const todayTR = (d = new Date()) => new Date(d.getTime() + 3 * 3600e3).toISOString().slice(0, 10); // Türkiye UTC+3
const UNDERLINE = '<svg viewBox="0 0 300 24" aria-hidden="true"><path d="M4 16c60-10 150-14 292-6"/></svg>';
const rich = v => esc(v).replace(/\[\[(.+?)\]\]/g, (_, t) => `<em>${t}${UNDERLINE}</em>`).replace(/\n/g, '<br>');
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const randHex = n => hex(crypto.getRandomValues(new Uint8Array(n)));
async function sha256(s) { return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))); }
async function pbkdf2(password, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 100000 }, key, 256);
  return b64(bits);
}
function safeEq(a, b) { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
const cookie = (req, name) => (req.headers.get('cookie') || '').split(/;\s*/).map(c => c.split('=')).find(c => c[0] === name)?.[1];

// ---------- schema ----------
let ready = false;
async function ensure(env) {
  if (ready) return;
  const v = await env.DB.prepare("SELECT v FROM kv WHERE k='meta:schema'").first().catch(() => null);
  if (v && v.v === SCHEMA_VERSION) { await migrate(env); ready = true; return; }
  const ddl = [
    'CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT)',
    'CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT UNIQUE NOT NULL, name TEXT, role TEXT NOT NULL, hash TEXT NOT NULL, salt TEXT NOT NULL, created INTEGER)',
    'CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, exp INTEGER NOT NULL)',
    'CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, parent INTEGER, sort INTEGER DEFAULT 0, visible INTEGER DEFAULT 1, data TEXT NOT NULL)',
    'CREATE INDEX IF NOT EXISTS items_kind ON items(kind, sort)',
    "CREATE TABLE IF NOT EXISTS leads (id INTEGER PRIMARY KEY AUTOINCREMENT, created INTEGER, type TEXT, name TEXT, phone TEXT, email TEXT, summary TEXT, data TEXT, status TEXT DEFAULT 'yeni', notes TEXT DEFAULT '', updated INTEGER)",
    "CREATE TABLE IF NOT EXISTS appts (id INTEGER PRIMARY KEY AUTOINCREMENT, created INTEGER, day TEXT, time TEXT, name TEXT, phone TEXT, email TEXT, note TEXT, status TEXT DEFAULT 'bekliyor', lead_id INTEGER)",
    'CREATE INDEX IF NOT EXISTS appts_day ON appts(day)',
    'CREATE TABLE IF NOT EXISTS views (day TEXT, path TEXT, ref TEXT, n INTEGER DEFAULT 0, PRIMARY KEY (day, path, ref))',
    'CREATE TABLE IF NOT EXISTS uniq (day TEXT, h TEXT, PRIMARY KEY (day, h))',
    'CREATE TABLE IF NOT EXISTS media (id TEXT PRIMARY KEY, mime TEXT, size INTEGER, name TEXT, created INTEGER, data BLOB)',
    'CREATE TABLE IF NOT EXISTS igposts (id TEXT PRIMARY KEY, permalink TEXT, media_url TEXT, thumb TEXT, caption TEXT, ts TEXT, type TEXT, visible INTEGER DEFAULT 1)',
    'CREATE TABLE IF NOT EXISTS limits (k TEXT PRIMARY KEY, n INTEGER, until INTEGER)'
  ];
  await env.DB.batch(ddl.map(s => env.DB.prepare(s)));
  const has = await env.DB.prepare('SELECT COUNT(*) c FROM items').first();
  if (!has.c) await seed(env);
  await env.DB.prepare("INSERT OR REPLACE INTO kv (k, v) VALUES ('meta:schema', ?)").bind(SCHEMA_VERSION).run();
  await migrate(env);
  ready = true;
}
// One-time content updates for sites that were set up with older default content.
// 2: services reorganised into 6 groups. 3: new reference logo list (Aralık 2026).
const CONTENT_VERSION = '6';
async function migrate(env) {
  const c = await env.DB.prepare("SELECT v FROM kv WHERE k='meta:content'").first();
  if (c && c.v === CONTENT_VERSION) return;
  const was = +(c && c.v) || 0, st = [];
  if (was < 2) {
    st.push(env.DB.prepare("DELETE FROM items WHERE kind='services'"));
    SEED.services.forEach((sv, i) => st.push(env.DB.prepare('INSERT INTO items (kind, sort, visible, data) VALUES (?, ?, 1, ?)').bind('services', i, JSON.stringify(sv))));
    for (const g of SEED.groups) st.push(env.DB.prepare("UPDATE items SET data = json_set(data, '$.service', ?) WHERE kind='groups' AND json_extract(data, '$.name') = ?").bind(g.service, g.name));
  }
  if (was >= 2 && was < 5) {
    // keep any panel edits, only add the new photos to services that have none
    for (const sv of SEED.services) st.push(env.DB.prepare("UPDATE items SET data = json_set(data, '$.image', ?) WHERE kind='services' AND json_extract(data, '$.title') = ? AND (COALESCE(json_extract(data, '$.image'), '') IN ('', '/img/sosyal-medya.jpg') OR json_extract(data, '$.image') LIKE 'https://images.unsplash.com/%')").bind(sv.image, sv.title));
  }
  if (was < 3) {
    st.push(env.DB.prepare("DELETE FROM items WHERE kind='refs'"));
    SEED.refs.forEach((r, i) => st.push(env.DB.prepare('INSERT INTO items (kind, sort, visible, data) VALUES (?, ?, 1, ?)').bind('refs', i, JSON.stringify(r))));
  }
  if (was < 6) {
    const salt = randHex(16);
    st.push(env.DB.prepare("INSERT OR IGNORE INTO users (email, name, role, hash, salt, created) VALUES (?, ?, 'demo', ?, ?, ?)").bind(DEMO_EMAIL, 'Demo kullanıcı', await pbkdf2(DEMO_PW, salt), salt, now()));
  }
  st.push(env.DB.prepare("INSERT OR REPLACE INTO kv (k, v) VALUES ('meta:content', ?)").bind(CONTENT_VERSION));
  await env.DB.batch(st);
}
async function seed(env) {
  const st = [];
  const add = (kind, i, data, parent = null) => st.push(env.DB.prepare('INSERT INTO items (kind, parent, sort, visible, data) VALUES (?, ?, ?, 1, ?)').bind(kind, parent, i, JSON.stringify(data)));
  SEED.services.forEach((s, i) => add('services', i, s));
  SEED.refs.forEach((r, i) => add('refs', i, r));
  SEED.slides.forEach((r, i) => add('slides', i, r));
  SEED.faq.forEach((r, i) => add('faq', i, r));
  for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) st.push(env.DB.prepare('INSERT OR IGNORE INTO kv (k, v) VALUES (?, ?)').bind('set:' + k, v));
  await env.DB.batch(st);
  for (const [i, g] of SEED.groups.entries()) {
    const r = await env.DB.prepare('INSERT INTO items (kind, sort, visible, data) VALUES (?, ?, 1, ?) RETURNING id').bind('groups', i, JSON.stringify({ name: g.name, service: g.service })).first();
    await env.DB.batch(g.packages.map((p, j) => env.DB.prepare('INSERT INTO items (kind, parent, sort, visible, data) VALUES (?, ?, ?, 1, ?)').bind('packages', r.id, j, JSON.stringify(p))));
  }
}

// ---------- data ----------
async function kvAll(env, prefix) {
  const { results } = await env.DB.prepare('SELECT k, v FROM kv WHERE k LIKE ?').bind(prefix + '%').all();
  const o = {}; for (const r of results) o[r.k.slice(prefix.length)] = r.v; return o;
}
async function settings(env) { return { ...DEFAULT_SETTINGS, ...(await kvAll(env, 'set:')) }; }
async function listItems(env, kind, onlyVisible) {
  const { results } = await env.DB.prepare(`SELECT id, parent, sort, visible, data FROM items WHERE kind = ? ${onlyVisible ? 'AND visible = 1' : ''} ORDER BY sort, id`).bind(kind).all();
  return results.map(r => ({ id: r.id, parent: r.parent, sort: r.sort, visible: !!r.visible, ...JSON.parse(r.data) }));
}
async function publicData(env) {
  const [set, services, groups, packages, refs, slides, faq, ig] = await Promise.all([
    settings(env), listItems(env, 'services', true), listItems(env, 'groups', true), listItems(env, 'packages', true),
    listItems(env, 'refs', true), listItems(env, 'slides', true), listItems(env, 'faq', true),
    env.DB.prepare('SELECT id, permalink, media_url, thumb, caption, type FROM igposts WHERE visible = 1 ORDER BY ts DESC LIMIT 12').all().then(r => r.results)
  ]);
  const s = {}; for (const k of PUBLIC_SETTINGS) s[k] = set[k] || '';
  const yt = set['youtube_channel'] ? JSON.parse((await env.DB.prepare("SELECT v FROM kv WHERE k = 'cache:yt'").first())?.v || '{"items":[]}').items : [];
  return {
    settings: s, icons: SEED.icons,
    services: services.map(({ visible, parent, sort, ...r }) => r),
    groups: groups.map(g => ({ id: g.id, name: g.name, service: g.service, packages: packages.filter(p => p.parent === g.id).map(({ visible, parent, sort, ...p }) => p) })).filter(g => g.packages.length),
    refs: refs.map(r => ({ name: r.name, img: r.img })), slides: slides.map(r => ({ img: r.img, title: r.title, text: r.text })),
    faq: faq.map(r => ({ q: r.q, a: r.a })),
    builder: (() => { try { return set.builder ? JSON.parse(set.builder) : SEED.builder; } catch (e) { return SEED.builder; } })(),
    instagram: ig.map(p => ({ id: p.id, url: p.permalink, img: p.type === 'VIDEO' ? (p.thumb || p.media_url) : p.media_url, caption: clip(p.caption, 140), video: p.type === 'VIDEO' })),
    youtube: yt.slice(0, 3)
  };
}

// ---------- page rendering ----------
const PAGE_KEY = p => (p === '/' || p === '/index' || p === '/index.html') ? 'index' : p.replace(/^\//, '').replace(/\.html$/, '');
async function renderPage(req, env, ctx, assetRes, path) {
  const [data, txt, img, seo] = await Promise.all([publicData(env), kvAll(env, 'txt:'), kvAll(env, 'img:'), kvAll(env, 'seo:')]);
  const page = PAGE_KEY(path);
  const meta = seo[page] ? JSON.parse(seo[page]) : {};
  const s = data.settings;
  const payload = JSON.stringify(data).replace(/</g, '\\u003c');
  const rw = new HTMLRewriter()
    .on('head', { element(e) { e.append(`<script>window.BC=${payload}</script>`, { html: true }); } })
    .on('[data-k]', { element(e) { const k = e.getAttribute('data-k'); if (txt[k] !== undefined) e.setInnerContent(rich(txt[k]), { html: true }); } })
    .on('[data-img]', { element(e) { const k = e.getAttribute('data-img'); if (img[k]) e.setAttribute('src', img[k]); } })
    .on('[data-set]', { element(e) {
      const k = e.getAttribute('data-set');
      if (k === 'phone' && s.phone) { e.setInnerContent(s.phone); e.setAttribute('href', 'tel:' + s.phone.replace(/[^\d+]/g, '').replace(/^0/, '+90')); }
      if (k === 'email' && s.email) { e.setInnerContent(s.email); e.setAttribute('href', 'mailto:' + s.email); }
      if (k === 'address' && s.address) e.setInnerContent(s.address);
      if (k === 'whatsapp' && s.whatsapp) e.setAttribute('href', 'https://wa.me/' + s.whatsapp.replace(/\D/g, ''));
      if (k === 'phone-href' && s.phone) e.setAttribute('href', 'tel:' + s.phone.replace(/[^\d+]/g, '').replace(/^0/, '+90'));
      if (k === 'phone-text' && s.phone) e.setInnerContent(s.phone);
      if (k === 'email-href' && s.email) e.setAttribute('href', 'mailto:' + s.email);
      if (k === 'email-text' && s.email) e.setInnerContent(s.email);
      if (k === 'wa-ring' && s.wa_ring) e.setInnerContent(esc(s.wa_ring).replace(/●/g, '<tspan class="fdot">●</tspan>'), { html: true });
      if (k === 'maps-href' && s.address) e.setAttribute('href', 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.address));
    } });
  if (meta.title) rw.on('title', { element(e) { e.setInnerContent(meta.title); } }).on('meta[property="og:title"]', { element(e) { e.setAttribute('content', meta.title); } });
  if (meta.description) rw.on('meta[name="description"]', { element(e) { e.setAttribute('content', meta.description); } }).on('meta[property="og:description"]', { element(e) { e.setAttribute('content', meta.description); } });
  if (meta.image) rw.on('meta[property="og:image"]', { element(e) { e.setAttribute('content', meta.image); } });
  ctx.waitUntil(track(req, env, page).catch(() => {}));
  ctx.waitUntil(refreshYouTube(env).catch(() => {}));
  const res = rw.transform(assetRes);
  const h = new Headers(res.headers); h.set('cache-control', 'no-cache');
  return new Response(res.body, { status: res.status, headers: h });
}
async function track(req, env, page) {
  const ua = req.headers.get('user-agent') || '';
  if (BOT.test(ua) || cookie(req, 'bc_s')) return;
  const day = todayTR(); const url = new URL(req.url);
  let ref = '';
  try { const r = new URL(req.headers.get('referer') || ''); if (r.host !== url.host) ref = r.host.replace(/^www\./, ''); } catch {}
  const ip = req.headers.get('cf-connecting-ip') || '';
  const h = (await sha256(day + ip + ua + (env.SALT || 'bca'))).slice(0, 16);
  await env.DB.batch([
    env.DB.prepare('INSERT INTO views (day, path, ref, n) VALUES (?, ?, ?, 1) ON CONFLICT(day, path, ref) DO UPDATE SET n = n + 1').bind(day, page, ref),
    env.DB.prepare('INSERT OR IGNORE INTO uniq (day, h) VALUES (?, ?)').bind(day, h)
  ]);
}

// ---------- auth ----------
async function currentUser(req, env) {
  const t = cookie(req, 'bc_s'); if (!t) return null;
  return env.DB.prepare('SELECT u.id, u.email, u.name, u.role FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.exp > ?').bind(await sha256(t), now()).first();
}
async function startSession(env, userId) {
  const t = randHex(32);
  await env.DB.prepare('INSERT INTO sessions (token, user_id, exp) VALUES (?, ?, ?)').bind(await sha256(t), userId, now() + 30 * 86400).run();
  return `bc_s=${t}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${30 * 86400}`;
}
async function limited(env, key, max, windowSec) {
  const r = await env.DB.prepare('SELECT n, until FROM limits WHERE k = ?').bind(key).first();
  const t = now();
  if (r && r.until > t && r.n >= max) return true;
  if (!r || r.until <= t) await env.DB.prepare('INSERT OR REPLACE INTO limits (k, n, until) VALUES (?, 1, ?)').bind(key, t + windowSec).run();
  else await env.DB.prepare('UPDATE limits SET n = n + 1 WHERE k = ?').bind(key).run();
  return false;
}
const validPw = p => typeof p === 'string' && p.length >= 8;
const validEmail = e => typeof e === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

// ---------- mail ----------
async function notify(env, subject, rows) {
  const s = await settings(env);
  if (!s.resend_key || !s.notify_email) return;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0c1634"><h2 style="color:#0b1a44">${esc(subject)}</h2><table cellpadding="6" style="border-collapse:collapse">${rows.filter(r => r[1]).map(([k, v]) => `<tr><td style="color:#667;vertical-align:top">${esc(k)}</td><td style="white-space:pre-line">${esc(v)}</td></tr>`).join('')}</table><p style="color:#667;font-size:13px">Ayrıntılar ve takip için yönetim panelini açın.</p></div>`;
  await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { authorization: 'Bearer ' + s.resend_key, 'content-type': 'application/json' },
    body: JSON.stringify({ from: s.mail_from || DEFAULT_SETTINGS.mail_from, to: s.notify_email.split(',').map(x => x.trim()).filter(Boolean), subject, html })
  }).then(async r => { if (!r.ok) throw new Error('Resend ' + r.status + ' ' + await r.text()); });
}

// ---------- appointments ----------
const toMin = t => { const [h, m] = String(t).split(':').map(Number); return h * 60 + (m || 0); };
const toHM = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
async function freeSlots(env, day) {
  const s = await settings(env);
  if (s.appt_enabled !== '1' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return [];
  const today = todayTR(), d = new Date(day + 'T12:00:00Z');
  const horizon = new Date(today + 'T12:00:00Z'); horizon.setUTCDate(horizon.getUTCDate() + Number(s.appt_horizon || 21));
  if (day < today || d > horizon) return [];
  const dow = d.getUTCDay() || 7; // 1=Pzt … 7=Paz
  if (!String(s.appt_days).split(',').includes(String(dow))) return [];
  if (String(s.appt_closed).split(/[\s,]+/).includes(day)) return [];
  const step = Math.max(15, Number(s.appt_slot) || 30), out = [];
  for (let m = toMin(s.appt_start); m + step <= toMin(s.appt_end); m += step) out.push(toHM(m));
  const { results } = await env.DB.prepare("SELECT time FROM appts WHERE day = ? AND status != 'iptal'").bind(day).all();
  const taken = new Set(results.map(r => r.time));
  const nowMin = day === today ? (new Date(Date.now() + 3 * 3600e3).getUTCHours() * 60 + new Date().getUTCMinutes() + 60) : -1;
  return out.filter(t => !taken.has(t) && toMin(t) > nowMin);
}

// ---------- social ----------
async function syncInstagram(env) {
  const s = await settings(env);
  if (!s.ig_token) return { ok: false, error: 'Instagram erişim anahtarı girilmemiş.' };
  let token = s.ig_token;
  const last = Number(s.ig_refreshed || 0);
  if (now() - last > 7 * 86400) {
    const r = await fetch('https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=' + encodeURIComponent(token));
    if (r.ok) { const j = await r.json(); if (j.access_token) { token = j.access_token; await env.DB.batch([env.DB.prepare("INSERT OR REPLACE INTO kv (k, v) VALUES ('set:ig_token', ?)").bind(token), env.DB.prepare("INSERT OR REPLACE INTO kv (k, v) VALUES ('set:ig_refreshed', ?)").bind(String(now()))]); } }
  }
  const r = await fetch('https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=30&access_token=' + encodeURIComponent(token));
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !Array.isArray(j.data)) return { ok: false, error: (j.error && j.error.message) || ('Instagram yanıtı: ' + r.status) };
  const me = await fetch('https://graph.instagram.com/me?fields=username&access_token=' + encodeURIComponent(token)).then(x => x.json()).catch(() => ({}));
  const st = j.data.map(p => env.DB.prepare('INSERT INTO igposts (id, permalink, media_url, thumb, caption, ts, type, visible) VALUES (?, ?, ?, ?, ?, ?, ?, 1) ON CONFLICT(id) DO UPDATE SET permalink=excluded.permalink, media_url=excluded.media_url, thumb=excluded.thumb, caption=excluded.caption, ts=excluded.ts, type=excluded.type')
    .bind(p.id, p.permalink || '', p.media_url || '', p.thumbnail_url || '', p.caption || '', p.timestamp || '', p.media_type || ''));
  st.push(env.DB.prepare("INSERT OR REPLACE INTO kv (k, v) VALUES ('set:ig_synced', ?)").bind(String(now())));
  if (me.username) st.push(env.DB.prepare("INSERT OR REPLACE INTO kv (k, v) VALUES ('set:ig_username', ?)").bind(me.username));
  await env.DB.batch(st);
  return { ok: true, count: j.data.length, username: me.username || '' };
}
async function refreshYouTube(env, force) {
  const ch = (await env.DB.prepare("SELECT v FROM kv WHERE k = 'set:youtube_channel'").first())?.v;
  if (!ch) return;
  const cache = JSON.parse((await env.DB.prepare("SELECT v FROM kv WHERE k = 'cache:yt'").first())?.v || '{}');
  if (!force && cache.ch === ch && now() - (cache.t || 0) < 3 * 3600) return;
  const r = await fetch('https://www.youtube.com/feeds/videos.xml?channel_id=' + encodeURIComponent(ch));
  if (!r.ok) return;
  const x = await r.text();
  const items = [...x.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].slice(0, 6).map(m => ({
    id: (m[1].match(/<yt:videoId>(.*?)<\/yt:videoId>/) || [])[1],
    title: ((m[1].match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'"),
    date: ((m[1].match(/<published>(.*?)<\/published>/) || [])[1] || '').slice(0, 10)
  })).filter(v => v.id);
  await env.DB.prepare("INSERT OR REPLACE INTO kv (k, v) VALUES ('cache:yt', ?)").bind(JSON.stringify({ ch, t: now(), items })).run();
}

// ---------- API ----------
async function body(req) { try { return await req.json(); } catch { return {}; } }

async function publicApi(req, env, ctx, path) {
  const ip = req.headers.get('cf-connecting-ip') || 'local';
  if (path === '/api/slots' && req.method === 'GET') {
    const day = new URL(req.url).searchParams.get('day') || '';
    return json({ slots: await freeSlots(env, day) });
  }
  if (path === '/api/days' && req.method === 'GET') {
    const s = await settings(env); if (s.appt_enabled !== '1') return json({ days: [] });
    const out = []; const base = new Date(todayTR() + 'T12:00:00Z');
    for (let i = 0; i <= Number(s.appt_horizon || 21); i++) { const d = new Date(base); d.setUTCDate(d.getUTCDate() + i); const day = d.toISOString().slice(0, 10); if ((await freeSlots(env, day)).length) out.push(day); }
    return json({ days: out });
  }
  if (req.method !== 'POST') return bad('Bulunamadı', 404);
  if (req.headers.get('x-bc') !== '1') return bad('Geçersiz istek', 403);
  if (await limited(env, 'form:' + ip, 12, 900)) return bad('Çok fazla deneme yaptınız, lütfen biraz sonra tekrar deneyin.', 429);
  const b = await body(req);
  if (b.website) return json({ ok: true }); // bal tuzağı
  const name = clip(b.name, 120).trim(), phone = clip(b.phone, 40).trim(), email = clip(b.email, 160).trim();
  if (path === '/api/lead') {
    if (!name && !phone && !email) return bad('Lütfen adınızı ve telefonunuzu yazın.');
    if (!phone && !email) return bad('Size ulaşabilmemiz için telefon numaranızı yazın.');
    const type = ['teklif', 'paket', 'hizli', 'analiz'].includes(b.type) ? b.type : 'teklif';
    const summary = clip(b.summary, 4000);
    const r = await env.DB.prepare('INSERT INTO leads (created, type, name, phone, email, summary, data, status, updated) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id')
      .bind(now(), type, name, phone, email, summary, JSON.stringify(b.data || {}).slice(0, 8000), 'yeni', now()).first();
    const label = { teklif: 'Teklif talebi', paket: 'Paket talebi', hizli: 'Hızlı iletişim', analiz: 'Ücretsiz marka analizi' }[type];
    ctx.waitUntil(notify(env, `Yeni ${label.toLowerCase()}: ${name || phone}`, [['Tür', label], ['Ad / firma', name], ['Telefon', phone], ['E-posta', email], ['Mesaj', summary]]).catch(e => console.log(e.message)));
    return json({ ok: true, id: r.id });
  }
  if (path === '/api/appointment') {
    const day = String(b.day || ''), time = String(b.time || '');
    if (!name || !phone) return bad('Lütfen adınızı ve telefonunuzu yazın.');
    if (!(await freeSlots(env, day)).includes(time)) return bad('Bu saat artık uygun değil, lütfen başka bir saat seçin.', 409);
    const note = clip(b.note, 1000);
    const lead = await env.DB.prepare('INSERT INTO leads (created, type, name, phone, email, summary, data, status, updated) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id')
      .bind(now(), 'randevu', name, phone, email, `Online görüşme randevusu: ${day} ${time}${note ? '\n' + note : ''}`, JSON.stringify({ day, time }), 'yeni', now()).first();
    await env.DB.prepare('INSERT INTO appts (created, day, time, name, phone, email, note, status, lead_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(now(), day, time, name, phone, email, note, 'bekliyor', lead.id).run();
    ctx.waitUntil(notify(env, `Yeni randevu: ${day} ${time} · ${name}`, [['Tarih', day], ['Saat', time], ['Ad / firma', name], ['Telefon', phone], ['E-posta', email], ['Not', note]]).catch(e => console.log(e.message)));
    return json({ ok: true });
  }
  return bad('Bulunamadı', 404);
}

async function authApi(req, env, path) {
  if (path === '/api/auth/state') {
    const c = await env.DB.prepare("SELECT COUNT(*) c FROM users WHERE role != 'demo'").first();
    const demoOn = (await settings(env)).demo_enabled !== '0';
    return json({ setup: c.c === 0, user: await currentUser(req, env), demo: demoOn ? { email: DEMO_EMAIL, password: DEMO_PW } : null });
  }
  if (req.method !== 'POST' || req.headers.get('x-bc') !== '1') return bad('Geçersiz istek', 403);
  const b = await body(req); const ip = req.headers.get('cf-connecting-ip') || 'local';
  if (path === '/api/auth/setup') {
    const c = await env.DB.prepare("SELECT COUNT(*) c FROM users WHERE role != 'demo'").first();
    if (c.c > 0) return bad('Kurulum zaten yapılmış.', 403);
    if (!validEmail(b.email) || !validPw(b.password)) return bad('Geçerli bir e-posta ve en az 8 karakterli bir şifre girin.');
    const salt = randHex(16);
    const u = await env.DB.prepare('INSERT INTO users (email, name, role, hash, salt, created) VALUES (?, ?, ?, ?, ?, ?) RETURNING id').bind(b.email.toLowerCase(), clip(b.name, 80), 'admin', await pbkdf2(b.password, salt), salt, now()).first();
    return json({ ok: true }, 200, { 'set-cookie': await startSession(env, u.id) });
  }
  if (path === '/api/auth/login') {
    const email = String(b.email || '').toLowerCase();
    if (await limited(env, 'login:' + ip, 10, 900)) return bad('Çok fazla hatalı deneme. 15 dakika sonra tekrar deneyin.', 429);
    const u = await env.DB.prepare('SELECT id, hash, salt, role FROM users WHERE email = ?').bind(email).first();
    if (!u || !safeEq(await pbkdf2(String(b.password || ''), u.salt), u.hash)) return bad('E-posta ya da şifre hatalı.', 401);
    if (u.role === 'demo' && (await settings(env)).demo_enabled === '0') return bad('Demo hesabı kapalı.', 403);
    await env.DB.prepare('DELETE FROM limits WHERE k = ?').bind('login:' + ip).run();
    return json({ ok: true }, 200, { 'set-cookie': await startSession(env, u.id) });
  }
  if (path === '/api/auth/logout') {
    const t = cookie(req, 'bc_s'); if (t) await env.DB.prepare('DELETE FROM sessions WHERE token = ?').bind(await sha256(t)).run();
    return json({ ok: true }, 200, { 'set-cookie': 'bc_s=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0' });
  }
  if (path === '/api/auth/password') {
    const me = await currentUser(req, env); if (!me) return bad('Oturum yok', 401);
    if (me.role === 'demo') return bad(DEMO_MSG, 403);
    const u = await env.DB.prepare('SELECT hash, salt FROM users WHERE id = ?').bind(me.id).first();
    if (!safeEq(await pbkdf2(String(b.current || ''), u.salt), u.hash)) return bad('Mevcut şifre hatalı.');
    if (!validPw(b.password)) return bad('Yeni şifre en az 8 karakter olmalı.');
    const salt = randHex(16);
    await env.DB.prepare('UPDATE users SET hash = ?, salt = ? WHERE id = ?').bind(await pbkdf2(b.password, salt), salt, me.id).run();
    return json({ ok: true });
  }
  return bad('Bulunamadı', 404);
}

// Example records shown to the demo account instead of real customer data.
function demoData() {
  const t = now(), day = n => { const d = new Date(todayTR() + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const L = (i, h, type, name, status, summary) => ({ id: 900000 + i, created: t - h * 3600, type, name, phone: '0500 000 00 0' + i, email: 'ornek' + i + '@example.com', summary, data: '{}', status, notes: '', updated: t });
  return {
    leads: [L(1, 2, 'paket', 'Örnek Kafe (demo)', 'yeni', 'Hazır paket: Sosyal medya · Standart'), L(2, 20, 'analiz', 'Örnek Mobilya (demo)', 'yeni', 'İncelenecek hesap / site: @ornekmobilya'), L(3, 50, 'teklif', 'Örnek İnşaat (demo)', 'arandi', 'Web site tasarımı ve SEO için teklif'), L(4, 120, 'hizli', 'Örnek Klinik (demo)', 'teklif', 'Tabela ve araç giydirme'), L(5, 300, 'paket', 'Örnek Market (demo)', 'anlasildi', 'Kendi paketi: Post 12, Reels 4, 3 ay')],
    appts: [{ id: 900101, created: t, day: day(1), time: '11:00', name: 'Örnek Kafe (demo)', phone: '0500 000 00 01', email: 'ornek1@example.com', note: 'Sosyal medya paketi görüşmesi', status: 'onaylandi', lead_id: null }, { id: 900102, created: t, day: day(3), time: '14:30', name: 'Örnek İnşaat (demo)', phone: '0500 000 00 03', email: 'ornek3@example.com', note: 'Web sitesi', status: 'bekliyor', lead_id: null }]
  };
}

async function adminApi(req, env, ctx, path, me) {
  const m = req.method, isAdmin = me.role === 'admin';
  if (m !== 'GET' && req.headers.get('x-bc') !== '1') return bad('Geçersiz istek', 403);
  const seg = path.replace('/api/admin/', '').split('/');
  const id = Number(seg[1]);
  const url = new URL(req.url);
  if (me.role === 'demo') {
    if (m !== 'GET') return bad(DEMO_MSG, 403);
    const d = demoData();
    if (seg[0] === 'leads') return json({ leads: d.leads, counts: d.leads.reduce((o, l) => (o[l.status] = (o[l.status] || 0) + 1, o), {}) });
    if (seg[0] === 'appts') return json({ appts: d.appts, today: todayTR() });
    if (seg[0] === 'users') return json({ users: [{ id: me.id, email: DEMO_EMAIL, name: 'Demo kullanıcı', role: 'demo', created: now() }] });
    if (seg[0] === 'summary') return json({ newLeads: d.leads.filter(l => l.status === 'yeni').length, upcoming: d.appts.filter(a => a.status !== 'iptal'), visitors7: 0, lastLeads: d.leads });
    if (seg[0] === 'ig' || seg[0] === 'test-mail') return json({ posts: [], items: [] });
  }

  if (seg[0] === 'bootstrap') {
    const [kv, set] = await Promise.all([env.DB.prepare("SELECT k, v FROM kv WHERE k LIKE 'txt:%' OR k LIKE 'img:%' OR k LIKE 'seo:%'").all(), settings(env)]);
    const o = {}; for (const r of kv.results) o[r.k] = r.v;
    const s = { ...set }; if (!isAdmin) for (const k of ADMIN_ONLY_SETTINGS) delete s[k];
    if (s.resend_key) s.resend_key = '••••' + s.resend_key.slice(-4);
    if (s.ig_token) s.ig_token = '••••' + s.ig_token.slice(-4);
    return json({ me, content: CONTENT, kv: o, settings: s, icons: SEED.icons, builderDefault: SEED.builder });
  }
  if (seg[0] === 'kv' && m === 'PUT') {
    const b = await body(req); const st = [];
    for (const [k, v] of Object.entries(b.entries || {})) {
      if (!/^(txt|img|seo|set):[\w.\-]+$/.test(k)) continue;
      if (k.startsWith('set:') && !isAdmin) continue;
      if (k.startsWith('set:') && ['resend_key', 'ig_token'].includes(k.slice(4)) && String(v).startsWith('••••')) continue;
      st.push(v === null || v === '' && !k.startsWith('set:') ? env.DB.prepare('DELETE FROM kv WHERE k = ?').bind(k) : env.DB.prepare('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)').bind(k, clip(v, 20000)));
    }
    if (st.length) await env.DB.batch(st);
    return json({ ok: true, saved: st.length });
  }
  if (seg[0] === 'items') {
    if (m === 'GET') { const kind = url.searchParams.get('kind'); if (!KINDS.includes(kind)) return bad('Tür yok'); return json({ items: await listItems(env, kind, false) }); }
    if (m === 'POST' && seg[1] === 'reorder') { const b = await body(req); await env.DB.batch((b.ids || []).map((x, i) => env.DB.prepare('UPDATE items SET sort = ? WHERE id = ?').bind(i, Number(x)))); return json({ ok: true }); }
    if (m === 'POST') {
      const b = await body(req); if (!KINDS.includes(b.kind)) return bad('Tür yok');
      const max = await env.DB.prepare('SELECT COALESCE(MAX(sort), -1) + 1 s FROM items WHERE kind = ?').bind(b.kind).first();
      const r = await env.DB.prepare('INSERT INTO items (kind, parent, sort, visible, data) VALUES (?, ?, ?, ?, ?) RETURNING id').bind(b.kind, b.parent || null, max.s, b.visible === false ? 0 : 1, JSON.stringify(b.data || {})).first();
      return json({ ok: true, id: r.id });
    }
    if (m === 'PUT' && id) { const b = await body(req); await env.DB.prepare('UPDATE items SET data = COALESCE(?, data), visible = COALESCE(?, visible), parent = COALESCE(?, parent) WHERE id = ?').bind(b.data ? JSON.stringify(b.data) : null, b.visible === undefined ? null : (b.visible ? 1 : 0), b.parent || null, id).run(); return json({ ok: true }); }
    if (m === 'DELETE' && id) { await env.DB.batch([env.DB.prepare('DELETE FROM items WHERE id = ? OR parent = ?').bind(id, id)]); return json({ ok: true }); }
  }
  if (seg[0] === 'leads') {
    if (m === 'GET') {
      const st = url.searchParams.get('status'), q = url.searchParams.get('q'), type = url.searchParams.get('type');
      let sql = 'SELECT * FROM leads WHERE 1=1', a = [];
      if (st) { sql += ' AND status = ?'; a.push(st); }
      if (type) { sql += ' AND type = ?'; a.push(type); }
      if (q) { sql += ' AND (name LIKE ? OR phone LIKE ? OR email LIKE ? OR summary LIKE ? OR notes LIKE ?)'; a.push(...Array(5).fill('%' + q + '%')); }
      sql += ' ORDER BY created DESC LIMIT 500';
      const [{ results }, counts] = await Promise.all([env.DB.prepare(sql).bind(...a).all(), env.DB.prepare('SELECT status, COUNT(*) c FROM leads GROUP BY status').all()]);
      return json({ leads: results, counts: Object.fromEntries(counts.results.map(r => [r.status, r.c])) });
    }
    if (m === 'PUT' && id) { const b = await body(req); if (b.status && !STATUSES.includes(b.status)) return bad('Durum geçersiz'); await env.DB.prepare('UPDATE leads SET status = COALESCE(?, status), notes = COALESCE(?, notes), updated = ? WHERE id = ?').bind(b.status || null, b.notes === undefined ? null : clip(b.notes, 8000), now(), id).run(); return json({ ok: true }); }
    if (m === 'DELETE' && id) { await env.DB.prepare('DELETE FROM leads WHERE id = ?').bind(id).run(); return json({ ok: true }); }
  }
  if (seg[0] === 'appts') {
    if (m === 'GET') { const { results } = await env.DB.prepare('SELECT * FROM appts ORDER BY day DESC, time DESC LIMIT 500').all(); return json({ appts: results, today: todayTR() }); }
    if (m === 'PUT' && id) { const b = await body(req); if (!['bekliyor', 'onaylandi', 'tamamlandi', 'iptal'].includes(b.status)) return bad('Durum geçersiz'); await env.DB.prepare('UPDATE appts SET status = ? WHERE id = ?').bind(b.status, id).run(); return json({ ok: true }); }
    if (m === 'DELETE' && id) { await env.DB.prepare('DELETE FROM appts WHERE id = ?').bind(id).run(); return json({ ok: true }); }
  }
  if (seg[0] === 'stats') {
    const days = Math.min(365, Number(url.searchParams.get('days')) || 30);
    const d0 = new Date(todayTR() + 'T12:00:00Z'); d0.setUTCDate(d0.getUTCDate() - days + 1); const from = d0.toISOString().slice(0, 10);
    const [daily, uniq, pages, refs] = await Promise.all([
      env.DB.prepare('SELECT day, SUM(n) n FROM views WHERE day >= ? GROUP BY day ORDER BY day').bind(from).all(),
      env.DB.prepare('SELECT day, COUNT(*) n FROM uniq WHERE day >= ? GROUP BY day').bind(from).all(),
      env.DB.prepare('SELECT path, SUM(n) n FROM views WHERE day >= ? GROUP BY path ORDER BY n DESC LIMIT 10').bind(from).all(),
      env.DB.prepare("SELECT ref, SUM(n) n FROM views WHERE day >= ? AND ref != '' GROUP BY ref ORDER BY n DESC LIMIT 10").bind(from).all()
    ]);
    return json({ from, today: todayTR(), daily: daily.results, uniq: uniq.results, pages: pages.results, refs: refs.results });
  }
  if (seg[0] === 'summary') {
    const t = todayTR();
    const [nl, up, v7] = await Promise.all([
      env.DB.prepare("SELECT COUNT(*) c FROM leads WHERE status = 'yeni'").first(),
      env.DB.prepare("SELECT * FROM appts WHERE day >= ? AND status IN ('bekliyor','onaylandi') ORDER BY day, time LIMIT 5").bind(t).all(),
      env.DB.prepare("SELECT COUNT(*) c FROM uniq WHERE day >= date(?, '-6 days')").bind(t).first()
    ]);
    const last = await env.DB.prepare('SELECT id, created, type, name, phone, status FROM leads ORDER BY created DESC LIMIT 6').all();
    return json({ newLeads: nl.c, upcoming: up.results, visitors7: v7.c, lastLeads: last.results });
  }
  if (seg[0] === 'media') {
    if (m === 'GET') { const { results } = await env.DB.prepare('SELECT id, mime, size, name, created FROM media ORDER BY created DESC').all(); return json({ media: results }); }
    if (m === 'POST') {
      const mime = req.headers.get('content-type') || '';
      if (!/^image\/(png|jpeg|webp|gif|svg\+xml)$/.test(mime)) return bad('Yalnızca görsel yükleyebilirsiniz (PNG, JPG, WebP, GIF, SVG).');
      const buf = await req.arrayBuffer(); if (buf.byteLength > 1900000) return bad('Görsel çok büyük (en fazla 1,9 MB).');
      const mid = randHex(8) + '.' + (mime.split('/')[1].replace('svg+xml', 'svg').replace('jpeg', 'jpg'));
      await env.DB.prepare('INSERT INTO media (id, mime, size, name, created, data) VALUES (?, ?, ?, ?, ?, ?)').bind(mid, mime, buf.byteLength, clip(decodeURIComponent(req.headers.get('x-name') || ''), 120), now(), buf).run();
      return json({ ok: true, url: '/media/' + mid });
    }
    if (m === 'DELETE' && seg[1]) { await env.DB.prepare('DELETE FROM media WHERE id = ?').bind(seg[1]).run(); return json({ ok: true }); }
  }
  if (seg[0] === 'ig') {
    if (m === 'GET') { const [{ results }, s] = await Promise.all([env.DB.prepare('SELECT * FROM igposts ORDER BY ts DESC LIMIT 60').all(), settings(env)]); return json({ posts: results, synced: s.ig_synced || '', username: s.ig_username || '', hasToken: !!s.ig_token }); }
    if (m === 'POST' && seg[1] === 'sync') return json(await syncInstagram(env));
    if (m === 'PUT' && seg[1]) { const b = await body(req); await env.DB.prepare('UPDATE igposts SET visible = ? WHERE id = ?').bind(b.visible ? 1 : 0, seg[1]).run(); return json({ ok: true }); }
  }
  if (seg[0] === 'yt' && m === 'POST') { await refreshYouTube(env, true); const c = JSON.parse((await env.DB.prepare("SELECT v FROM kv WHERE k = 'cache:yt'").first())?.v || '{"items":[]}'); return json({ ok: true, count: c.items.length }); }
  if (seg[0] === 'test-mail' && m === 'POST') {
    if (!isAdmin) return bad('Yetkiniz yok', 403);
    try { await notify(env, 'Deneme bildirimi', [['Durum', 'E-posta bildirimleri çalışıyor.']]); return json({ ok: true }); } catch (e) { return bad('Gönderilemedi: ' + e.message); }
  }
  if (seg[0] === 'users') {
    if (!isAdmin) return bad('Bu bölüm yalnızca yöneticiler için.', 403);
    if (m === 'GET') { const { results } = await env.DB.prepare('SELECT id, email, name, role, created FROM users ORDER BY id').all(); return json({ users: results }); }
    const b = await body(req);
    if (m === 'POST') {
      if (!validEmail(b.email) || !validPw(b.password)) return bad('Geçerli bir e-posta ve en az 8 karakterli bir şifre girin.');
      const salt = randHex(16);
      try { await env.DB.prepare('INSERT INTO users (email, name, role, hash, salt, created) VALUES (?, ?, ?, ?, ?, ?)').bind(b.email.toLowerCase(), clip(b.name, 80), b.role === 'admin' ? 'admin' : 'editor', await pbkdf2(b.password, salt), salt, now()).run(); }
      catch { return bad('Bu e-posta ile bir kullanıcı zaten var.'); }
      return json({ ok: true });
    }
    const tu = id ? await env.DB.prepare('SELECT role FROM users WHERE id = ?').bind(id).first() : null;
    if (tu && tu.role === 'demo' && m !== 'GET') return bad('Demo hesabını Site ayarları > Demo hesabı bölümünden açıp kapatabilirsiniz.');
    if (m === 'PUT' && id) {
      if (id === me.id && b.role && b.role !== 'admin') return bad('Kendi yönetici yetkinizi kaldıramazsınız.');
      if (b.password) { if (!validPw(b.password)) return bad('Şifre en az 8 karakter olmalı.'); const salt = randHex(16); await env.DB.prepare('UPDATE users SET hash = ?, salt = ? WHERE id = ?').bind(await pbkdf2(b.password, salt), salt, id).run(); await env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(id).run(); }
      await env.DB.prepare('UPDATE users SET name = COALESCE(?, name), role = COALESCE(?, role) WHERE id = ?').bind(b.name ?? null, b.role ? (b.role === 'admin' ? 'admin' : 'editor') : null, id).run();
      return json({ ok: true });
    }
    if (m === 'DELETE' && id) { if (id === me.id) return bad('Kendinizi silemezsiniz.'); await env.DB.batch([env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(id), env.DB.prepare('DELETE FROM users WHERE id = ?').bind(id)]); return json({ ok: true }); }
  }
  return bad('Bulunamadı', 404);
}

// ---------- entry ----------
export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url); const path = url.pathname;
    try {
      if (path.startsWith('/api/') || path.startsWith('/media/') || path === '/' || /^\/(index|hakkimizda|hizmetler|paketler|iletisim)(\.html)?$/.test(path)) await ensure(env);
      if (path.startsWith('/media/')) {
        const r = await env.DB.prepare('SELECT mime, data FROM media WHERE id = ?').bind(path.slice(7)).first();
        if (!r) return new Response('Bulunamadı', { status: 404 });
        return new Response(r.data, { headers: { 'content-type': r.mime, 'cache-control': 'public, max-age=31536000, immutable', 'x-content-type-options': 'nosniff', ...(r.mime === 'image/svg+xml' ? { 'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'" } : {}) } });
      }
      if (path.startsWith('/api/auth/')) return authApi(req, env, path);
      if (path.startsWith('/api/admin/')) {
        const me = await currentUser(req, env);
        if (!me) return bad('Oturumunuz kapanmış, lütfen tekrar giriş yapın.', 401);
        return adminApi(req, env, ctx, path, me);
      }
      if (path.startsWith('/api/')) return publicApi(req, env, ctx, path);
      const asset = await env.ASSETS.fetch(req);
      if (req.method === 'GET' && (asset.headers.get('content-type') || '').includes('text/html') && !path.startsWith('/panel')) return renderPage(req, env, ctx, asset, path);
      return asset;
    } catch (e) {
      console.log('Hata', path, e && e.stack || e);
      if (path.startsWith('/api/')) return bad('Sunucu hatası: ' + (e && e.message), 500);
      return env.ASSETS.fetch(req);
    }
  },
  async scheduled(ev, env, ctx) {
    await ensure(env);
    ctx.waitUntil(Promise.allSettled([syncInstagram(env), refreshYouTube(env, true),
      env.DB.prepare('DELETE FROM sessions WHERE exp < ?').bind(now()).run(),
      env.DB.prepare('DELETE FROM limits WHERE until < ?').bind(now()).run(),
      env.DB.prepare("DELETE FROM uniq WHERE day < date('now', '-400 days')").run()]));
  }
};
