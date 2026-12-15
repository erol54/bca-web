{
const BC=window.BC||null;
let WA=((BC&&BC.settings.whatsapp)||'905323991341').replace(/\D/g,''),MAIL=(BC&&BC.settings.email)||'info@kiyireklamcilik.com';
const PHONE=(BC&&BC.settings.phone)||'0532 399 13 41';
const post=async(url,data)=>{const r=await fetch(url,{method:'POST',headers:{'content-type':'application/json','x-bc':'1'},body:JSON.stringify(data)});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Gönderilemedi, lütfen tekrar deneyin.');return j};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const go=el=>el&&el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});

/* mobile menu */
const nav=document.querySelector(".nav"),mb=$("mb");if(nav){const sh=()=>nav.classList.toggle("sh",scrollY>8);addEventListener("scroll",sh,{passive:true});sh()}
if(mb)mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});

const ico={
 sm:'<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r=".6"/>',
 vd:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
 dr:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
 wb:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14l-2 2 2 2M16 14l2 2-2 2"/>',
 lg:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
 pr:'<path d="M6 3h9l3 3v15H6z"/><path d="M9 10h6M9 14h6M9 18h4"/>',
 tb:'<rect x="3" y="4" width="18" height="10" rx="1"/><path d="M8 14v6M16 14v6"/>',
 gy:'<path d="M3 16V9l3-4h9l3 4h3v7z"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/>',
 am:'<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
 pm:'<path d="M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7c-2-4-6-4-6-1s6 1 6 1zm0 0c2-4 6-4 6-1s-6 1-6 1z"/>',
 ad:'<path d="M4 15V9l12-5v16L4 15z"/><path d="M16 9a3 3 0 0 1 0 6"/>',
 mt:'<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="M14 6l4 4"/>'};
const S=[
 ["sm", "Sosyal medya yönetimi", "Platformların algoritmasına uygun içerik, reklam ve topluluk yönetimiyle markanızın sesini oluşturuyoruz."],
 ["vd", "Video ve fotoğraf çekimi", "Mekânınızı, ürünlerinizi ve sahnelerinizi Reels'e ve tanıtım filmlerine dönüştürüyoruz."],
 ["wb", "Web site tasarımı ve SEO", "Size özel web ve mobil siteler hazırlıyor, SEO ile Google'da öne çıkarıyoruz."],
 ["lg", "Kurumsal kimlik ve basılı tasarım", "Logodan menüye, kataloğdan ambalaja markanızın tüm basılı yüzlerini tasarlıyoruz."],
 ["tb", "Dış mekân ve tabela", "Tabela, afiş ve giydirmeyle dış mekânda markanızı görünür kılıyoruz."],
 ["pm", "Promosyon ürünleri", "Logolu giyimden ofis malzemelerine, müşterinizin akılda tutacağı ürünler hazırlıyoruz."]];
const DT=[
 ["Sosyal medyada markanızın sesini biz oluşturuyoruz. Platformların algoritmasına uygun içerik planlıyor, tasarlıyor ve paylaşıyor; ikna edici metinler yazıyor, reklam kampanyalarınızı ve topluluğunuzu yönetiyoruz.", ["Aylık içerik takvimi ve strateji", "Post, carousel ve story tasarımları", "Reels kurgusu ve altyazı", "Yorum ve mesaj takibi", "Hashtag ve paylaşım saati planlaması", "Paylaşım metinleri ve slogan yazarlığı", "Meta ve Google reklam kampanyası yönetimi", "Aylık performans raporu"], ["Instagram", "Facebook", "TikTok", "LinkedIn", "YouTube"], "Aylık", 0, "/img/hz-sosyal.webp"],
 ["Mekânınızı, ürünlerinizi ve sahnelerinizi profesyonelce görüntülüyoruz. Çekimleri Reels'e, tanıtım filmine ve görsel efektli videolara dönüştürerek markanızı rakiplerinizden ayırıyoruz.", ["Çekim öncesi senaryo ve planlama", "Profesyonel ekipmanla video çekimi", "Drone ile havadan çekim", "Ürün ve mekân fotoğrafı", "Kurgu, renk düzenleme ve görsel efekt", "Müzik ve altyazı eklenmesi", "Sosyal medya formatlarında teslim", "Rötuşlu fotoğrafların teslimi"], ["Reels", "Tanıtım filmi", "Drone", "Ürün çekimi"], "Proje bazlı", 0, "/img/hz-video.webp"],
 ["Alan adından kodlamaya kadar size özel web ve mobil siteler hazırlıyoruz. SEO çalışmasıyla sitenizi Google'da öne çıkarıyoruz.", ["Alan adı ve hosting kurulumu", "Size özel tasarım ve kodlama", "Mobil ve tablet uyumluluğu", "Hız ve güvenlik optimizasyonu", "Anahtar kelime analizi ve SEO düzenlemesi", "Google Analytics ve Search Console kurulumu", "Yönetim paneli ve kullanım eğitimi", "Yayın sonrası teknik destek"], ["Kurumsal site", "E-ticaret", "Mobil uyumlu", "SEO"], "Proje bazlı", 1, "/img/hz-web.webp"],
 ["Logodan menüye, kataloğdan ambalaja kadar markanızın tüm basılı yüzlerini tutarlı ve etkileyici tasarlıyoruz.", ["Logo tasarımı ve kullanım kılavuzu", "Kartvizit, antetli kağıt ve zarf", "Sunum dosyası şablonu", "Katalog ve broşür tasarımı", "Restoran ve kafe menüsü", "Ambalaj ve etiket tasarımı", "Baskıya hazır dosya teslimi", "Revizyon hakkı"], ["Logo", "Kartvizit", "Katalog", "Broşür", "Menü", "Ambalaj"], "Proje bazlı", 2, "/img/hz-kimlik.webp"],
 ["Modern, minimalist ya da özgün tabelalarla dış mekân görünürlüğünüzü artırıyoruz. Aracınızı gezen bir reklam panosuna, dükkânınızı davetkâr bir vitrine dönüştürüyoruz.", ["Mekâna özel tabela tasarımı", "Işıklı, ışıksız ve kutu harf tabela", "Afiş ve branda baskısı", "Araç giydirme", "Bina ve cephe giydirme", "Yerinde ölçü ve keşif", "Üretim ve montaj", "Montaj sonrası garanti"], ["Tabela", "Afiş", "Araç giydirme", "Cephe giydirme"], "Proje bazlı", "", "/img/hz-tabela.webp"],
 ["Logolu giyimden ofis malzemelerine kadar, müşterinizin akılda tutacağı promosyon ürünleri hazırlıyoruz.", ["Logolu tişört, şapka ve iş kıyafeti", "Ajanda, defter, kalem ve kupa", "Fuar ve etkinlik hediyeleri", "Logo baskı ve nakış", "Ürün seçimi için danışmanlık", "Baskı öncesi örnek onayı", "Toplu sipariş indirimi", "Zamanında teslim"], ["Giyim", "Ofis", "Hediyelik", "Logo baskı"], "Toplu sipariş", "", "/img/hz-promosyon.webp"]];
