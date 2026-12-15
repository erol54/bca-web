/* Blue Creative Agency — yönetim paneli */
{
const app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let B = null; // bootstrap: me, content, kv, settings, icons
const isDemo = () => B && B.me.role === 'demo';
const isAdmin = () => B && (B.me.role === 'admin' || B.me.role === 'demo');

/* ---------- api ---------- */
async function api(path, opt = {}) {
  const o = { method: opt.method || 'GET', headers: { 'x-bc': '1' }, credentials: 'same-origin' };
  if (opt.body !== undefined) {
    if (opt.raw) { o.body = opt.body; o.headers['content-type'] = opt.type; if (opt.name) o.headers['x-name'] = encodeURIComponent(opt.name); }
    else { o.body = JSON.stringify(opt.body); o.headers['content-type'] = 'application/json'; }
  }
  const r = await fetch(path, o);
  const j = await r.json().catch(() => ({}));
  if (r.status === 401 && !path.startsWith('/api/auth/')) { start(); throw new Error(j.error || 'Oturum kapandı'); }
  if (!r.ok) throw new Error(j.error || ('Hata ' + r.status));
  return j;
}
const put = (p, b) => api(p, { method: 'PUT', body: b });
const post = (p, b) => api(p, { method: 'POST', body: b });
const del = p => api(p, { method: 'DELETE' });
let tt;
function toast(msg, err) { const t = $('#toast'); t.textContent = msg; t.className = 'toast on' + (err ? ' err' : ''); clearTimeout(tt); tt = setTimeout(() => t.className = 'toast', 2600); }
async function busy(btn, fn) { if (btn) btn.disabled = true; try { return await fn(); } catch (e) { toast(e.message, true); } finally { if (btn) btn.disabled = false; } }
const fmtDate = ts => new Date(ts * 1000).toLocaleString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const fmtDay = d => new Date(d + 'T12:00:00').toLocaleDateString('tr-TR', { weekday: 'short', day: 'numeric', month: 'short' });
const telLink = p => 'tel:' + String(p).replace(/[^\d+]/g, '').replace(/^0/, '+90');
const waLink = p => 'https://wa.me/' + String(p).replace(/\D/g, '').replace(/^0/, '90');

/* ---------- auth ---------- */
let DEMO = null;
async function start() {
  const s = await fetch('/api/auth/state', { credentials: 'same-origin' }).then(r => r.json()).catch(() => null);
  if (!s) { app.innerHTML = '<div class="auth"><form><h1>Bağlanılamadı</h1><p>Sunucuya ulaşılamadı. Sayfayı yenileyin.</p></form></div>'; return; }
  DEMO = s.demo;
  if (!s.user) return authForm(!!s.setup);
  B = await api('/api/admin/bootstrap');
  shell();
}
function authForm(setup) {
  app.innerHTML = `<div class="auth"><form id="af" class="form" novalidate>
    <img src="/img/mark-n.png" alt="Blue Creative">
    <h1>${setup ? 'Panel kurulumu' : 'Yönetim paneli'}</h1>
    <p>${setup ? 'İlk yönetici hesabını oluşturun. Bu hesapla daha sonra ekip arkadaşlarınızı da ekleyebilirsiniz.' : 'Devam etmek için giriş yapın.'}</p>
    ${setup ? '<label class="f"><span>Adınız</span><input type="text" name="name" autocomplete="name" required></label>' : ''}
    <label class="f"><span>E-posta</span><input type="email" name="email" autocomplete="username" required></label>
    <label class="f"><span>Şifre</span><input type="password" name="password" autocomplete="${setup ? 'new-password' : 'current-password'}" required>${setup ? '<small>En az 8 karakter.</small>' : ''}</label>
    <button class="btn" type="submit">${setup ? 'Hesabı oluştur' : 'Giriş yap'}</button>
    <p class="muted sm" id="ae" aria-live="polite"></p>
    ${DEMO ? `<div class="demo-box"><b>Paneli incelemek mi istiyorsunuz?</b><span>Demo hesabı: <code>${esc(DEMO.email)}</code> · şifre <code>${esc(DEMO.password)}</code><br>Demoda her şeyi gezebilirsiniz; değişiklikler kaydedilmez.</span><button class="btn g" type="button" id="dl">Demo hesabıyla giriş yap</button></div>` : ''}
    <a href="/" class="sm">← Siteye dön</a></form></div>`;
  if ($('#dl')) $('#dl').onclick = async e => { e.target.disabled = true; try { await post('/api/auth/login', { email: DEMO.email, password: DEMO.password }); start(); } catch (err) { $('#ae').textContent = err.message; e.target.disabled = false; } };
  $('#af').addEventListener('submit', async e => {
    e.preventDefault(); const f = e.target, b = $('button', f);
    b.disabled = true; $('#ae').textContent = '';
    try { await post(setup ? '/api/auth/setup' : '/api/auth/login', { name: f.name?.value, email: f.email.value.trim(), password: f.password.value }); start(); }
    catch (err) { $('#ae').textContent = err.message; b.disabled = false; }
  });
}

/* ---------- shell & routing ---------- */
const NAV = [
  ['Genel', [['pano', 'Gösterge'], ['talepler', 'Talepler'], ['randevular', 'Randevular'], ['istatistik', 'Ziyaretçiler']]],
  ['İçerik', [['metinler', 'Sayfa metinleri ve görseller'], ['hizmetler', 'Hizmetler'], ['paketler', 'Paketler'], ['referanslar', 'Referanslar ve slaytlar'], ['sss', 'Sık sorulan sorular'], ['olusturucu', 'Paket oluşturucu', 1], ['medya', 'Medya kütüphanesi']]],
  ['Pazarlama', [['sosyal', 'Instagram ve sosyal medya'], ['seo', 'SEO']]],
  ['Yönetim', [['ayarlar', 'Site ayarları', 1], ['kullanicilar', 'Kullanıcılar', 1], ['hesap', 'Hesabım']]]
];
let newCount = 0;
function shell() {
  app.innerHTML = `${isDemo() ? '<div class="demo-bar"><b>PANEL DEMOSU</b> · Her şeyi gezebilirsiniz; yaptığınız değişiklikler kaydedilmez. Talepler ve randevular örnek verilerdir.</div>' : ''}<div class="mtop"><button type="button" id="mo" aria-label="Menü">☰</button><img src="/img/logo-w.png" alt="Blue Creative"></div>
  <div class="shell" id="sh"><aside class="side"><div class="lg"><img src="/img/logo-w.png" alt="Blue Creative"></div>
  ${NAV.map(([g, items]) => `<div class="grp">${g}</div>` + items.filter(i => !i[2] || isAdmin()).map(([k, t]) => `<a href="#${k}" data-r="${k}">${t}${k === 'talepler' ? '<span class="n" id="nc" hidden></span>' : ''}</a>`).join('')).join('')}
  <a href="/" target="_blank" rel="noopener">Siteyi görüntüle ↗</a>
  <div class="me"><b>${esc(B.me.name || B.me.email)}</b>${B.me.role === 'admin' ? 'Yönetici' : B.me.role === 'demo' ? 'Demo hesabı' : 'Editör'}<br><button type="button" id="lo">Çıkış yap</button></div></aside>
  <main class="main" id="main"></main></div>`;
  $('#lo').onclick = async () => { await post('/api/auth/logout').catch(() => {}); B = null; start(); };
  $('#mo').onclick = () => $('#sh').classList.toggle('open');
  $('.side').addEventListener('click', e => { if (e.target.closest('a')) $('#sh').classList.remove('open'); });
  route(); refreshCount();
}
window.addEventListener('hashchange', () => B && route());
async function refreshCount() { try { const s = await api('/api/admin/summary'); newCount = s.newLeads; const n = $('#nc'); if (n) { n.hidden = !newCount; n.textContent = newCount; } } catch {} }
function route() {
  const r = (location.hash.slice(1) || 'pano').split('/')[0];
  $$('.side a[data-r]').forEach(a => a.setAttribute('aria-current', a.dataset.r === r ? 'page' : 'false'));
  const v = VIEWS[r] || VIEWS.pano;
  const m = $('#main'); m.innerHTML = '<div class="empty">Yükleniyor…</div>'; m.focus?.();
  Promise.resolve(v(m)).catch(e => { m.innerHTML = `<div class="card empty">${esc(e.message)}</div>`; });
  scrollTo(0, 0);
}
const head = (t, p, actions = '') => `<div class="top"><div><h1>${t}</h1>${p ? `<p>${p}</p>` : ''}</div><div class="row">${actions}</div></div>`;

/* ---------- modal & generic forms ---------- */
function modal(title, html, { wide } = {}) {
  const d = document.createElement('div'); d.className = 'md' + (wide ? ' wide' : '');
  d.innerHTML = `<div role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="mh"><h2>${esc(title)}</h2><button class="x" type="button" aria-label="Kapat">×</button></div>${html}</div>`;
  document.body.appendChild(d);
  const close = () => { d.remove(); document.removeEventListener('keydown', k); };
  const k = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', k);
  $('.x', d).onclick = close; d.addEventListener('mousedown', e => { if (e.target === d) close(); });
  setTimeout(() => $('input,textarea,select', d)?.focus(), 30);
  return { el: d, close };
}
// field: [key, label, type, opts]
function fieldHtml([k, label, type = 'text', o = {}], v) {
  const hint = o.hint ? `<small>${o.hint}</small>` : '';
  if (type === 'check') return `<label class="chk"><input type="checkbox" name="${k}"${v ? ' checked' : ''}> ${label}</label>`;
  if (type === 'textarea' || type === 'lines') return `<label class="f"><span>${label} ${type === 'lines' ? '<small>(her satıra bir madde)</small>' : ''}</span><textarea name="${k}" rows="${o.rows || 4}">${esc(type === 'lines' ? (v || []).join('\n') : v)}</textarea>${hint}</label>`;
  if (type === 'tags') return `<label class="f"><span>${label} <small>(virgülle ayırın)</small></span><input type="text" name="${k}" value="${esc((v || []).join(', '))}">${hint}</label>`;
  if (type === 'select') return `<label class="f"><span>${label}</span><select name="${k}">${o.options.map(([a, b]) => `<option value="${esc(a)}"${String(v ?? '') === String(a) ? ' selected' : ''}>${esc(b)}</option>`).join('')}</select>${hint}</label>`;
  if (type === 'image') return `<div class="f"><span>${label}</span><div class="imgpick"><img src="${esc(v || '/img/mark-w.png')}" alt=""><input type="hidden" name="${k}" value="${esc(v)}"><button type="button" class="btn g s" data-pick="${k}">Görsel seç</button>${o.clear ? `<button type="button" class="btn g s" data-clear="${k}">Kaldır</button>` : ''}</div>${hint}</div>`;
  if (type === 'icon') return `<label class="f"><span>${label}</span><select name="${k}">${Object.keys(B.icons).map(i => `<option value="${i}"${v === i ? ' selected' : ''}>${ICON_NAMES[i] || i}</option>`).join('')}</select></label>`;
  return `<label class="f"><span>${label}</span><input type="${type}" name="${k}" value="${esc(v)}"${o.ph ? ` placeholder="${esc(o.ph)}"` : ''}>${hint}</label>`;
}
const imgLabel = (k, t) => k === 'logo-header' ? 'Üst menü logosu' : k === 'logo-footer' ? 'Alt bilgi logosu' : /mark/.test(t.v) ? 'Arka plandaki silik logo' : /sosyal-medya/.test(t.v) ? 'Sosyal medya bölümü görseli' : 'Görsel';
const ICON_NAMES = { sm: 'Sosyal medya', vd: 'Video', dr: 'Drone / fotoğraf', wb: 'Web', lg: 'Kurumsal kimlik', pr: 'Basılı', tb: 'Tabela', gy: 'Araç / giydirme', am: 'Ambalaj', pm: 'Promosyon', ad: 'Reklam', mt: 'Metin yazarlığı' };
function readFields(root, fields) {
  const o = {};
  for (const [k, , type = 'text'] of fields) {
    const el = root.querySelector(`[name="${k}"]`); if (!el) continue;
    if (type === 'check') o[k] = el.checked;
    else if (type === 'lines') o[k] = el.value.split('\n').map(s => s.trim()).filter(Boolean);
    else if (type === 'tags') o[k] = el.value.split(',').map(s => s.trim()).filter(Boolean);
    else if (type === 'number') o[k] = el.value === '' ? null : Number(el.value);
    else o[k] = el.value;
  }
  return o;
}
function wirePickers(root) {
  root.addEventListener('click', async e => {
    const p = e.target.closest('[data-pick]'), c = e.target.closest('[data-clear]');
    if (c) { const k = c.dataset.clear; root.querySelector(`[name="${k}"]`).value = ''; c.closest('.imgpick').querySelector('img').src = '/img/mark-w.png'; }
    if (!p) return;
    const url = await pickMedia(); if (!url) return;
    const k = p.dataset.pick; root.querySelector(`[name="${k}"]`).value = url; p.closest('.imgpick').querySelector('img').src = url;
    root.dispatchEvent(new Event('input', { bubbles: true }));
  });
}
function editForm(title, fields, data, onSave, onDelete) {
  const m = modal(title, `<form class="form" id="ef">${fields.map(f => fieldHtml(f, data[f[0]])).join('')}
    <div class="ft">${onDelete ? '<button type="button" class="btn r" id="efd">Sil</button>' : '<span></span>'}<div class="row"><button type="button" class="btn g" id="efc">Vazgeç</button><button class="btn" type="submit">Kaydet</button></div></div></form>`);
  const f = $('#ef', m.el); wirePickers(f);
  $('#efc', m.el).onclick = m.close;
  f.addEventListener('submit', e => { e.preventDefault(); busy($('[type=submit]', f), async () => { await onSave(readFields(f, fields)); m.close(); toast('Kaydedildi'); }); });
  if (onDelete) $('#efd', m.el).onclick = () => { if (confirm('Silmek istediğinize emin misiniz? Bu işlem geri alınamaz.')) busy($('#efd', m.el), async () => { await onDelete(); m.close(); toast('Silindi'); }); };
  return m;
}

/* ---------- media ---------- */
async function compress(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return { blob: file, type: file.type };
  const img = await createImageBitmap(file).catch(() => null); if (!img) return { blob: file, type: file.type };
  const max = 1800, s = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  for (const q of [0.86, 0.75, 0.6]) {
    const blob = await new Promise(r => c.toBlob(r, 'image/webp', q));
    if (blob && blob.size < 1800000) return { blob, type: 'image/webp' };
  }
  return { blob: file, type: file.type };
}
async function upload(files) {
  const out = [];
  for (const f of files) {
    const { blob, type } = await compress(f);
    if (blob.size > 1900000) { toast(`${f.name}: dosya çok büyük (en fazla 1,9 MB).`, true); continue; }
    const r = await api('/api/admin/media', { method: 'POST', raw: true, body: blob, type, name: f.name });
    out.push(r.url);
  }
  return out;
}
function dropZone(el, onFiles) {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.multiple = true; inp.hidden = true; el.after(inp);
  el.onclick = () => inp.click(); el.tabIndex = 0; el.onkeydown = e => { if (e.key === 'Enter') inp.click(); };
  inp.onchange = () => { onFiles([...inp.files]); inp.value = ''; };
  el.ondragover = e => { e.preventDefault(); el.classList.add('on'); }; el.ondragleave = () => el.classList.remove('on');
  el.ondrop = e => { e.preventDefault(); el.classList.remove('on'); onFiles([...e.dataTransfer.files]); };
}
function pickMedia() {
  return new Promise(async resolve => {
    const m = modal('Görsel seç', `<div class="drop" id="pd">Bilgisayarınızdan görsel yüklemek için tıklayın ya da sürükleyip bırakın</div>
      <p class="muted sm">Yüklenen görseller otomatik olarak küçültülür. Ya da bir görsel adresi girin:</p>
      <div class="row"><input type="url" id="pu" placeholder="https://… veya /img/…"><button class="btn g" type="button" id="pok">Kullan</button></div>
      <h3 style="margin:18px 0 10px;font-size:15px">Kütüphane</h3><div class="mgrid" id="pg"><div class="empty">Yükleniyor…</div></div>`, { wide: true });
    let done = false; const fin = u => { if (done) return; done = true; m.close(); resolve(u); };
    const obs = new MutationObserver(() => { if (!document.body.contains(m.el)) { obs.disconnect(); if (!done) { done = true; resolve(null); } } }); obs.observe(document.body, { childList: true });
    $('#pok', m.el).onclick = () => { const u = $('#pu', m.el).value.trim(); if (u) fin(u); };
    dropZone($('#pd', m.el), async files => { $('#pd', m.el).textContent = 'Yükleniyor…'; try { const u = await upload(files); if (u[0]) fin(u[0]); } catch (e) { toast(e.message, true); } $('#pd', m.el).textContent = 'Bilgisayarınızdan görsel yüklemek için tıklayın ya da sürükleyip bırakın'; });
    const { media } = await api('/api/admin/media');
    const lib = [...media.map(x => '/media/' + x.id), '/img/logo-w.png', '/img/mark-w.png', '/img/mark-n.png', '/img/sosyal-medya.jpg', '/img/banner1.jpg', '/img/banner2.jpg', '/img/banner4.jpg', '/img/ref-sr.png', '/img/ref-ozdemir.png', '/img/ref-temizel.png', '/img/ref-sengoz.png', '/img/ref-byk.png'];
    $('#pg', m.el).innerHTML = lib.map(u => `<figure><button type="button" class="pick" data-u="${esc(u)}"><img src="${esc(u)}" alt="" loading="lazy"></button></figure>`).join('');
    $('#pg', m.el).onclick = e => { const b = e.target.closest('[data-u]'); if (b) fin(b.dataset.u); };
  });
}

/* ---------- generic ordered list (items table) ---------- */
async function itemList(root, { kind, title, sub, fields, row, defaults = {}, parent, addLabel = 'Yeni ekle', onChange }) {
  const load = async () => {
    let { items } = await api('/api/admin/items?kind=' + kind);
    if (parent) items = items.filter(i => i.parent === parent);
    root.innerHTML = `<div class="card">${title ? `<div class="row" style="justify-content:space-between;margin-bottom:6px"><div><h2 style="margin:0">${title}</h2>${sub ? `<p class="muted sm" style="margin:4px 0 0">${sub}</p>` : ''}</div><button class="btn s" type="button" data-add>${addLabel}</button></div>` : `<div class="row" style="justify-content:flex-end"><button class="btn s" type="button" data-add>${addLabel}</button></div>`}
      <div class="list">${items.length ? items.map((it, i) => `<div class="li ${it.visible ? '' : 'off'}" data-id="${it.id}"><div class="ord"><button type="button" data-up aria-label="Yukarı"${i ? '' : ' disabled'}>▲</button><button type="button" data-down aria-label="Aşağı"${i < items.length - 1 ? '' : ' disabled'}>▼</button></div>${row(it)}<label class="chk sm" title="Sitede göster"><input type="checkbox" data-vis${it.visible ? ' checked' : ''}> Görünür</label><button class="btn g s" type="button" data-edit>Düzenle</button></div>`).join('') : '<div class="empty">Henüz kayıt yok.</div>'}</div></div>`;
    const ids = items.map(i => i.id);
    root.querySelectorAll('[data-add]').forEach(b => b.onclick = () => editForm(addLabel, fields, { ...defaults }, async d => { await post('/api/admin/items', { kind, parent, data: d }); await load(); onChange?.(); }));
    root.onclick = async e => {
      const li = e.target.closest('.li'); if (!li) return; const id = Number(li.dataset.id); const it = items.find(x => x.id === id);
      if (e.target.closest('[data-edit]')) editForm('Düzenle', fields, it, async d => { await put('/api/admin/items/' + id, { data: d }); await load(); onChange?.(); }, async () => { await del('/api/admin/items/' + id); await load(); onChange?.(); });
      const up = e.target.closest('[data-up]'), dn = e.target.closest('[data-down]');
      if (up || dn) { const i = ids.indexOf(id), j = up ? i - 1 : i + 1; [ids[i], ids[j]] = [ids[j], ids[i]]; await post('/api/admin/items/reorder', { ids }); await load(); onChange?.(); }
    };
    root.onchange = async e => { const v = e.target.closest('[data-vis]'); if (!v) return; const id = Number(e.target.closest('.li').dataset.id); await busy(null, () => put('/api/admin/items/' + id, { visible: v.checked })); e.target.closest('.li').classList.toggle('off', !v.checked); toast(v.checked ? 'Sitede gösteriliyor' : 'Siteden gizlendi'); };
  };
  await load();
}

/* ---------- views ---------- */
const LEAD_TYPES = { teklif: 'Teklif formu', paket: 'Paket oluşturucu', hizli: 'Hızlı iletişim', analiz: 'Marka analizi', randevu: 'Randevu' };
const LEAD_ST = [['yeni', 'Yeni'], ['arandi', 'Arandı'], ['teklif', 'Teklif verildi'], ['anlasildi', 'Anlaşıldı'], ['olumsuz', 'Olumsuz']];
const AP_ST = [['bekliyor', 'Bekliyor'], ['onaylandi', 'Onaylandı'], ['tamamlandi', 'Tamamlandı'], ['iptal', 'İptal']];
const stTag = (s, L) => `<span class="tag st-${s}">${esc((L.find(x => x[0] === s) || [s, s])[1])}</span>`;

const VIEWS = {
  async pano(m) {
    const s = await api('/api/admin/summary');
    m.innerHTML = head(`Merhaba ${esc((B.me.name || '').split(' ')[0])}`, 'Sitenizde neler olduğuna kısa bir bakış.') +
      `<div class="grid g3"><a class="card kpi" href="#talepler" style="text-decoration:none"><b>${s.newLeads}</b><span>Yanıt bekleyen yeni talep</span></a>
      <a class="card kpi" href="#randevular" style="text-decoration:none"><b>${s.upcoming.length}</b><span>Yaklaşan randevu</span></a>
      <a class="card kpi" href="#istatistik" style="text-decoration:none"><b>${s.visitors7}</b><span>Son 7 günde ziyaretçi</span></a></div>
      <div class="grid g2" style="margin-top:16px"><div class="card"><h2>Son talepler</h2><div class="list">${s.lastLeads.length ? s.lastLeads.map(l => `<a class="li click" href="#talepler/${l.id}" style="text-decoration:none;color:inherit"><div class="tx"><b>${esc(l.name || l.phone || 'İsimsiz')}</b><span>${LEAD_TYPES[l.type] || l.type} · ${fmtDate(l.created)}</span></div>${stTag(l.status, LEAD_ST)}</a>`).join('') : '<div class="empty">Henüz talep yok.</div>'}</div></div>
      <div class="card"><h2>Yaklaşan randevular</h2><div class="list">${s.upcoming.length ? s.upcoming.map(a => `<div class="li"><div class="tx"><b>${esc(a.name)}</b><span>${fmtDay(a.day)} · ${a.time} · ${esc(a.phone)}</span></div>${stTag(a.status, AP_ST)}</div>`).join('') : '<div class="empty">Yaklaşan randevu yok.</div>'}</div></div></div>`;
  },

  async talepler(m) {
    let f = { status: '', type: '', q: '' };
    const openId = Number(location.hash.split('/')[1]) || 0;
    m.innerHTML = head('Talepler', 'Teklif formu, paket oluşturucu, hızlı iletişim ve randevulardan gelen tüm talepler.') +
      `<div class="card"><div class="tabs" id="lt"></div><div class="row" style="margin-bottom:10px"><input type="text" id="lq" placeholder="İsim, telefon ya da mesajda ara" style="max-width:320px"><select id="ly" style="max-width:220px"><option value="">Tüm kaynaklar</option>${Object.entries(LEAD_TYPES).map(([a, b]) => `<option value="${a}">${b}</option>`).join('')}</select></div><div class="list" id="ll"></div></div>`;
    let leads = [];
    const load = async () => {
      const qs = new URLSearchParams(Object.entries(f).filter(([, v]) => v));
      const r = await api('/api/admin/leads?' + qs); leads = r.leads;
      const total = Object.values(r.counts).reduce((a, b) => a + b, 0);
      $('#lt').innerHTML = [['', 'Tümü', total], ...LEAD_ST.map(([a, b]) => [a, b, r.counts[a] || 0])].map(([a, b, n]) => `<button type="button" data-s="${a}" aria-pressed="${f.status === a}">${b}<i>${n}</i></button>`).join('');
      $('#ll').innerHTML = leads.length ? leads.map(l => `<div class="li click" data-id="${l.id}"><div class="tx"><b>${esc(l.name || 'İsimsiz')} ${l.phone ? '· ' + esc(l.phone) : ''}</b><span>${LEAD_TYPES[l.type] || l.type} · ${fmtDate(l.created)} · ${esc((l.summary || '').replace(/\s+/g, ' ').slice(0, 90))}</span></div>${stTag(l.status, LEAD_ST)}</div>`).join('') : '<div class="empty">Bu filtreye uyan talep yok.</div>';
    };
    $('#lt').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { f.status = b.dataset.s; load(); } };
    let qt; $('#lq').oninput = e => { clearTimeout(qt); qt = setTimeout(() => { f.q = e.target.value.trim(); load(); }, 300); };
    $('#ly').onchange = e => { f.type = e.target.value; load(); };
    $('#ll').onclick = e => { const li = e.target.closest('[data-id]'); if (li) openLead(leads.find(l => l.id === Number(li.dataset.id)), load); };
    await load();
    if (openId) { const l = leads.find(x => x.id === openId); if (l) openLead(l, load); history.replaceState(null, '', '#talepler'); }
  },

  async randevular(m) {
    const { appts, today } = await api('/api/admin/appts');
    const up = appts.filter(a => a.day >= today).sort((a, b) => (a.day + a.time).localeCompare(b.day + b.time)), past = appts.filter(a => a.day < today);
    const rowA = a => `<div class="li" data-id="${a.id}"><div class="tx"><b>${fmtDay(a.day)} · ${a.time} — ${esc(a.name)}</b><span>${esc(a.phone)}${a.email ? ' · ' + esc(a.email) : ''}${a.note ? ' · ' + esc(a.note) : ''}</span></div>
      <a class="btn g s" href="${telLink(a.phone)}">Ara</a><a class="btn g s" href="${waLink(a.phone)}" target="_blank" rel="noopener">WhatsApp</a>
      <select data-st style="width:150px">${AP_ST.map(([v, t]) => `<option value="${v}"${a.status === v ? ' selected' : ''}>${t}</option>`).join('')}</select></div>`;
    const S = B.settings;
    m.innerHTML = head('Randevular', 'Sitedeki takvimden alınan online görüşme randevuları.') +
      `<div class="card"><h2>Yaklaşan</h2><div class="list" id="au">${up.length ? up.map(rowA).join('') : '<div class="empty">Yaklaşan randevu yok.</div>'}</div></div>
      <div class="card"><h2>Geçmiş</h2><div class="list" id="ap">${past.length ? past.slice(0, 50).map(rowA).join('') : '<div class="empty">Geçmiş randevu yok.</div>'}</div></div>
      ${isAdmin() ? `<div class="card"><h2>Takvim ayarları</h2><form class="form" id="as">
        <label class="chk"><input type="checkbox" name="appt_enabled"${S.appt_enabled === '1' ? ' checked' : ''}> Sitede randevu takvimini göster</label>
        <div class="f"><span>Çalışma günleri</span><div class="days7">${['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].map((d, i) => `<label><input type="checkbox" name="d${i + 1}"${String(S.appt_days).split(',').includes(String(i + 1)) ? ' checked' : ''}> ${d}</label>`).join('')}</div></div>
        <div class="grid g3">${fieldHtml(['appt_start', 'Başlangıç saati', 'time'], S.appt_start)}${fieldHtml(['appt_end', 'Bitiş saati', 'time'], S.appt_end)}${fieldHtml(['appt_slot', 'Görüşme süresi (dakika)', 'number'], S.appt_slot)}</div>
        <div class="grid g2">${fieldHtml(['appt_horizon', 'Kaç gün ilerisi seçilebilsin', 'number'], S.appt_horizon)}${fieldHtml(['appt_closed', 'Kapalı günler', 'text', { ph: '2026-12-31, 2027-01-01', hint: 'Tatil ya da izin günlerini YYYY-AA-GG biçiminde virgülle yazın.' }], S.appt_closed)}</div>
        <div><button class="btn" type="submit">Ayarları kaydet</button></div></form></div>` : ''}`;
    m.onchange = async e => { const s = e.target.closest('[data-st]'); if (!s) return; const id = s.closest('[data-id]').dataset.id; await busy(null, () => put('/api/admin/appts/' + id, { status: s.value })); toast('Durum güncellendi'); };
    const fs = $('#as');
    if (fs) fs.onsubmit = e => {
      e.preventDefault();
      const days = [1, 2, 3, 4, 5, 6, 7].filter(i => fs['d' + i].checked).join(',');
      const v = { 'set:appt_enabled': fs.appt_enabled.checked ? '1' : '0', 'set:appt_days': days, 'set:appt_start': fs.appt_start.value, 'set:appt_end': fs.appt_end.value, 'set:appt_slot': fs.appt_slot.value, 'set:appt_horizon': fs.appt_horizon.value, 'set:appt_closed': fs.appt_closed.value };
      busy($('[type=submit]', fs), async () => { await put('/api/admin/kv', { entries: v }); for (const [k, x] of Object.entries(v)) B.settings[k.slice(4)] = x; toast('Takvim ayarları kaydedildi'); });
    };
  },

  async istatistik(m) {
    let days = 30;
    const draw = async () => {
      const s = await api('/api/admin/stats?days=' + days);
      const map = Object.fromEntries(s.daily.map(r => [r.day, r.n])), um = Object.fromEntries(s.uniq.map(r => [r.day, r.n]));
      const list = []; const d = new Date(s.from + 'T12:00:00Z'); while (d.toISOString().slice(0, 10) <= s.today) { const k = d.toISOString().slice(0, 10); list.push([k, um[k] || 0, map[k] || 0]); d.setUTCDate(d.getUTCDate() + 1); }
      const max = Math.max(1, ...list.map(x => x[1]));
      const tv = list.reduce((a, x) => a + x[1], 0), tp = list.reduce((a, x) => a + x[2], 0);
      const PN = { index: 'Ana sayfa', hakkimizda: 'Biz kimiz', hizmetler: 'Hizmetler', paketler: 'Paketler', iletisim: 'İletişim' };
      const hb = (rows, lab) => { const mx = Math.max(1, ...rows.map(r => r.n)); return rows.length ? `<div class="hb">${rows.map(r => `<div><span>${esc(lab(r))}</span><b>${r.n}</b><i><em style="width:${r.n / mx * 100}%"></em></i></div>`).join('')}</div>` : '<div class="empty">Henüz veri yok.</div>'; };
      $('#sv').innerHTML = `<div class="grid g3"><div class="card kpi"><b>${tv}</b><span>Ziyaretçi (günlük tekil toplam)</span></div><div class="card kpi"><b>${tp}</b><span>Sayfa görüntüleme</span></div><div class="card kpi"><b>${tv ? (tp / tv).toFixed(1) : 0}</b><span>Ziyaret başına sayfa</span></div></div>
        <div class="card" style="margin-top:16px"><h2>Günlük ziyaretçi</h2><div class="bars">${list.map(([k, u, p]) => `<div style="height:${u / max * 100}%" data-t="${fmtDay(k)}: ${u} ziyaretçi, ${p} görüntüleme"></div>`).join('')}</div></div>
        <div class="grid g2" style="margin-top:16px"><div class="card"><h2>En çok bakılan sayfalar</h2>${hb(s.pages, r => PN[r.path] || r.path)}</div><div class="card"><h2>Ziyaretçilerin geldiği siteler</h2>${hb(s.refs, r => r.ref)}<p class="muted sm">Doğrudan adres yazarak gelenler bu listede görünmez.</p></div></div>`;
    };
    m.innerHTML = head('Ziyaretçiler', 'Çerez kullanmadan, kişisel veri tutmadan sayılan ziyaret istatistikleri. Panelde oturumu açık olan kişiler ve arama motoru botları sayılmaz.', `<div class="tabs" id="sr" style="margin:0">${[7, 30, 90].map(n => `<button type="button" data-n="${n}" aria-pressed="${n === days}">${n} gün</button>`).join('')}</div>`) + '<div id="sv"></div>';
    $('#sr').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; days = Number(b.dataset.n); $$('#sr button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); };
    await draw();
  },

  async metinler(m) {
    const C = B.content, pages = [...new Set([...Object.values(C.texts).map(t => t.p), ...Object.values(C.imgs).map(t => t.p)])];
    let cur = location.hash.split('/')[1] ? decodeURIComponent(location.hash.split('/')[1]) : pages[0];
    const LBL = { h1: 'Sayfa başlığı', h2: 'Bölüm başlığı', h3: 'Alt başlık', h4: 'Küçük başlık', p: 'Paragraf', b: 'Etiket', a: 'Buton yazısı', button: 'Buton yazısı', blockquote: 'Alıntı', span: 'Kısa yazı', small: 'Küçük yazı', legend: 'Form sorusu' };
    m.innerHTML = head('Sayfa metinleri ve görseller', 'Sitedeki yazıları ve görselleri buradan değiştirin. Boş bıraktığınız alanda varsayılan yazı kullanılır.') +
      `<div class="note" style="margin-bottom:14px">Başlıklarda bir kelimeyi altı çizili vurgulu göstermek için onu çift köşeli paranteze alın: <b>Aradığınız [['Siz']] burada!</b></div>
      <div class="tabs" id="pt">${pages.map(p => `<button type="button" data-p="${esc(p)}" aria-pressed="${p === cur}">${esc(p)}</button>`).join('')}</div><div class="card" id="pe"></div>`;
    const draw = () => {
      const kv = B.kv;
      const T = Object.entries(C.texts).filter(([, t]) => t.p === cur), I = Object.entries(C.imgs).filter(([, t]) => t.p === cur);
      $('#pe').innerHTML = `<form id="tf">${I.map(([k, t]) => `<div class="tx-item">${fieldHtml(['img:' + k, imgLabel(k, t), 'image', { clear: true, hint: 'Varsayılan: ' + t.v }], kv['img:' + k] || t.v)}</div>`).join('')}
        ${T.map(([k, t]) => `<div class="tx-item${kv['txt:' + k] !== undefined ? ' ch' : ''}" data-k="${k}"><div class="h"><b class="sm">${LBL[t.l] || t.l}</b><span>${kv['txt:' + k] !== undefined ? '<button type="button" class="btn g s" data-reset>Varsayılana dön</button>' : 'Varsayılan'}</span></div><textarea name="txt:${k}" rows="${t.v.length > 120 ? 3 : 1}" data-def="${esc(t.v)}">${esc(kv['txt:' + k] ?? t.v)}</textarea></div>`).join('')}
        <div class="row" style="position:sticky;bottom:0;background:#fff;padding:12px 0"><button class="btn" type="submit">Değişiklikleri kaydet</button><span class="muted sm" id="tc"></span></div></form>`;
      const f = $('#tf'); wirePickers(f);
      const changed = () => $$('textarea,input[type=hidden]', f).filter(el => { const k = el.name; const def = k.startsWith('txt:') ? el.dataset.def : C.imgs[k.slice(4)].v; const curv = k.startsWith('txt:') ? (B.kv[k] ?? def) : (B.kv[k] || def); return el.value !== curv; });
      f.oninput = () => { const n = changed().length; $('#tc').textContent = n ? `${n} kaydedilmemiş değişiklik` : ''; };
      f.onclick = e => { const r = e.target.closest('[data-reset]'); if (!r) return; const ta = r.closest('.tx-item').querySelector('textarea'); ta.value = ta.dataset.def; f.oninput(); };
      f.onsubmit = e => {
        e.preventDefault(); const entries = {};
        for (const el of $$('textarea,input[type=hidden]', f)) {
          const k = el.name, def = k.startsWith('txt:') ? el.dataset.def : C.imgs[k.slice(4)].v;
          const v = el.value.trim() === '' && k.startsWith('img:') ? def : el.value;
          const nv = v === def ? null : v;
          if ((B.kv[k] ?? null) !== nv) entries[k] = nv;
        }
        if (!Object.keys(entries).length) return toast('Değişiklik yok');
        busy($('[type=submit]', f), async () => { await put('/api/admin/kv', { entries }); for (const [k, v] of Object.entries(entries)) { if (v === null) delete B.kv[k]; else B.kv[k] = v; } draw(); toast('Kaydedildi. Değişiklikler sitede yayında.'); });
      };
    };
    $('#pt').onclick = e => { const b = e.target.closest('[data-p]'); if (!b) return; cur = b.dataset.p; $$('#pt button').forEach(x => x.setAttribute('aria-pressed', x === b)); history.replaceState(null, '', '#metinler/' + encodeURIComponent(cur)); draw(); };
    draw();
  },

  async hizmetler(m) {
    const { items: groups } = await api('/api/admin/items?kind=groups');
    m.innerHTML = head('Hizmetler', 'Hizmetler sayfasındaki kartlar, detay pencereleri ve ana sayfadaki hizmet kutucukları.') + '<div id="hl"></div>';
    await itemList($('#hl'), {
      kind: 'services', addLabel: 'Yeni hizmet', defaults: { icon: 'sm', featured: false, items: [], tags: [] },
      row: s => `<div class="tx"><b>${esc(s.title)}</b><span>${esc(s.short || '')}</span></div>${s.featured ? '<span class="tag">Ana sayfada</span>' : ''}`,
      fields: [['icon', 'İkon', 'icon'], ['title', 'Hizmet adı'], ['short', 'Kart açıklaması', 'textarea', { rows: 2 }], ['long', 'Detay penceresi açıklaması', 'textarea', { rows: 3 }], ['items', 'Neler dahil?', 'lines', { rows: 6 }], ['tags', 'Etiketler', 'tags'], ['duration', 'Çalışma şekli', 'text', { ph: 'Aylık, Proje bazlı, Tek seferlik…' }],
        ['pkg_tab', 'Bağlı paket sekmesi', 'select', { options: [['', 'Yok (paket oluşturucuya yönlendir)'], ...groups.map((g, i) => [String(i), g.name])] }], ['image', 'Detay penceresi görseli', 'image', { clear: true }],
        ['featured', 'Ana sayfadaki hizmet kutucuklarında göster', 'check'], ['tile_title', 'Ana sayfa kutucuk başlığı', 'text', { hint: 'Boş bırakırsanız hizmet adı kullanılır.' }], ['tile_text', 'Ana sayfa kutucuk alt yazısı']]
    });
  },

  async paketler(m) {
    m.innerHTML = head('Paketler', 'Paketler sayfasındaki sekmeler ve paket kartları. Her sekmenin son paketi “Prestij paket” olarak öne çıkar.', '<button class="btn" type="button" id="ng">Yeni sekme</button>') + '<div id="pg"></div>';
    const load = async () => {
      const { items: groups } = await api('/api/admin/items?kind=groups');
      $('#pg').innerHTML = groups.map(g => `<div class="card" data-g="${g.id}"><div class="row" style="justify-content:space-between"><div><h2 style="margin:0">${esc(g.name)}</h2><p class="muted sm" style="margin:2px 0 0">Bağlı hizmet: ${esc(g.service || '—')}${g.visible ? '' : ' · Gizli'}</p></div><div class="row"><button class="btn g s" type="button" data-ge>Sekmeyi düzenle</button></div></div><div data-pl></div></div>`).join('') || '<div class="card empty">Henüz paket sekmesi yok.</div>';
      for (const g of groups) {
        const el = $(`[data-g="${g.id}"]`);
        $('[data-ge]', el).onclick = () => editForm('Sekmeyi düzenle', [['name', 'Sekme adı'], ['service', 'Bağlı hizmet adı', 'text', { hint: 'İletişim formunda işaretlenecek hizmetin adı.' }], ['visible', 'Sitede göster', 'check']], g, async d => { const { visible, ...data } = d; await put('/api/admin/items/' + g.id, { data, visible }); load(); }, async () => { await del('/api/admin/items/' + g.id); load(); });
        await itemList($('[data-pl]', el), { kind: 'packages', parent: g.id, addLabel: 'Paket ekle', defaults: { items: [], tags: [] },
          row: p => `<div class="tx"><b>${esc(p.name)}${p.price ? ' · ' + esc(p.price) : ''}</b><span>${esc(p.audience || '')} · ${(p.items || []).length} madde</span></div>`,
          fields: [['name', 'Paket adı'], ['audience', 'Kime yönelik'], ['price', 'Başlangıç fiyatı', 'text', { hint: 'Örnek: 4.000 TL veya 7.500 TL / ay. Boş bırakılırsa "Fiyat için teklif alın" yazar.' }], ['items', 'Paket içeriği', 'lines', { rows: 7 }], ['tags', 'Etiketler', 'tags', { hint: 'Örnek: Aylık, En az 3 ay' }], ['featured', 'Öne çıkan paket (koyu renkli kart)', 'check']] });
      }
    };
    $('#ng').onclick = () => editForm('Yeni sekme', [['name', 'Sekme adı'], ['service', 'Bağlı hizmet adı']], {}, async d => { await post('/api/admin/items', { kind: 'groups', data: d }); load(); });
    await load();
  },

  async referanslar(m) {
    m.innerHTML = head('Referanslar ve slaytlar', 'Ana sayfadaki referans logoları ve “Biz kimiz” bölümündeki görsel slaytı.') + '<div id="rl"></div><div id="sl" style="margin-top:16px"></div>';
    await itemList($('#rl'), { kind: 'refs', title: 'Referans logoları', sub: 'Lacivert zeminde gösterildiği için beyaz logolar en iyi sonucu verir.', addLabel: 'Logo ekle',
      row: r => `<img class="th" src="${esc(r.img)}" alt=""><div class="tx"><b>${esc(r.name)}</b></div>`, fields: [['name', 'Firma adı'], ['img', 'Logo', 'image']] });
    await itemList($('#sl'), { kind: 'slides', title: 'Biz kimiz slaytı', addLabel: 'Slayt ekle',
      row: r => `<img class="ph" src="${esc(r.img)}" alt=""><div class="tx"><b>${esc(r.title)}</b><span>${esc(r.text)}</span></div>`, fields: [['img', 'Görsel', 'image'], ['title', 'Başlık'], ['text', 'Açıklama']] });
  },

  async sss(m) {
    m.innerHTML = head('Sık sorulan sorular', 'İletişim sayfasındaki soru ve cevaplar.') + '<div id="fl"></div>';
    await itemList($('#fl'), { kind: 'faq', addLabel: 'Soru ekle', row: f => `<div class="tx"><b>${esc(f.q)}</b><span>${esc(f.a)}</span></div>`, fields: [['q', 'Soru'], ['a', 'Cevap', 'textarea', { rows: 4 }]] });
  },

  async olusturucu(m) {
    let cfg; try { cfg = B.settings.builder ? JSON.parse(B.settings.builder) : null; } catch { cfg = null; }
    cfg = JSON.parse(JSON.stringify(cfg || B.builderDefault));
    const slug = t => (t || '').toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '').slice(0, 16) || 'k' + Math.random().toString(36).slice(2, 6);
    const ta = (name, label, lines, hint, rows = 4) => `<label class="f"><span>${label}</span><textarea name="${name}" rows="${rows}">${esc(lines.join('\n'))}</textarea>${hint ? `<small>${hint}</small>` : ''}</label>`;
    const sets = (g, gi, kind, title) => (g[kind] || []).map((c, ci) => `<div class="grid g2"><label class="f"><span>${title} başlığı</span><input name="${gi}.${kind}.${ci}.l" value="${esc(c[1])}"></label>${ta(`${gi}.${kind}.${ci}.o`, 'Seçenekler', c[2], 'Her satıra bir seçenek.', 3)}</div>`).join('');
    const block = (g, gi, title) => `<div class="card form"><h2 style="margin:0">${esc(title)}</h2>
      <div class="grid g2"><label class="f"><span>Başlık</span><input name="${gi}.t" value="${esc(g.t)}"></label>${g.p !== undefined ? `<label class="f"><span>Açıklama / soru</span><input name="${gi}.p" value="${esc(g.p)}"></label>` : ''}</div>
      ${sets(g, gi, 'chips', 'Çoklu seçim')}${sets(g, gi, 'radios', 'Tek seçim')}
      ${g.n ? ta(`${gi}.n`, 'Adet seçilen kalemler', g.n.map(x => `${x[1]} | ${x[2]} | ${x[3]}`), 'Her satır: Ad | Açıklama | En fazla adet. Örnek: Post | Haftada | 14', 3) : ''}
      ${g.x ? ta(`${gi}.x`, 'Ek seçenekler (işaretlenebilir)', g.x, 'Her satıra bir seçenek.', 3) : ''}
      ${g.txt ? ta(`${gi}.txt`, 'Yazı alanları', g.txt.map(x => `${x[1]} | ${x[2]}`), 'Her satır: Başlık | Örnek yazı', 2) : ''}</div>`;
    m.innerHTML = head('Paket oluşturucu', 'Paketler sayfasının altındaki "Kendi paketinizi oluşturun" bölümündeki hizmetler, seçenekler ve adetler.') +
      `<form id="bf">${cfg.groups.map((g, i) => block(g, 'g' + i, g.t)).join('')}${block(cfg.ic, 'ic', 'Sosyal medya · içerik detayları')}
      <div class="card form">${ta('sure', 'Çalışma süresi seçenekleri', cfg.sure || [], 'Aylık hizmetlerde gösterilir. Her satıra bir seçenek.', 3)}
      <div class="row"><button class="btn" type="submit">Kaydet</button><button class="btn g" type="button" id="brs">Varsayılana dön</button></div></div></form>`;
    const lines = v => v.split('\n').map(x => x.trim()).filter(Boolean);
    $('#bf').onsubmit = e => {
      e.preventDefault(); const f = e.target, val = n => f.elements[n] ? f.elements[n].value : undefined;
      const read = (g, gi) => {
        if (val(gi + '.t') !== undefined) g.t = val(gi + '.t').trim();
        if (val(gi + '.p') !== undefined) g.p = val(gi + '.p').trim();
        for (const kind of ['chips', 'radios']) (g[kind] || []).forEach((c, ci) => { c[1] = val(`${gi}.${kind}.${ci}.l`).trim(); c[2] = lines(val(`${gi}.${kind}.${ci}.o`)); });
        if (g.n) g.n = lines(val(gi + '.n')).map((l, i) => { const [a, b = '', c = '10'] = l.split('|').map(x => x.trim()); const old = g.n.find(x => x[1] === a) || g.n[i]; return [old && old[1] === a ? old[0] : (old ? old[0] : slug(a)), a, b, Math.max(1, Math.min(999, parseInt(c) || 10)), 1]; });
        if (g.x) g.x = lines(val(gi + '.x'));
        if (g.txt) g.txt = lines(val(gi + '.txt')).map((l, i) => { const [a, b = ''] = l.split('|').map(x => x.trim()); return [(g.txt[i] || [slug(a)])[0], a, b]; });
      };
      cfg.groups.forEach((g, i) => read(g, 'g' + i)); read(cfg.ic, 'ic'); cfg.sure = lines(val('sure'));
      const v = JSON.stringify(cfg);
      busy($('[type=submit]', f), async () => { await put('/api/admin/kv', { entries: { 'set:builder': v } }); B.settings.builder = v; toast('Kaydedildi. Sitede güncellendi.'); });
    };
    $('#brs').onclick = e => { if (confirm('Paket oluşturucu varsayılan seçeneklere dönsün mü?')) busy(e.target, async () => { await put('/api/admin/kv', { entries: { 'set:builder': '' } }); B.settings.builder = ''; route(); toast('Varsayılana dönüldü'); }); };
  },

  async medya(m) {
    m.innerHTML = head('Medya kütüphanesi', 'Panelden yüklediğiniz görseller. Yüklenen görseller en fazla 1800 piksele küçültülür.') + '<div class="card"><div class="drop" id="md">Görsel yüklemek için tıklayın ya da sürükleyip bırakın</div><div class="mgrid" id="mg" style="margin-top:16px"></div></div>';
    const load = async () => { const { media } = await api('/api/admin/media'); $('#mg').innerHTML = media.length ? media.map(x => `<figure><img src="/media/${esc(x.id)}" alt="" loading="lazy"><figcaption><span>${esc(x.name || x.id)} · ${Math.round(x.size / 1024)} KB</span><div class="row"><button class="btn g s" type="button" data-copy="/media/${esc(x.id)}">Adresi kopyala</button><button class="btn r s" type="button" data-del="${esc(x.id)}">Sil</button></div></figcaption></figure>`).join('') : '<div class="empty">Henüz görsel yüklenmedi.</div>'; };
    dropZone($('#md'), files => busy(null, async () => { $('#md').textContent = 'Yükleniyor…'; await upload(files); $('#md').textContent = 'Görsel yüklemek için tıklayın ya da sürükleyip bırakın'; await load(); toast('Yüklendi'); }));
    $('#mg').onclick = async e => {
      const c = e.target.closest('[data-copy]'), d = e.target.closest('[data-del]');
      if (c) { try { await navigator.clipboard.writeText(location.origin + c.dataset.copy); toast('Adres kopyalandı'); } catch { toast(location.origin + c.dataset.copy); } }
      if (d && confirm('Bu görsel silinsin mi? Sitede kullanılıyorsa orada da görünmez olur.')) busy(d, async () => { await del('/api/admin/media/' + d.dataset.del); await load(); toast('Silindi'); });
    };
    await load();
  },

  async sosyal(m) {
    const S = B.settings, ig = await api('/api/admin/ig');
    m.innerHTML = head('Instagram ve sosyal medya', 'Sitedeki sosyal medya linkleri, Instagram paylaşımları ve YouTube videoları.') +
      `<div class="card"><h2>Sosyal medya hesapları</h2><form class="form" id="sf"><div class="grid g2">${[['instagram_url', 'Instagram'], ['facebook_url', 'Facebook'], ['linkedin_url', 'LinkedIn'], ['tiktok_url', 'TikTok'], ['youtube_url', 'YouTube']].map(([k, l]) => fieldHtml([k, l + ' adresi', 'url', { ph: 'https://…' }], S[k])).join('')}</div>
        <p class="muted sm" style="margin:0">Doldurduğunuz hesaplar sitenin alt kısmında simge olarak görünür.</p><div><button class="btn" type="submit"${isAdmin() ? '' : ' disabled title="Yalnızca yöneticiler değiştirebilir"'}>Kaydet</button></div></form></div>
      <div class="card"><h2>Instagram paylaşımları</h2>
        ${isAdmin() ? `<details${ig.hasToken ? '' : ' open'}><summary style="cursor:pointer;font-weight:600;margin-bottom:10px">${ig.hasToken ? 'Instagram bağlantısı' : 'Instagram hesabını bağlayın'}</summary>
        <div class="note" style="margin-bottom:12px">Instagram, paylaşımların başka sitelerde gösterilmesi için bir <b>erişim anahtarı</b> istiyor. Ajansın hesabı İşletme ya da İçerik Üreticisi hesabı olmalı.<ol style="margin:8px 0 0;padding-left:20px"><li>developers.facebook.com adresinde bir uygulama oluşturun ve <b>Instagram API</b> ürününü ekleyin (Instagram ile giriş).</li><li>Uygulamanın Instagram ayarlarında ajansın hesabını ekleyip <b>Generate token</b> ile erişim anahtarı oluşturun.</li><li>Anahtarı aşağıya yapıştırıp kaydedin, ardından <b>Paylaşımları çek</b>'e basın.</li></ol>Anahtar her hafta otomatik yenilenir; paylaşımlar 6 saatte bir kendiliğinden güncellenir.</div>
        <form class="row" id="tf"><input type="password" name="ig_token" placeholder="${ig.hasToken ? 'Kayıtlı anahtar ••••  (değiştirmek için yenisini yapıştırın)' : 'Instagram erişim anahtarı'}" style="flex:1;min-width:240px" autocomplete="off"><button class="btn" type="submit">Anahtarı kaydet</button></form></details>` : ''}
        <div class="row" style="justify-content:space-between;margin:14px 0"><span class="muted sm">${ig.username ? '@' + esc(ig.username) + ' · ' : ''}${ig.synced ? 'Son güncelleme: ' + fmtDate(Number(ig.synced)) : 'Henüz paylaşım çekilmedi.'}</span>${ig.hasToken ? '<button class="btn g s" type="button" id="isy">Paylaşımları çek</button>' : ''}</div>
        <p class="muted sm">Sitede göstermek istemediğiniz paylaşımların işaretini kaldırın. Ana sayfada en yeni 8 görünür paylaşım gösterilir.</p>
        <div class="ig" id="ig">${ig.posts.length ? ig.posts.map(p => `<label class="${p.visible ? 'on' : ''}"><input type="checkbox" data-id="${esc(p.id)}"${p.visible ? ' checked' : ''}><img src="${esc(p.type === 'VIDEO' ? (p.thumb || p.media_url) : p.media_url)}" alt="" loading="lazy" title="${esc((p.caption || '').slice(0, 120))}"></label>`).join('') : '<div class="empty">Paylaşım yok.</div>'}</div></div>
      <div class="card"><h2>YouTube videoları</h2><p class="muted sm">Kanal kimliğini girerseniz son 3 video ana sayfada gösterilir. Kanal kimliği “UC” ile başlar; YouTube'da kanalınızın Hakkında bölümündeki <b>Kanalı paylaş → Kanal kimliğini kopyala</b> ile alabilirsiniz.</p>
        <form class="row" id="yf"><input type="text" name="youtube_channel" value="${esc(S.youtube_channel || '')}" placeholder="UCxxxxxxxxxxxxxxxxxxxxxx" style="flex:1;min-width:240px"${isAdmin() ? '' : ' disabled'}><button class="btn" type="submit"${isAdmin() ? '' : ' disabled'}>Kaydet ve videoları çek</button></form></div>`;
    $('#sf').onsubmit = e => { e.preventDefault(); const entries = {}; for (const k of ['instagram_url', 'facebook_url', 'linkedin_url', 'tiktok_url', 'youtube_url']) entries['set:' + k] = e.target[k].value.trim(); busy($('[type=submit]', e.target), async () => { await put('/api/admin/kv', { entries }); for (const [k, v] of Object.entries(entries)) B.settings[k.slice(4)] = v; toast('Kaydedildi'); }); };
    const tf = $('#tf'); if (tf) tf.onsubmit = e => { e.preventDefault(); const v = tf.ig_token.value.trim(); if (!v) return; busy($('button', tf), async () => { await put('/api/admin/kv', { entries: { 'set:ig_token': v } }); const r = await post('/api/admin/ig/sync'); if (!r.ok) throw new Error(r.error); toast(`${r.count} paylaşım çekildi`); route(); }); };
    const sy = $('#isy'); if (sy) sy.onclick = () => busy(sy, async () => { const r = await post('/api/admin/ig/sync'); if (!r.ok) throw new Error(r.error); toast(`${r.count} paylaşım güncellendi`); route(); });
    $('#ig').onchange = async e => { const c = e.target.closest('[data-id]'); if (!c) return; c.closest('label').classList.toggle('on', c.checked); await busy(null, () => put('/api/admin/ig/' + encodeURIComponent(c.dataset.id), { visible: c.checked })); };
    $('#yf').onsubmit = e => { e.preventDefault(); const v = e.target.youtube_channel.value.trim(); busy($('button', e.target), async () => { await put('/api/admin/kv', { entries: { 'set:youtube_channel': v } }); B.settings.youtube_channel = v; if (v) { const r = await post('/api/admin/yt'); toast(r.count ? `${r.count} video bulundu` : 'Video bulunamadı; kanal kimliğini kontrol edin.', !r.count); } else toast('Kaydedildi'); }); };
  },

  async seo(m) {
    const P = [['index', 'Ana sayfa'], ['hakkimizda', 'Biz kimiz'], ['hizmetler', 'Hizmetler'], ['paketler', 'Paketler'], ['iletisim', 'İletişim']];
    m.innerHTML = head('SEO', 'Google aramalarında ve WhatsApp, Instagram gibi uygulamalarda link paylaşıldığında görünen başlık, açıklama ve görsel.') +
      P.map(([k, n]) => { const v = JSON.parse(B.kv['seo:' + k] || '{}'); return `<form class="card form" data-p="${k}"><h2 style="margin:0">${n}</h2>${fieldHtml(['title', 'Sayfa başlığı', 'text', { hint: 'İdeal uzunluk 50–60 karakter. Boş bırakırsanız varsayılan başlık kullanılır.' }], v.title)}${fieldHtml(['description', 'Açıklama', 'textarea', { rows: 2, hint: 'İdeal uzunluk 140–160 karakter.' }], v.description)}${fieldHtml(['image', 'Paylaşım görseli', 'image', { clear: true, hint: 'Önerilen boyut 1200×630 piksel.' }], v.image)}<div><button class="btn" type="submit">Kaydet</button></div></form>`; }).join('');
    $$('form[data-p]', m).forEach(f => {
      wirePickers(f);
      f.onsubmit = e => { e.preventDefault(); const d = { title: f.title.value.trim(), description: f.description.value.trim(), image: f.image.value.trim() }; const has = d.title || d.description || d.image; const k = 'seo:' + f.dataset.p; busy($('[type=submit]', f), async () => { await put('/api/admin/kv', { entries: { [k]: has ? JSON.stringify(d) : null } }); if (has) B.kv[k] = JSON.stringify(d); else delete B.kv[k]; toast('Kaydedildi'); }); };
    });
  },

  async ayarlar(m) {
    const S = B.settings;
    m.innerHTML = head('Site ayarları', 'İletişim bilgileri ve bildirim ayarları. Buradaki bilgiler sitenin tüm sayfalarında güncellenir.') +
      `<form class="card form" id="cf"><h2 style="margin:0">İletişim bilgileri</h2><div class="grid g2">${fieldHtml(['phone', 'Telefon', 'text'], S.phone)}${fieldHtml(['whatsapp', 'WhatsApp numarası', 'text', { hint: 'Ülke koduyla, boşluksuz: 905321234567' }], S.whatsapp)}${fieldHtml(['email', 'E-posta', 'email'], S.email)}</div>${fieldHtml(['address', 'Adres', 'textarea', { rows: 2 }], S.address)}<div><button class="btn" type="submit">Kaydet</button></div></form>
      <form class="card form" id="nf"><h2 style="margin:0">E-posta bildirimleri</h2>
        <p class="muted sm" style="margin:0">Yeni talep ve randevu geldiğinde e-posta almak için ücretsiz bir <b>Resend</b> hesabı kullanılır (resend.com, ayda 3.000 e-postaya kadar ücretsiz). Resend panelinde bir API anahtarı oluşturup buraya yapıştırın. Kendi alan adınızdan göndermek için alan adınızı Resend'de doğrulayın; doğrulamadan önce yalnızca Resend hesabını açtığınız adrese gönderim yapılabilir.</p>
        <div class="grid g2">${fieldHtml(['notify_email', 'Bildirimlerin gideceği adres(ler)', 'text', { hint: 'Birden fazla adresi virgülle ayırın.' }], S.notify_email)}${fieldHtml(['mail_from', 'Gönderen', 'text', { hint: 'Örnek: Blue Creative <bildirim@bluecreativeagency.com>' }], S.mail_from)}</div>
        ${fieldHtml(['resend_key', 'Resend API anahtarı', 'password', { ph: S.resend_key ? 'Kayıtlı ' + S.resend_key + ' (değiştirmek için yenisini yapıştırın)' : 're_…' }], '')}
        <div class="row"><button class="btn" type="submit">Kaydet</button><button class="btn g" type="button" id="tm">Deneme e-postası gönder</button></div></form>
      <form class="card form" id="gf"><h2 style="margin:0">Görünüm</h2>${fieldHtml(['wa_ring', 'WhatsApp butonunun etrafında dönen yazı', 'text', { hint: '● işaretleri mercan renkli nokta olarak görünür.' }], S.wa_ring)}<div><button class="btn" type="submit">Kaydet</button></div></form>
      ${B.me.role === 'admin' ? `<form class="card form" id="df"><h2 style="margin:0">Demo hesabı</h2><p class="muted sm" style="margin:0">Açıkken giriş ekranında bir demo butonu görünür. Demo hesabıyla panelin tamamı gezilebilir ama hiçbir değişiklik kaydedilmez; talepler, randevular ve kullanıcılar yerine örnek veriler gösterilir.</p><label class="chk"><input type="checkbox" name="demo_enabled"${S.demo_enabled !== '0' ? ' checked' : ''}> Demo hesabı açık</label><div><button class="btn" type="submit">Kaydet</button></div></form>` : ''}`;
    $('#gf').onsubmit = e => { e.preventDefault(); const entries = { 'set:wa_ring': e.target.wa_ring.value.trim() }; busy($('[type=submit]', e.target), async () => { await put('/api/admin/kv', { entries }); B.settings.wa_ring = entries['set:wa_ring']; toast('Kaydedildi. Sitede güncellendi.'); }); };
    if ($('#df')) $('#df').onsubmit = e => { e.preventDefault(); const entries = { 'set:demo_enabled': e.target.demo_enabled.checked ? '1' : '0' }; busy($('[type=submit]', e.target), async () => { await put('/api/admin/kv', { entries }); B.settings.demo_enabled = entries['set:demo_enabled']; toast('Kaydedildi'); }); };
    $('#cf').onsubmit = e => { e.preventDefault(); const f = e.target, entries = {}; for (const k of ['phone', 'whatsapp', 'email', 'address']) entries['set:' + k] = f[k].value.trim(); busy($('[type=submit]', f), async () => { await put('/api/admin/kv', { entries }); for (const [k, v] of Object.entries(entries)) B.settings[k.slice(4)] = v; toast('Kaydedildi. Sitede güncellendi.'); }); };
    $('#nf').onsubmit = e => { e.preventDefault(); const f = e.target, entries = { 'set:notify_email': f.notify_email.value.trim(), 'set:mail_from': f.mail_from.value.trim() }; if (f.resend_key.value.trim()) entries['set:resend_key'] = f.resend_key.value.trim(); busy($('[type=submit]', f), async () => { await put('/api/admin/kv', { entries }); B = await api('/api/admin/bootstrap'); toast('Kaydedildi'); route(); }); };
    $('#tm').onclick = e => busy(e.target, async () => { await post('/api/admin/test-mail'); toast('Deneme e-postası gönderildi'); });
  },

  async kullanicilar(m) {
    const { users } = await api('/api/admin/users');
    m.innerHTML = head('Kullanıcılar', 'Panele giriş yapabilen kişiler. Editörler içerik, talep ve randevuları yönetebilir; site ayarları ve kullanıcılar yalnızca yöneticilere açıktır.', '<button class="btn" type="button" id="nu">Kullanıcı ekle</button>') +
      `<div class="card"><div class="list">${users.map(u => `<div class="li" data-id="${u.id}"><div class="tx"><b>${esc(u.name || u.email)}${u.id === B.me.id ? ' (siz)' : ''}</b><span>${esc(u.email)}${u.role === 'demo' ? ' · Demo hesabı (Site ayarları’ndan açılıp kapatılır)' : ''}</span></div><span class="tag">${u.role === 'admin' ? 'Yönetici' : 'Editör'}</span><button class="btn g s" type="button" data-e>Düzenle</button></div>`).join('')}</div></div>`;
    const F = [['name', 'Ad soyad'], ['email', 'E-posta', 'email'], ['role', 'Yetki', 'select', { options: [['editor', 'Editör'], ['admin', 'Yönetici']] }], ['password', 'Şifre', 'password', { hint: 'En az 8 karakter. Kişiye güvenli bir yoldan iletin.' }]];
    $('#nu').onclick = () => editForm('Kullanıcı ekle', F, { role: 'editor' }, async d => { await post('/api/admin/users', d); route(); });
    m.onclick = e => { const b = e.target.closest('[data-e]'); if (!b) return; const u = users.find(x => x.id === Number(b.closest('[data-id]').dataset.id));
      editForm('Kullanıcıyı düzenle', [['name', 'Ad soyad'], ['role', 'Yetki', 'select', { options: [['editor', 'Editör'], ['admin', 'Yönetici']] }], ['password', 'Yeni şifre', 'password', { hint: 'Değiştirmek istemiyorsanız boş bırakın.' }]], u, async d => { if (!d.password) delete d.password; await put('/api/admin/users/' + u.id, d); route(); }, u.id === B.me.id ? null : async () => { await del('/api/admin/users/' + u.id); route(); }); };
  },

  async hesap(m) {
    m.innerHTML = head('Hesabım', esc(B.me.email)) + `<form class="card form" id="pf" style="max-width:520px"><h2 style="margin:0">Şifre değiştir</h2>${fieldHtml(['current', 'Mevcut şifre', 'password'], '')}${fieldHtml(['password', 'Yeni şifre', 'password', { hint: 'En az 8 karakter.' }], '')}<div><button class="btn" type="submit">Şifreyi değiştir</button></div></form>`;
    $('#pf').onsubmit = e => { e.preventDefault(); const f = e.target; busy($('[type=submit]', f), async () => { await post('/api/auth/password', { current: f.current.value, password: f.password.value }); f.reset(); toast('Şifreniz değiştirildi'); }); };
  }
};

function openLead(l, reload) {
  let data = {}; try { data = JSON.parse(l.data || '{}'); } catch {}
  const m = modal(`${LEAD_TYPES[l.type] || 'Talep'} · ${l.name || l.phone || 'İsimsiz'}`, `
    <dl class="kv"><dt>Tarih</dt><dd>${fmtDate(l.created)}</dd><dt>Ad / firma</dt><dd>${esc(l.name || '—')}</dd><dt>Telefon</dt><dd>${esc(l.phone || '—')}</dd>${l.email ? `<dt>E-posta</dt><dd>${esc(l.email)}</dd>` : ''}</dl>
    <div class="row" style="margin:14px 0">${l.phone ? `<a class="btn g s" href="${telLink(l.phone)}">Ara</a><a class="btn g s" href="${waLink(l.phone)}" target="_blank" rel="noopener">WhatsApp'tan yaz</a>` : ''}${l.email ? `<a class="btn g s" href="mailto:${esc(l.email)}">E-posta gönder</a>` : ''}</div>
    <pre class="sum">${esc(l.summary || '')}</pre>
    <form class="form" id="lf" style="margin-top:16px">${fieldHtml(['status', 'Durum', 'select', { options: LEAD_ST }], l.status)}${fieldHtml(['notes', 'Notlar', 'textarea', { rows: 4, hint: 'Görüşme notları, verilen teklif, hatırlatmalar…' }], l.notes)}
    <div class="ft"><button type="button" class="btn r" id="ld">Talebi sil</button><button class="btn" type="submit">Kaydet</button></div></form>`);
  const f = $('#lf', m.el);
  f.onsubmit = e => { e.preventDefault(); busy($('[type=submit]', f), async () => { await put('/api/admin/leads/' + l.id, { status: f.status.value, notes: f.notes.value }); m.close(); toast('Kaydedildi'); reload(); refreshCount(); }); };
  $('#ld', m.el).onclick = () => { if (confirm('Bu talep kalıcı olarak silinsin mi?')) busy($('#ld', m.el), async () => { await del('/api/admin/leads/' + l.id); m.close(); toast('Silindi'); reload(); refreshCount(); }); };
}

start();
}