if(BC&&BC.services&&BC.services.length){Object.assign(ico,BC.icons||{});S.length=0;DT.length=0;BC.services.forEach(s=>{S.push([s.icon,s.title,s.short||'']);DT.push([s.long||'',s.items||[],s.tags||[],s.duration||'',s.pkg_tab==null||s.pkg_tab===''?'':String(s.pkg_tab),s.image||''])})}
const imx=(u,w,h)=>u&&u.includes('images.unsplash.com')?`${u}&w=${w}&h=${h}&fit=crop`:u;
/* service lists in the menu and footer follow the panel */
if(BC&&BC.services&&BC.services.length){const h=BC.services.map((s,i)=>`<a href="hizmetler.html#d${i}">${esc(s.title)}</a>`).join('');document.querySelectorAll('.ddm').forEach(e=>e.innerHTML='<a class="all" href="hizmetler.html">Tüm hizmetler</a>'+h)}
/* home tiles from services */
const tl=$('tiles');
if(tl&&BC&&BC.services){const L=BC.services.map((s,i)=>({s,i})).filter(x=>x.s.featured).sort((a,b)=>(a.s.tile_sort??99)-(b.s.tile_sort??99));
 if(L.length)tl.innerHTML=L.map(({s,i})=>`<a class="pc" href="hizmetler.html#d${i}">${s.image?`<img src="${esc(imx(s.image,600,800))}" alt="" loading="lazy">`:''}<div class="pcx"><b>${esc(s.tile_title||s.title)}</b><span>${esc(s.tile_text||s.short||'')}</span></div></a>`).join('')}
const svEl=$('sv');
if(svEl){const n=+(svEl.dataset.n||S.length),full=!svEl.dataset.n;
 svEl.innerHTML=S.slice(0,n).map(([k,t,d],i)=>`<article class="pc${full?` cl" tabindex="0" role="button" data-i="${i}" aria-label="${t} detayları`:''}">${DT[i]&&DT[i][5]?`<img src="${esc(imx(DT[i][5],720,900))}" alt="" loading="lazy">`:''}<div class="pcx"><h3>${t}</h3><p>${d}</p>${full?'<span class="go">Detayları gör →</span>':`<a class="go" href="iletisim.html#s${i}">Teklif al →</a>`}</div></article>`).join('');
 svEl.classList.add('pcs');
 if(full){
  const dl=document.createElement('div');dl.className='md';dl.hidden=true;dl.innerHTML='<div class="mdb" data-x></div><div class="mdc" role="dialog" aria-modal="true" aria-labelledby="mdt"><button class="mdx" type="button" data-x aria-label="Kapat">×</button><div class="mpic" id="mpic"></div><div id="mdi"></div></div>';document.body.appendChild(dl);
  let last=null;
  const open=i=>{const [k,t]=S[i],[long,items,tags,dur,pk]=DT[i];last=document.activeElement;
   dl.classList.toggle('pg',!!DT[i][5]);$('mpic').innerHTML=DT[i][5]?`<img src="${esc(imx(DT[i][5],1000,1400))}" alt="">`:'';
   $('mdi').innerHTML=`<div class="mh"><i><svg viewBox="0 0 24 24">${ico[k]}</svg></i><div><h3 id="mdt">${t}</h3><div class="mtg">${tags.map(x=>`<span>${x}</span>`).join('')}${dur?`<span class="du">${dur}</span>`:''}</div></div></div><p class="mlong">${long}</p><h4>Neler dahil?</h4><ul>${items.map(x=>`<li>${x}</li>`).join('')}</ul><div class="ma"><a class="btn" href="iletisim.html#s${i}">Bu hizmet için teklif al</a><a class="btn ghost" href="paketler.html${pk!==''&&pk!==null?'#t'+pk:''}">Paketleri incele</a></div>`;
   dl.hidden=false;document.body.style.overflow='hidden';dl.querySelector('.mdx').focus();history.replaceState(null,'','#d'+i)};
  const close=()=>{dl.hidden=true;document.body.style.overflow='';history.replaceState(null,'',location.pathname);last&&last.focus()};
  svEl.addEventListener('click',e=>{const a=e.target.closest('[data-i]');if(a)open(+a.dataset.i)});
  svEl.addEventListener('keydown',e=>{const a=e.target.closest('[data-i]');if(a&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open(+a.dataset.i)}});
  dl.addEventListener('click',e=>{if(e.target.closest('[data-x]'))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dl.hidden)close()});
  const m=location.hash.match(/^#d(\d+)$/);if(m&&S[+m[1]])open(+m[1]);
  addEventListener('hashchange',()=>{const h=location.hash.match(/^#d(\d+)$/);if(h&&S[+h[1]]&&dl.hidden)open(+h[1])});}}

/* hero slider */
const tr=$('track');
if(tr&&BC&&BC.slides&&BC.slides.length)tr.innerHTML=BC.slides.map(s=>`<figure><img src="${esc(s.img)}" alt="${esc(s.title)}" width="1600" height="900"><figcaption><b>${esc(s.title)}</b>${esc(s.text)}</figcaption></figure>`).join('');
if(tr){const n=tr.children.length;let i=0,t;
 const to=k=>{i=(k+n)%n;tr.scrollTo({left:tr.clientWidth*i,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
 $('prv').addEventListener('click',()=>{to(i-1);stop()});$('nxt').addEventListener('click',()=>{to(i+1);stop()});
 tr.addEventListener('scroll',()=>{i=Math.round(tr.scrollLeft/tr.clientWidth)},{passive:true});
 tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight')to(i+1);if(e.key==='ArrowLeft')to(i-1)});tr.tabIndex=0;
 const stop=()=>clearInterval(t);
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){t=setInterval(()=>to(i+1),5000);tr.addEventListener('pointerenter',stop)}}

/* free brand analysis */
const qq=$('qq');
if(qq)qq.addEventListener('submit',async e=>{e.preventDefault();const m=$('qmsg'),b=$('qsend');const acc=$('qacc').value.trim(),a=$('qad').value.trim(),p=$('qtel').value.trim();
  if(!acc){m.textContent='İnceleyebilmemiz için Instagram hesabınızı ya da web sitenizi yazın.';$('qacc').focus();return}
  if(!p){m.textContent='Sonucu iletebilmemiz için telefon numaranızı yazın.';$('qtel').focus();return}
  b.disabled=true;m.textContent='Gönderiliyor…';
  try{await post('/api/lead',{type:'analiz',name:a,phone:p,website:qq.website.value,summary:`İncelenecek hesap / site: ${acc}`,data:{account:acc}});qq.reset();m.textContent='Teşekkürler! Hesabınızı inceleyip size döneceğiz.'}
  catch(err){m.textContent=err.message}finally{b.disabled=false}});

/* packages */
const P=[
 ['Sosyal medya','Sosyal medya yönetimi',[
  ['Başlangıç','Sosyal medyaya yeni başlayan işletmeler için',['2 platform yönetimi','Ayda 8 post tasarımı','Ayda 4 story','Aylık içerik takvimi','Aylık raporlama'],['Aylık','En az 3 ay']],
  ['Standart','Düzenli görünmek isteyen işletmeler için',['3 platform yönetimi','Ayda 12 post tasarımı','Ayda 8 story','Ayda 2 Reels','Yorum ve mesaj takibi','Aylık raporlama'],['Aylık','En az 3 ay']],
  ['Profesyonel','Büyümek isteyen markalar için',['3 platform yönetimi','Ayda 16 post tasarımı','Ayda 12 story','Ayda 4 Reels, çekim dahil','Ayda 1 ürün veya mekân çekimi','Meta reklam yönetimi','Aylık raporlama'],['Aylık','En az 3 ay']],
  ['Premium','Sektöründe öne çıkmak isteyen markalar için',['Tüm platformların yönetimi','Ayda 20 post tasarımı','Ayda 20 story','Ayda 8 Reels, çekim dahil','Aylık çekim günü ve drone çekimi','Meta ve Google reklam yönetimi','Aylık strateji toplantısı ve raporlama'],['Aylık','En az 6 ay']]]],
 ['Web tasarım','Web site tasarımı ve SEO',[
  ['Tanıtım','Kişisel ve tanıtım siteleri için',['Tek sayfalık web sitesi','Mobil uyumlu tasarım','WhatsApp ve e-posta bağlantısı','1 yıl hosting ve alan adı'],['5–7 iş günü','2 revize','Tek seferlik']],
  ['Kurumsal','Küçük ve orta ölçekli işletmeler için',['5 sayfaya kadar web sitesi','\'Siz\'e özel tasarım','Temel SEO kurulumu','Kurumsal e-posta','1 yıl hosting ve alan adı'],['10–15 iş günü','3 revize','Tek seferlik']],
  ['Kurumsal Pro','Büyüyen markalar için',['8 sayfaya kadar özel tasarım','Metin yazarlığı dahil','Google hız ve SEO optimizasyonu','Google Analytics kurulumu','1 yıl hosting ve alan adı','Site yönetimi eğitimi'],['15–20 iş günü','3 revize','Kurulum ve teknik destek']],
  ['E-ticaret','Online satış yapacak firmalar için',['Özel tasarım e-ticaret sitesi','Ödeme ve kargo altyapısı','Ürün yükleme desteği','SEO ve hız optimizasyonu','1 yıl hosting ve alan adı','Aylık raporlama'],['1 ay','5 revize','Yıllık destek']]]],
 ['Kurumsal kimlik','Kurumsal kimlik ve basılı tasarım',[
  ['Logo','Yeni kurulan markalar için',['3 farklı logo taslağı','Renk ve yazı tipi seçimi','Tüm formatlarda logo dosyaları'],['5–7 iş günü','3 revize','Tek seferlik']],
  ['Kimlik','Kurumsal görünmek isteyen firmalar için',['Logo tasarımı','Kartvizit','Antetli kağıt ve zarf','E-posta imzası','Sosyal medya profil görselleri'],['10 iş günü','3 revize','Tek seferlik']],
  ['Tam kimlik','Markasını baştan kuran firmalar için',['Logo ve kurumsal kimlik kılavuzu','Kartvizit, antetli kağıt, zarf','Sunum dosyası ve katalog tasarımı','Tabela ve araç giydirme tasarımı','Promosyon ürünleri tasarımı'],['15–20 iş günü','5 revize','Tek seferlik']]]],
 ['Reklam yönetimi','Sosyal medya yönetimi',[
  ['Standart','Reklama yeni başlayan işletmeler için',['Meta reklam kurulumu','Hedef kitle ve rakip analizi','Reklam görselleri tasarımı','Aylık optimizasyon ve rapor'],['Aylık','En az 3 ay']],
  ['Pro','Satış ve müşteri odaklı markalar için',['Meta ve Google Ads yönetimi','Meta Pixel ve GA4 kurulumu','Yeniden pazarlama kampanyaları','Haftalık takip','Aylık detaylı performans raporu'],['Aylık','En az 3 ay']]]]];
if(BC&&BC.groups&&BC.groups.length){P.length=0;BC.groups.forEach(g=>P.push([g.name,g.service,g.packages.map(p=>[p.name,p.audience||'',p.items||[],p.tags||[],p.price||'',!!p.featured])]))}
const tabs=$('tabs'),pk=$('pk');
if(pk){let tab=+(location.hash.match(/^#t(\d)$/)||[])[1]||0;if(!P[tab])tab=0;
 const drawP=()=>{tabs.innerHTML=P.map((g,i)=>`<button type="button" role="tab" aria-selected="${i===tab}" data-i="${i}">${g[0]}</button>`).join('');
  const L=P[tab][2],n=L.length,cls=n===4?[0,2,3,4]:n===3?[1,3,4]:[2,4];
  const anyF=L.some(x=>x[5]),gn=P[tab][0].toLocaleLowerCase('tr');
  pk.innerHTML=L.map(([t,f,li,tg,pr,ft],i)=>{const dark=anyF?ft:i===n-1;return `<article class="t${cls[i]} pk2${dark?' dark':''}"><p class="pkk">${dark?(anyF?'Öne çıkan paket':'En kapsamlı paket'):esc(P[tab][0])+' paketi'}</p><h3>${t}</h3><p class="for">${f}</p>
   <div class="pr">${pr?`<b>${esc(pr)}</b><span>başlangıç fiyatı</span>`:`<b class="ask">Size özel fiyat</b><span>ihtiyacınıza göre teklif</span>`}</div>
   <p class="pkl">Paket kapsamı</p><ul>${li.map(x=>`<li>${x}</li>`).join('')}</ul>${tg.length?`<div class="tg">${tg.map(x=>`<span>${x}</span>`).join('')}</div>`:''}<a class="btn" href="iletisim.html#p-${tab}-${i}">Teklif al <span aria-hidden="true">↗</span></a></article>`}).join('')};
 tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tab=+b.dataset.i;drawP()});drawP()
 const pd=document.createElement('div');pd.className='md';pd.hidden=true;pd.innerHTML='<div class="mdb" data-x></div><div class="mdc" role="dialog" aria-modal="true" aria-labelledby="pft"><button class="mdx" type="button" data-x aria-label="Kapat">×</button><div id="pfi"></div></div>';document.body.appendChild(pd);
 let lastP=null;const closeP=()=>{pd.hidden=true;document.body.style.overflow='';lastP&&lastP.focus()};
 const ps=store.get('bc-contact',{});
 pk.addEventListener('click',e=>{const a=e.target.closest('a.btn');if(!a)return;e.preventDefault();lastP=a;
  const i=[...pk.children].indexOf(a.closest('article')),g=P[tab],p=g[2][i];
  $('pfi').innerHTML=`<p class="pfk">${esc(g[0])}</p><h3 id="pft">${esc(p[0])} paket</h3><p class="pfs">Bilgilerinizi bırakın; bu paket için size özel teklifimizi hazırlayıp dönelim.</p>
   <form id="pf" class="pf" novalidate><div class="f2"><label>Adınız ve firmanız<input type="text" name="ad" autocomplete="name" required></label><label>Telefon numaranız<input type="tel" name="tel" autocomplete="tel" required></label></div>
   <label>E-posta adresiniz<input type="email" name="mail" autocomplete="email" required></label>
   <label>Sosyal medya hesaplarınız<input type="text" name="soc" placeholder="örn. instagram.com/firmaniz, facebook.com/firmaniz"></label>
   <label><span>Eklemek istedikleriniz <small>(isteğe bağlı)</small></span><textarea name="not" rows="3"></textarea></label>
   <input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
   <button class="btn wide" type="submit">Teklif iste</button><p class="msg" id="pfm" aria-live="polite"></p></form>`;
  const f=$('pf');['ad','tel','mail','soc'].forEach(k=>{if(ps[k])f[k].value=ps[k]});
  f.addEventListener('submit',async ev=>{ev.preventDefault();const m=$('pfm'),b=f.querySelector('button[type=submit]');const v=k=>f[k].value.trim();
   if(!v('ad')){m.textContent='Lütfen adınızı ve firmanızı yazın.';f.ad.focus();return}
   if(!v('tel')){m.textContent='Size ulaşabilmemiz için telefon numaranızı yazın.';f.tel.focus();return}
   if(!/^\S+@\S+\.\S+$/.test(v('mail'))){m.textContent='Lütfen geçerli bir e-posta adresi yazın.';f.mail.focus();return}
   ['ad','tel','mail','soc'].forEach(k=>ps[k]=v(k));store.set('bc-contact',ps);
   b.disabled=true;m.textContent='Gönderiliyor…';
   const sum=[`Hazır paket: ${g[0]} · ${p[0]}`,'',...p[2].map(x=>'- '+x),'',v('soc')?`Sosyal medya: ${v('soc')}`:'',v('not')].filter((x,j,a)=>x||a[j-1]).join('\n').trim();
   try{await post('/api/lead',{type:'paket',name:v('ad'),phone:v('tel'),email:v('mail'),website:f.website.value,summary:sum,data:{package:`${g[0]} · ${p[0]}`,social:v('soc'),note:v('not')}});
    $('pfi').innerHTML=`<div class="pfok"><h3 id="pft">Teşekkürler!</h3><p>${esc(p[0])} paket talebiniz bize ulaştı. En kısa sürede size dönüyoruz.</p><button class="btn" type="button" data-x>Tamam</button></div>`}
   catch(err){m.textContent=err.message;b.disabled=false}});
  pd.hidden=false;document.body.style.overflow='hidden';f.ad.focus()});
 pd.addEventListener('click',e=>{if(e.target.closest('[data-x]'))closeP()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pd.hidden)closeP()})}

/* FAQ */
const F=[
 ['Ücretsiz ön görüşme yapıyor musunuz?','Evet. İlk görüşmede markanızı, hedeflerinizi ve bütçenizi konuşuyoruz; ofisimizde, işyerinizde ya da online olabilir.'],
 ['Kendi paketimi oluşturabilir miyim?','Evet. Paketler sayfasının altındaki paket oluşturucuda ihtiyacınız olan her şeyi adet adet seçebilir, oluşan paketi tek tıkla bize gönderebilirsiniz.'],
 ['Sosyal medya yönetimi neleri kapsıyor?','İçerik planı, post ve video tasarımı, paylaşımlar ve hedef kitlenize uygun strateji. Sosyal medya yönetimi sadece paylaşım yapmak değildir; doğru kitleye doğru içeriği ulaştırmaktır.'],
 ['Web sitesi süreci nasıl ilerliyor?','SWOT analizi, planlama, alan adı, tasarım, kodlama ve metin yazarlığı adımlarıyla ilerliyoruz. Tasarımı beğenmeden kodlamaya geçmiyoruz.'],
 ['Tek seferlik iş de yapıyor musunuz?','Evet. Logo, katalog, menü, tanıtım videosu, ambalaj veya web sitesi gibi tek seferlik projeler de alıyoruz.']];
if(BC&&BC.faq&&BC.faq.length){F.length=0;BC.faq.forEach(f=>F.push([esc(f.q),esc(f.a)]))}
if($('fq'))$('fq').innerHTML=F.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');

/* send helpers */
const wire=(text,wa,msg)=>{
 wa.href=`https://wa.me/${WA}?text=${encodeURIComponent(text())}`;
 if(wa.dataset.w)return;wa.dataset.w=1;
 wa.addEventListener('click',()=>{msg.textContent=`WhatsApp yeni pencerede açılıyor. Açılmazsa ${PHONE} numarasına yazabilirsiniz.`})};
const grp=(el,name,arr,type)=>el.innerHTML=arr.map(v=>`<label><input type="${type}" name="${name}" value="${esc(v)}"><span>${esc(v)}</span></label>`).join('');

/* contact form */
const qf=$('qf');
if(qf){let pkg='';
 $('svc').innerHTML+=S.map(s=>`<option>${esc(s[1])}</option>`).join('');
 if(BC&&BC.settings.appt_enabled==='1')$('rlink').hidden=false;
 const pick=()=>{const h=location.hash;let m;
  if(m=h.match(/^#s(\d+)$/)){const s=S[+m[1]];if(s)$('svc').value=s[1]}
  if(m=h.match(/^#p-(\d)-(\d)$/)){const g=P[+m[1]],p=g&&g[2][+m[2]];if(p){pkg=`${g[0]} · ${p[0]}`;$('svc').value=g[1];$('pkt').innerHTML=`Seçtiğiniz paket: <b>${esc(pkg)}</b> <button type="button" id="pktx" aria-label="Paketi kaldır">×</button>`;$('pkt').hidden=false;$('pktx').onclick=()=>{pkg='';$('pkt').hidden=true}}}};
 const d=store.get('bc-draft',{});$('ad').value=d.ad||'';$('tel').value=d.tel||'';$('mail').value=d.mail||'';$('not').value=d.nt||'';
 qf.addEventListener('input',()=>store.set('bc-draft',{ad:$('ad').value,tel:$('tel').value,mail:$('mail').value,nt:$('not').value}));
 qf.addEventListener('submit',async e=>{e.preventDefault();const msg=$('msg'),b=$('send');
  const name=$('ad').value.trim(),tel=$('tel').value.trim(),mail=$('mail').value.trim(),svc=$('svc').value,nt=$('not').value.trim();
  if(!tel){msg.textContent='Size ulaşabilmemiz için telefon numaranızı yazın.';$('tel').focus();return}
  const L=[];if(pkg)L.push(`Paket: ${pkg}`);if(svc)L.push(`Hizmet: ${svc}`);if(nt)L.push(nt);
  b.disabled=true;msg.textContent='Gönderiliyor…';
  try{await post('/api/lead',{type:'teklif',name,phone:tel,email:mail,summary:L.join('\n')||'İletişim formu',data:{service:svc,package:pkg,note:nt},website:qf.website.value});
   qf.reset();store.set('bc-draft',{});pkg='';$('pkt').hidden=true;msg.textContent='Teşekkürler! Mesajınız bize ulaştı, en kısa sürede dönüş yapacağız.'}
  catch(err){msg.textContent=err.message}finally{b.disabled=false}});
 pick();window.addEventListener('hashchange',pick)}

/* package builder */
const bb=$('bb');
if(bb){
 const G=[
  {id:'sm',t:'Sosyal medya',ic:'sm',p:'Hangi platformlarda, haftada ne kadar içerik istiyorsunuz?',
   chips:[['plat','Platformlar',['Instagram','Facebook','TikTok','LinkedIn','YouTube']]],
   n:[['post','Post','Haftada',14,1],['story','Story','Haftada',21,1],['reels','Reels','Haftada, kurgu dahil',7,1]],
   x:['Yorum ve mesaj takibi','Aylık raporlama']},
  {id:'ck',t:'Fotoğraf ve video',ic:'dr',p:'Profesyonel çekimler.',
   n:[['cekim','Çekim günü','Ayda',8,1],['drone','Drone çekimi','Adet',10,1],['film','Tanıtım filmi','Adet',5,1]]},
  {id:'rk',t:'Reklam',ic:'ad',p:'Reklamlarınızı hangi kanallarda yönetelim?',
   chips:[['kanal','Kanallar',['Meta (Instagram ve Facebook)','Google Ads','TikTok Ads']]]},
  {id:'wb',t:'Web sitesi',ic:'wb',p:'Nasıl bir siteye ihtiyacınız var?',
   radios:[['web','Site türü',['Tek sayfa','Kurumsal','E-ticaret']]],
   x:['SEO çalışması','Kurumsal e-posta']},
  {id:'ks',t:'Tasarım ve baskı',ic:'lg',p:'Hangi işlere ihtiyacınız var?',
   x:['Logo','Kartvizit','Katalog veya broşür','Menü','Ambalaj','Tabela','Araç giydirme','Promosyon ürünleri']}];
 const IC={id:'ic',t:'İçerik detayları',
   chips:[['tur','Paylaşılacak içerikler',['Ürün ve hizmet tanıtımı','Kampanya ve indirimler','Bilgilendirici içerikler','Kamera arkası','Özel günler']]],
   radios:[['ton','İçeriklerin tonu',['Kurumsal','Samimi','Eğlenceli','Siz önerin']],['gorsel','Görseller',['Biz çekelim','Kendi görsellerimiz var','İkisi birlikte']]],
   txt:[['hedef','Hedef kitleniz','Örn. 25–45 yaş, İzmit ve çevresi']]};
 let SURE=['1 ay','3 ay','6 ay','12 ay'];
 if(BC&&BC.builder){try{const b=BC.builder;(b.groups||[]).forEach(x=>{const g=G.find(y=>y.id===x.id);if(g){for(const k of ['chips','radios','n','x','txt'])delete g[k];Object.assign(g,x)}});if(b.ic){for(const k of ['chips','radios','txt'])delete IC[k];Object.assign(IC,b.ic)}if(Array.isArray(b.sure)&&b.sure.length)SURE=b.sure}catch(e){}}
 const MONTHLY=['sm','ck','rk'];
 const blank=()=>({on:[],n:{},c:{},r:{},t:{},x:[],sure:'',ad:'',tel:'',mail:'',soc:'',nt:''});
 let st=Object.assign(blank(),store.get('bc-build3',{}));
 const chip=(name,v,on,type='checkbox')=>`<label><input type="${type}" name="${name}" value="${esc(v)}"${on?' checked':''}><span>${esc(v)}</span></label>`;
 const body=g=>`${(g.chips||[]).map(([k,l,a])=>`<div class="lab">${l}</div><div class="ops">${a.map(v=>chip('c:'+k,v,(st.c[k]||[]).includes(v))).join('')}</div>`).join('')}
  ${(g.radios||[]).map(([k,l,a])=>`<div class="lab">${l}</div><div class="ops">${a.map(v=>chip('r:'+k,v,st.r[k]===v,'radio')).join('')}</div>`).join('')}
  ${(g.txt||[]).map(([k,l,ph])=>`<label class="lab" for="t-${k}" style="display:block">${l}</label><input class="tx" type="text" id="t-${k}" data-t="${k}" placeholder="${esc(ph)}" value="${esc(st.t[k]||'')}">`).join('')}
  ${g.n?g.n.map(([k,l,u,mx,s])=>`<div class="stp"><div>${l}<small>${u}</small></div><div class="ctr"><button type="button" data-k="${k}" data-d="-${s}" aria-label="${l} azalt">−</button><output id="o-${k}">${st.n[k]||0}</output><button type="button" data-k="${k}" data-d="${s}" aria-label="${l} artır">+</button></div></div>`).join(''):''}
  ${g.x?`<div class="ops" style="margin-top:12px">${g.x.map(v=>chip('x',v,st.x.includes(v))).join('')}</div>`:''}`;
 const act=()=>G.filter(g=>st.on.includes(g.id));
 const drawB=()=>{
  $('bpick').innerHTML=`<p class="lab">Hangi hizmetlere ihtiyacınız var?</p><div class="bp">${G.map(g=>`<button type="button" data-g="${g.id}" aria-pressed="${st.on.includes(g.id)}"><i><svg viewBox="0 0 24 24">${ico[g.ic]}</svg></i>${g.t}</button>`).join('')}</div>`;
  const A=act();
  bb.innerHTML=A.length?A.map(g=>`<section class="grp" id="g-${g.id}"><h3><i><svg viewBox="0 0 24 24">${ico[g.ic]}</svg></i>${g.t}</h3><p>${g.p}</p>${body(g)}</section>${g.id==='sm'?`<details class="grp opt"${Object.keys(st.t).length||st.c.tur||st.r.ton||st.r.gorsel?' open':''}><summary>İçerik detayları <small>(isteğe bağlı)</small></summary>${body(IC)}</details>`:''}`).join('')
   +(A.some(g=>MONTHLY.includes(g.id))?`<section class="grp"><h3>Ne kadar süre çalışalım?</h3><div class="ops">${SURE.map(v=>chip('sure',v,st.sure===v,'radio')).join('')}</div></section>`:'')
   :'<p class="bempty">Yukarıdan bir ya da birkaç hizmet seçin; seçenekleri burada göreceksiniz.</p>';
  $('bad').value=st.ad;$('btel').value=st.tel;$('bmail').value=st.mail||'';$('bsoc').value=st.soc||'';$('bnt').value=st.nt;cart()};
 const SH={tur:'İçerik türleri',ton:'İçerik tonu',gorsel:'Görseller',hedef:'Hedef kitle',plat:'Platformlar',kanal:'Kanallar',web:'Site türü'};
 const lines=()=>{const L=[];
  act().flatMap(g=>g.id==='sm'?[g,IC]:[g]).forEach(g=>{const it=[];
   (g.chips||[]).forEach(([k,l])=>{const a=st.c[k]||[];if(a.length)it.push([SH[k]||l,a.join(', ')])});
   (g.radios||[]).forEach(([k,l])=>{const v=st.r[k];if(v)it.push([SH[k]||l,v])});
   (g.txt||[]).forEach(([k,l])=>{const v=(st.t[k]||'').trim();if(v)it.push([SH[k]||l,v])});
   (g.n||[]).forEach(([k,l,u])=>{const v=st.n[k]||0;if(v)it.push([l,u==='Adet'?`${v} adet`:u.startsWith('Haftada')?`${v} / hafta`:`${v} / ay`])});
   (g.x||[]).forEach(v=>{if(st.x.includes(v))it.push([v,'✓'])});
   if(it.length)L.push([g.t,it])});
  return L};
 const text=()=>{const L=['Merhaba Blue Creative, kendi paketimi oluşturdum:'];
  lines().forEach(([t,it])=>{L.push('',`${t}:`);it.forEach(([a,b])=>L.push(b==='✓'?`- ${a}`:`- ${a}: ${b}`))});
  if(st.sure)L.push('',`Çalışma süresi: ${st.sure}`);if(st.nt)L.push('',st.nt);
  if(st.ad)L.push('',`Ad / firma: ${st.ad}`);if(st.tel)L.push(`Telefon: ${st.tel}`);if(st.mail)L.push(`E-posta: ${st.mail}`);if(st.soc)L.push(`Sosyal medya: ${st.soc}`);return L.join('\n')};
 const cart=()=>{const L=lines(),n=L.reduce((a,[,it])=>a+it.length,0);
  $('cnt').textContent=n?`${n} kalem seçildi`:'Henüz seçim yapmadınız';
  $('cl').innerHTML=n?L.map(([t,it])=>`<li class="cg">${esc(t)}</li>`+it.map(([a,b])=>`<li><span>${esc(a)}</span><b>${esc(b)}</b></li>`).join('')).join(''):'<li class="empty">Seçtikleriniz burada listelenecek.</li>';
  $('mt').innerHTML=st.sure?`<span>${esc(st.sure)}</span>`:'';
  const any=n||st.on.length;if(any)undo=null;$('clr').hidden=!any;$('bbar').hidden=!any&&!undo;$('bbar').classList.toggle('u',!any&&!!undo);
  $('bbar').innerHTML=any?`<span>${n?`${n} kalem seçili`:`${st.on.length} hizmet seçili`}</span><button type="button" id="clr2">Tüm seçimleri temizle</button>`:undo?'<span>Tüm seçimler temizlendi.</span><button type="button" id="bun">Geri al</button>':'';
  wire(text,$('bwa'),$('bmsg'));store.set('bc-build3',st)};
 $('bpick').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;const id=b.dataset.g;
  st.on=st.on.includes(id)?st.on.filter(x=>x!==id):[...st.on,id];drawB();if(st.on.includes(id)){const s=$('g-'+id);s&&s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'nearest'})}});
 $('bsend').addEventListener('click',async()=>{const msg=$('bmsg'),b=$('bsend');
  if(!lines().length){msg.textContent='Önce paketinize en az bir hizmet ekleyin.';return}
  if(!st.ad.trim()){msg.textContent='Lütfen adınızı ve firmanızı yazın.';$('bad').focus();return}
  if(!st.tel.trim()){msg.textContent='Size ulaşabilmemiz için telefon numaranızı yazın.';$('btel').focus();return}
  if(st.mail.trim()&&!/^\S+@\S+\.\S+$/.test(st.mail.trim())){msg.textContent='E-posta adresinizi kontrol edin.';$('bmail').focus();return}
  b.disabled=true;msg.textContent='Gönderiliyor…';
  try{await post('/api/lead',{type:'paket',name:st.ad.trim(),phone:st.tel.trim(),email:st.mail.trim(),summary:text(),data:{lines:lines(),sure:st.sure,note:st.nt,social:st.soc.trim()}});msg.textContent='Teşekkürler! Paketiniz bize ulaştı, size özel teklifimizi hazırlayıp döneceğiz.'}
  catch(err){msg.textContent=err.message}finally{b.disabled=false}});
 bb.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,d=+b.dataset.d;
  const g=[...G,IC].flatMap(g=>g.n||[]).find(x=>x[0]===k);const v=Math.max(0,Math.min(g[3],(st.n[k]||0)+d));st.n[k]=v;$('o-'+k).textContent=v;cart()});
 bb.addEventListener('change',e=>{const i=e.target;if(!i.name)return;
  if(i.name.startsWith('c:')){const k=i.name.slice(2);st.c[k]=[...bb.querySelectorAll(`input[name="${i.name}"]:checked`)].map(x=>x.value)}
  else if(i.name.startsWith('r:'))st.r[i.name.slice(2)]=i.value;
  else if(i.name==='x')st.x=[...bb.querySelectorAll('input[name=x]:checked')].map(x=>x.value);
  else if(i.name==='sure')st.sure=i.value;cart()});
 bb.addEventListener('input',e=>{const i=e.target;if(i.dataset.t){st.t[i.dataset.t]=i.value;cart()}});
 ['bad','btel','bmail','bsoc','bnt'].forEach((id,j)=>$(id).addEventListener('input',e=>{st[['ad','tel','mail','soc','nt'][j]]=e.target.value;cart()}));
 let undo=null;
 const clearAll=()=>{undo=JSON.parse(JSON.stringify(st));st=Object.assign(blank(),{ad:st.ad,tel:st.tel,mail:st.mail,soc:st.soc,nt:st.nt});drawB();$('bpick').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'})};
 $('clr').addEventListener('click',clearAll);
 $('bbar').addEventListener('click',e=>{if(e.target.id==='clr2')clearAll();else if(e.target.id==='bun'&&undo){st=undo;undo=null;drawB()}});
 const pm=location.hash.match(/^#olustur-(\w+)$/);if(pm&&G.some(g=>g.id===pm[1])&&!st.on.includes(pm[1]))st.on.push(pm[1]);
 drawB()}

/* references */
const lg=$('logos');
if(lg&&BC&&BC.refs&&BC.refs.length)lg.innerHTML=BC.refs.map(r=>`<div><img src="${esc(r.img)}" alt="${esc(r.name)}" loading="lazy"></div>`).join('');

/* social links in footer */
const SOC={instagram_url:['Instagram','<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>'],facebook_url:['Facebook','<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>'],linkedin_url:['LinkedIn','<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>'],tiktok_url:['TikTok','<path d="M14 3v11a3.5 3.5 0 1 1-3-3.46M14 3c.5 2.5 2.5 4.5 5 4.5"/>'],youtube_url:['YouTube','<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5v5l4.5-2.5z"/>']};
const so=$('soc');
if(so&&BC){so.innerHTML=Object.entries(SOC).filter(([k])=>BC.settings[k]).map(([k,[n,p]])=>`<a href="${esc(BC.settings[k])}" target="_blank" rel="noopener" aria-label="${n}"><svg viewBox="0 0 24 24">${p}</svg></a>`).join('')}

/* instagram */
const ig=$('ig');
if(ig&&BC&&BC.instagram&&BC.instagram.length){ig.hidden=false;
 $('igg').innerHTML=BC.instagram.slice(0,8).map(p=>`<a href="${esc(p.url)}" target="_blank" rel="noopener"><img src="${esc(p.img)}" alt="${esc(p.caption||'Instagram gönderisi')}" loading="lazy">${p.video?'<i aria-hidden="true">▶</i>':''}</a>`).join('');
 if(BC.settings.instagram_url)$('igl').href=BC.settings.instagram_url;else $('igl').remove()}

/* youtube */
const yt=$('yt');
if(yt&&BC&&BC.youtube&&BC.youtube.length){yt.hidden=false;
 $('ytg').innerHTML=BC.youtube.map(v=>`<a href="https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}" target="_blank" rel="noopener"><span class="th"><img src="https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/hqdefault.jpg" alt="" loading="lazy"><i aria-hidden="true">▶</i></span><b>${esc(v.title)}</b></a>`).join('');
 if(BC.settings.youtube_url)$('ytl').href=BC.settings.youtube_url;else $('ytl').remove()}

/* appointments */
const rv=$('randevu');
if(rv&&BC&&BC.settings.appt_enabled==='1'){
 const rb=$('rbox');const TR_D=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'],TR_M=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
 let day='',time='';
 const fmt=d=>{const x=new Date(d+'T12:00:00');return [TR_D[x.getDay()],x.getDate(),TR_M[x.getMonth()]]};
 fetch('/api/days').then(r=>r.json()).then(({days})=>{if(!days||!days.length)return;rv.hidden=false;
  rb.innerHTML=`<div class="rd"><b class="rl">Gün seçin</b><div class="days" id="rdays">${days.map(d=>{const [a,b,c]=fmt(d);return `<button type="button" data-d="${d}"><small>${a}</small><b>${b}</b><small>${c}</small></button>`}).join('')}</div>
  <b class="rl">Saat seçin</b><div class="times" id="rtimes"><p class="rh">Önce bir gün seçin.</p></div></div>
  <form class="rf" id="rform" novalidate><b class="rl">Bilgileriniz</b><p class="rsel" id="rsel">Henüz gün ve saat seçmediniz.</p>
  <input type="text" id="rname" placeholder="Adınız ve firmanız" autocomplete="name"><input type="tel" id="rtel" placeholder="Telefon numaranız" autocomplete="tel"><input type="email" id="rmail" placeholder="E-posta (isteğe bağlı)" autocomplete="email"><textarea id="rnote" placeholder="Görüşmek istediğiniz konu (isteğe bağlı)"></textarea>
  <button type="submit" class="btn" id="rsend">Randevuyu oluştur</button><p class="msg" id="rmsg" aria-live="polite"></p></form>`;
  const sel=()=>{$('rsel').textContent=day&&time?(()=>{const [a,b,c]=fmt(day);return `${b} ${c} ${a}, saat ${time}`})():(day?'Şimdi bir saat seçin.':'Henüz gün ve saat seçmediniz.')};
  $('rdays').addEventListener('click',async e=>{const b=e.target.closest('[data-d]');if(!b)return;day=b.dataset.d;time='';
   [...$('rdays').children].forEach(x=>x.setAttribute('aria-pressed',x===b));sel();$('rtimes').innerHTML='<p class="rh">Yükleniyor…</p>';
   const {slots}=await fetch('/api/slots?day='+day).then(r=>r.json());
   $('rtimes').innerHTML=slots.length?slots.map(t=>`<button type="button" data-t="${t}">${t}</button>`).join(''):'<p class="rh">Bu gün için boş saat kalmadı.</p>'});
  $('rtimes').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;time=b.dataset.t;[...$('rtimes').children].forEach(x=>x.setAttribute('aria-pressed',x===b));sel()});
  $('rform').addEventListener('submit',async e=>{e.preventDefault();const m=$('rmsg'),b=$('rsend');
   if(!day||!time){m.textContent='Lütfen gün ve saat seçin.';return}
   if(!$('rname').value.trim()||!$('rtel').value.trim()){m.textContent='Lütfen adınızı ve telefonunuzu yazın.';return}
   b.disabled=true;m.textContent='Gönderiliyor…';
   try{await post('/api/appointment',{day,time,name:$('rname').value.trim(),phone:$('rtel').value.trim(),email:$('rmail').value.trim(),note:$('rnote').value.trim()});
    const [a,d,c]=fmt(day);rb.innerHTML=`<div class="rok"><b>Randevunuz alındı.</b><p>${d} ${c} ${a}, saat ${time} için görüşme talebiniz bize ulaştı. Onay için sizi arayacağız.</p></div>`}
   catch(err){m.textContent=err.message;b.disabled=false}})}).catch(()=>{})}

/* reveal on scroll */
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 document.documentElement.classList.add('rv-on');
 const SEL='main section h2,main section .lede,main .sh2,.sv article,.hs a,.pk article,.how div,.st div,.logos div,.igg a,.ytg a,.smf,.duo>div,.ab .q,.ab .wrap>div,.cta-strip,.qk>.wrap,.box,.fq details,.tabs,.grp,.cart,.ft2 .fcols>div';
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
 const mark=root=>{const seen=new Map();root.querySelectorAll(SEL).forEach(el=>{if(el.dataset.rv!==undefined||el.closest('.h2o,.ph-head,.md'))return;
  const p=el.parentElement,i=(seen.get(p)||0);seen.set(p,i+1);el.dataset.rv='';el.style.setProperty('--d',Math.min(i,6)*.07+'s');io.observe(el)})};
 mark(document);
 new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1&&!n.closest('.md')){if(n.matches&&n.matches(SEL)){n.dataset.rv='';n.classList.add('in')}mark(n)}}))).observe(document.querySelector('main'),{childList:true,subtree:true});
}
}


/* phone: start the social media showcase centred on the phone mock-up, and hint that it scrolls */
(()=>{const f=document.querySelector('.smf');if(!f)return;
 const h=document.createElement('p');h.className='smhint';h.innerHTML='Kaydırarak inceleyin <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';f.after(h);
 const c=()=>{if(f.scrollWidth>f.clientWidth){f.style.scrollBehavior='auto';f.scrollLeft=(f.scrollWidth-f.clientWidth)/2;f.style.scrollBehavior=''}};
 const im=f.querySelector('img');if(im&&!im.complete)im.addEventListener('load',c,{once:true});c();
 f.addEventListener('scroll',()=>h.style.opacity='.4',{once:true,passive:true})})();

/* Hizmetler dropdown: open on click */
(()=>{const dd=document.querySelector('.dd');if(!dd)return;const t=dd.querySelector('.ddt');
 const set=o=>{dd.classList.toggle('open',o);t.setAttribute('aria-expanded',o)};
 t.addEventListener('click',e=>{if(matchMedia('(max-width:1080px)').matches)return;e.preventDefault();set(!dd.classList.contains('open'))});
 document.addEventListener('click',e=>{if(!dd.contains(e.target))set(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dd.classList.contains('open')){set(false);t.focus()}});
 dd.querySelector('.ddm').addEventListener('click',e=>{if(e.target.closest('a'))set(false)})})();
