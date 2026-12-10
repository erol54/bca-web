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
 ['sm','Sosyal medya yönetimi','Platformların algoritmasına göre içerik üretiyor, sizi hedef kitlenizin gözünde farklılaştırıyoruz.'],
 ['vd','Video oluşturma','Reels, tanıtım filmleri ve görsel efektlerle markanızı rakiplerinizden ayrıştırıyoruz.'],
 ['dr','Fotoğraf ve drone çekimi','Mekânlarınızı, ürünlerinizi ve endüstriyel sahnelerinizi profesyonelce görüntülüyoruz.'],
 ['wb','Web site tasarımı ve SEO','Alan adından kodlamaya, \'siz\'e özel web ve mobil siteler; Google\'da öne çıkaran SEO.'],
 ['lg','Logo ve kurumsal kimlik','Logo, kartvizit, antetli kağıt ve sunum dosyasıyla markanızın kimliğini kuruyoruz.'],
 ['pr','Katalog, broşür ve menü','Tanıtım kataloğu, broşür ve restoran menüleriyle markanızı vitrine taşıyoruz.'],
 ['tb','Tabela ve afiş','Modern, minimalist ya da özgün tabelalarla dış mekân görünürlüğünüzü artırıyoruz.'],
 ['gy','Araç, bina ve cephe giydirme','Aracınızı dolaşan bir reklam panosuna, dükkânınızı davetkâr bir vitrine dönüştürüyoruz.'],
 ['am','Ambalaj tasarımı','Ürününüzün ilk izlenimini güçlendiren, satışı artıran ambalajlar tasarlıyoruz.'],
 ['pm','Promosyon ürünleri','Logolu giyimden ofis malzemelerine, akılda kalıcı promosyon ürünleri hazırlıyoruz.'],
 ['ad','Reklam hizmetleri','Doğru kitleye, uygun bütçeyle ulaşan dijital reklam kampanyaları yönetiyoruz.'],
 ['mt','Metin yazarlığı','\'Siz\'i güçlü kılacak iddialı yazılarla sitenizi ve paylaşımlarınızı farklı kılıyoruz.']];
const DT=[
 ['Sosyal medyada markanızın sesini biz oluşturuyoruz. Platformların algoritmasına uygun içerik planlıyor, tasarlıyor ve paylaşıyor; topluluğunuzu yönetiyoruz.',['Aylık içerik takvimi ve strateji','Post, carousel ve story tasarımları','Reels kurgusu ve altyazı','Yorum ve mesaj takibi','Hashtag ve paylaşım saati planlaması','Aylık performans raporu'],['Instagram','Facebook','TikTok','LinkedIn','YouTube'],'Aylık','0'],
 ['Kısa ve etkili videolarla markanızı rakiplerinizden ayırıyoruz. Senaryodan çekime, kurgudan müziğe kadar tüm süreci üstleniyoruz.',['Reels ve TikTok videoları','Tanıtım ve lansman filmleri','Senaryo ve çekim planı','Kurgu, renk düzenleme ve müzik','Altyazı ve görsel efektler','Dikey ve yatay formatlarda teslim'],['Reels','Tanıtım filmi','Lansman'],'Proje bazlı','0'],
 ['Ürünlerinizi, mekânlarınızı ve projelerinizi profesyonel ekipmanla görüntülüyoruz. Drone ile havadan çekim yaparak projelerinizi farklı bir açıdan gösteriyoruz.',['Ürün ve katalog fotoğrafı','Mekân ve iç mimari çekimi','Ekip ve portre çekimi','Drone ile havadan fotoğraf ve video','İnşaat ilerleme çekimleri','Rötuşlu teslim'],['Ürün','Mekân','Drone','Endüstriyel'],'Proje bazlı','0'],
 ['Alan adından kodlamaya, \'siz\'e özel, hızlı ve mobil uyumlu web siteleri tasarlıyoruz. SEO çalışmasıyla sitenizin Google\'da bulunmasını sağlıyoruz.',['SWOT analizi ve site planı','Özel tasarım, mobil uyumlu arayüz','Kurumsal site veya e-ticaret altyapısı','Metin yazarlığı ve içerik girişi','SEO, hız optimizasyonu ve Google Analytics','Alan adı, hosting ve kurumsal e-posta'],['Kurumsal site','E-ticaret','Landing page','SEO'],'Tek seferlik + bakım','1'],
 ['Markanızın kimliğini logodan başlayarak bütün temas noktalarına taşıyoruz. Tutarlı bir kurumsal kimlik, markanızı akılda kalıcı yapar.',['Logo tasarımı (farklı taslaklarla)','Renk paleti ve yazı tipi seçimi','Kartvizit, antetli kağıt ve zarf','E-posta imzası','Sunum dosyası','Kurumsal kimlik kılavuzu'],['Logo','Kartvizit','Kurumsal kimlik'],'Tek seferlik','2'],
 ['Basılı materyallerinizi markanıza yakışır şekilde tasarlıyor, baskıya hazır teslim ediyoruz.',['Tanıtım kataloğu','Broşür ve el ilanı','Restoran ve kafe menüsü','Afiş ve poster','Davetiye ve etkinlik materyalleri','Baskı takibi'],['Katalog','Broşür','Menü','Afiş'],'Proje bazlı',''],
 ['Dış mekânda markanızı görünür kılan, modern ve okunaklı tabelalar tasarlıyoruz.',['Işıklı ve ışıksız tabela tasarımı','Kutu harf ve cephe tabelası','Totem ve yönlendirme tabelaları','Billboard ve afiş tasarımı','Üretim ve montaj takibi'],['Tabela','Billboard','Totem'],'Proje bazlı',''],
 ['Aracınızı dolaşan bir reklam panosuna, mağazanızı davetkâr bir vitrine dönüştürüyoruz.',['Araç giydirme tasarımı','Cam ve vitrin giydirme','Cephe ve bina giydirme','İç mekân duvar grafikleri','Bayrak ve branda tasarımı','Uygulama takibi'],['Araç','Cam','Cephe','İç mekân'],'Proje bazlı',''],
 ['Ürününüzün rafta fark edilmesini sağlayan, markanızı yansıtan ambalajlar tasarlıyoruz.',['Kutu ve etiket tasarımı','Kağıt çanta ve poşet','Ürün etiketi ve sticker','Baskıya hazır dosya ve mockup'],['Kutu','Etiket','Çanta'],'Proje bazlı',''],
 ['Logolu ürünlerle markanızı müşterilerinizin günlük hayatına taşıyoruz.',['Logolu tişört, polo ve şapka','Kupa, termos ve matara','Defter, kalem ve ajanda','Anahtarlık ve rozet','Bez çanta ve hediye setleri'],['Giyim','Ofis','Hediye'],'Proje bazlı',''],
 ['Doğru kitleye, uygun bütçeyle ulaşan reklam kampanyaları kuruyor ve sonuçları ölçerek optimize ediyoruz.',['Meta (Instagram ve Facebook) reklamları','Google Ads arama ve görüntülü reklamlar','Hedef kitle ve rakip analizi','Reklam görselleri ve metinleri','Pixel ve GA4 kurulumu','Haftalık takip ve aylık rapor'],['Meta','Google','TikTok'],'Aylık','3'],
 ['\'Siz\'i güçlü kılacak, iddialı ve akılda kalıcı metinler yazıyoruz.',['Web sitesi metinleri','Sosyal medya gönderi metinleri','Slogan ve marka sesi','Katalog ve broşür metinleri','SEO uyumlu blog yazıları'],['Web','Sosyal medya','Slogan'],'Proje bazlı','']];
if(BC&&BC.services&&BC.services.length){Object.assign(ico,BC.icons||{});S.length=0;DT.length=0;BC.services.forEach(s=>{S.push([s.icon,s.title,s.short||'']);DT.push([s.long||'',s.items||[],s.tags||[],s.duration||'',s.pkg_tab==null||s.pkg_tab===''?'':String(s.pkg_tab),s.image||''])})}
/* home tiles from services */
const tl=$('tiles');
if(tl&&BC&&BC.services){const L=BC.services.map((s,i)=>({s,i})).filter(x=>x.s.featured).sort((a,b)=>(a.s.tile_sort??99)-(b.s.tile_sort??99));
 if(L.length)tl.innerHTML=L.map(({s,i})=>`<a href="hizmetler.html#d${i}"><i><svg viewBox="0 0 24 24">${ico[s.icon]||''}</svg></i><b>${esc(s.tile_title||s.title)}</b><span>${esc(s.tile_text||s.short||'')}</span></a>`).join('')}
const svEl=$('sv');
if(svEl){const n=+(svEl.dataset.n||S.length),full=!svEl.dataset.n;
 svEl.innerHTML=S.slice(0,n).map(([k,t,d],i)=>`<article${full?` class="cl" tabindex="0" role="button" data-i="${i}" aria-label="${t} detayları"`:''}><div class="ic"><svg viewBox="0 0 24 24">${ico[k]}</svg></div><h3>${t}</h3><p>${d}</p>${full?'<span class="go">Detayları gör →</span>':`<a class="go" href="iletisim.html#s${i}">Teklif al →</a>`}</article>`).join('');
 if(full){
  const dl=document.createElement('div');dl.className='md';dl.hidden=true;dl.innerHTML='<div class="mdb" data-x></div><div class="mdc" role="dialog" aria-modal="true" aria-labelledby="mdt"><button class="mdx" type="button" data-x aria-label="Kapat">×</button><div id="mdi"></div></div>';document.body.appendChild(dl);
  let last=null;
  const open=i=>{const [k,t]=S[i],[long,items,tags,dur,pk]=DT[i];last=document.activeElement;
   $('mdi').innerHTML=`<div class="mh"><i><svg viewBox="0 0 24 24">${ico[k]}</svg></i><div><h3 id="mdt">${t}</h3><div class="mtg">${tags.map(x=>`<span>${x}</span>`).join('')}<span class="du">${dur}</span></div></div></div>${DT[i][5]||(!BC&&i===0&&'img/sosyal-medya.jpg')?`<div class="mimg"><img src="${esc(DT[i][5]||'img/sosyal-medya.jpg')}" alt=""></div>`:''}<p>${long}</p><h4>Neler dahil?</h4><ul>${items.map(x=>`<li>${x}</li>`).join('')}</ul><div class="ma"><a class="btn" href="iletisim.html#s${i}">Bu hizmet için teklif al</a>${pk!==''?`<a class="btn ghost" href="paketler.html#t${pk}">Paketleri incele</a>`:`<a class="btn ghost" href="paketler.html#olustur">Kendi paketini oluştur</a>`}</div>`;
   dl.hidden=false;document.body.style.overflow='hidden';dl.querySelector('.mdx').focus();history.replaceState(null,'','#d'+i)};
  const close=()=>{dl.hidden=true;document.body.style.overflow='';history.replaceState(null,'',location.pathname);last&&last.focus()};
  svEl.addEventListener('click',e=>{const a=e.target.closest('[data-i]');if(a)open(+a.dataset.i)});
  svEl.addEventListener('keydown',e=>{const a=e.target.closest('[data-i]');if(a&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open(+a.dataset.i)}});
  dl.addEventListener('click',e=>{if(e.target.closest('[data-x]'))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dl.hidden)close()});
  const m=location.hash.match(/^#d(\d+)$/);if(m&&S[+m[1]])open(+m[1]);}}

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

/* quick form */
const qq=$('qq');
if(qq){$('qsv').innerHTML+=S.map(s=>`<option>${esc(s[1])}</option>`).join('');
 qq.addEventListener('submit',async e=>{e.preventDefault();const m=$('qmsg'),b=$('qsend');const a=$('qad').value.trim(),p=$('qtel').value.trim(),s=$('qsv').value;
  if(!p){m.textContent='Size ulaşabilmemiz için telefon numaranızı yazın.';$('qtel').focus();return}
  b.disabled=true;m.textContent='Gönderiliyor…';
  try{await post('/api/lead',{type:'hizli',name:a,phone:p,summary:s?`İlgilendiği hizmet: ${s}`:'Hızlı iletişim formu',data:{service:s}});qq.reset();m.textContent='Teşekkürler! En kısa sürede sizi arayacağız.'}
  catch(err){m.textContent=err.message}finally{b.disabled=false}})}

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
 ['Kurumsal kimlik','Logo ve kurumsal kimlik',[
  ['Logo','Yeni kurulan markalar için',['3 farklı logo taslağı','Renk ve yazı tipi seçimi','Tüm formatlarda logo dosyaları'],['5–7 iş günü','3 revize','Tek seferlik']],
  ['Kimlik','Kurumsal görünmek isteyen firmalar için',['Logo tasarımı','Kartvizit','Antetli kağıt ve zarf','E-posta imzası','Sosyal medya profil görselleri'],['10 iş günü','3 revize','Tek seferlik']],
  ['Tam kimlik','Markasını baştan kuran firmalar için',['Logo ve kurumsal kimlik kılavuzu','Kartvizit, antetli kağıt, zarf','Sunum dosyası ve katalog tasarımı','Tabela ve araç giydirme tasarımı','Promosyon ürünleri tasarımı'],['15–20 iş günü','5 revize','Tek seferlik']]]],
 ['Reklam yönetimi','Reklam hizmetleri',[
  ['Standart','Reklama yeni başlayan işletmeler için',['Meta reklam kurulumu','Hedef kitle ve rakip analizi','Reklam görselleri tasarımı','Aylık optimizasyon ve rapor'],['Aylık','En az 3 ay']],
  ['Pro','Satış ve müşteri odaklı markalar için',['Meta ve Google Ads yönetimi','Meta Pixel ve GA4 kurulumu','Yeniden pazarlama kampanyaları','Haftalık takip','Aylık detaylı performans raporu'],['Aylık','En az 3 ay']]]]];
if(BC&&BC.groups&&BC.groups.length){P.length=0;BC.groups.forEach(g=>P.push([g.name,g.service,g.packages.map(p=>[p.name,p.audience||'',p.items||[],p.tags||[]])]))}
const tabs=$('tabs'),pk=$('pk');
if(pk){let tab=+(location.hash.match(/^#t(\d)$/)||[])[1]||0;if(!P[tab])tab=0;
 const drawP=()=>{tabs.innerHTML=P.map((g,i)=>`<button type="button" role="tab" aria-selected="${i===tab}" data-i="${i}">${g[0]}</button>`).join('');
  const L=P[tab][2],n=L.length,cls=n===4?[0,2,3,4]:n===3?[1,3,4]:[2,4];
  pk.innerHTML=L.map(([t,f,li,tg],i)=>`<article class="t${cls[i]}">${i===n-1?'<span class="bd">Prestij paket</span>':''}<h3>${t}</h3><p class="for">${f}</p><ul>${li.map(x=>`<li>${x}</li>`).join('')}</ul><div class="tg">${tg.map(x=>`<span>${x}</span>`).join('')}</div><a class="btn" href="iletisim.html#p-${tab}-${i}">Teklif al</a></article>`).join('')};
 tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tab=+b.dataset.i;drawP()});drawP()}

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
 grp($('o-sv'),'sv',S.map(s=>s[1]),'checkbox');
 grp($('o-sk'),'sk',['İnşaat ve emlak','Yeme içme','Sağlık ve güzellik','Sanayi','Perakende','Hizmet','Diğer'],'radio');
 grp($('o-zm'),'zm',['Hemen','Bu ay içinde','1–3 ay içinde','Sadece fikir alıyorum'],'radio');
 const val=n=>[...qf.querySelectorAll(`input[name=${n}]:checked`)].map(i=>i.value);
 const pick=()=>{const h=location.hash;let m;
  if(m=h.match(/^#s(\d+)$/)){const s=S[+m[1]];if(s){const i=qf.querySelector(`input[name=sv][value="${s[1]}"]`);if(i)i.checked=true}}
  if(m=h.match(/^#p-(\d)-(\d)$/)){const g=P[+m[1]],p=g&&g[2][+m[2]];if(p){pkg=`${g[0]} · ${p[0]}`;const i=qf.querySelector(`input[name=sv][value="${g[1]}"]`);if(i)i.checked=true;$('pkt').textContent=`Seçtiğiniz paket: ${pkg}`;$('pkt').hidden=false}}};
 const text=()=>{const ad=qf.ad.value.trim(),tel=qf.tel.value.trim(),nt=qf.not.value.trim(),sv=val('sv');
  const L=['Merhaba Blue Creative,'];if(ad)L.push(`Ben ${ad}.`);if(pkg)L.push(`İlgilendiğim paket: ${pkg}.`);
  if(sv.length)L.push(`İlgilendiğim hizmetler: ${sv.join(', ')}.`);if(val('sk')[0])L.push(`Sektör: ${val('sk')[0]}.`);
  if(val('zm')[0])L.push(`Başlangıç: ${val('zm')[0]}.`);if(nt)L.push(nt);if(tel)L.push(`Telefonum: ${tel}`);return L.join('\n')};
 const upd=()=>{const t=text();$('sum').textContent=t.includes('\n')?t:'Seçim yaptıkça mesajınız burada oluşacak.';wire(text,$('wa'),$('msg'));
  store.set('bc-draft',{ad:qf.ad.value,tel:qf.tel.value,nt:qf.not.value})};
 const d=store.get('bc-draft',{});qf.ad.value=d.ad||'';qf.tel.value=d.tel||'';qf.not.value=d.nt||'';
 qf.addEventListener('input',upd);
 qf.addEventListener('submit',async e=>{e.preventDefault();const msg=$('msg'),b=$('send');
  if(!qf.tel.value.trim()){msg.textContent='Size ulaşabilmemiz için telefon numaranızı yazın.';qf.tel.focus();return}
  b.disabled=true;msg.textContent='Gönderiliyor…';
  try{await post('/api/lead',{type:'teklif',name:qf.ad.value.trim(),phone:qf.tel.value.trim(),summary:text(),data:{services:val('sv'),sector:val('sk')[0]||'',start:val('zm')[0]||'',package:pkg,note:qf.not.value.trim()}});
   msg.textContent='Teşekkürler! Talebiniz bize ulaştı, en kısa sürede dönüş yapacağız.';store.set('bc-draft',{})}
  catch(err){msg.textContent=err.message}finally{b.disabled=false}});
 pick();upd();window.addEventListener('hashchange',()=>{pick();upd()})}

/* package builder */
const bb=$('bb');
if(bb){
 const G=[
  {id:'sm',t:'Sosyal medya',ic:'sm',p:'Hangi platformlarda, ayda ne kadar içerik istiyorsunuz?',
   chips:[['plat','Platformlar',['Instagram','Facebook','TikTok','LinkedIn','YouTube','X']]],
   n:[['post','Post','Haftada',14,1],['carousel','Kaydırmalı (carousel) post','Haftada',7,1],['story','Story','Haftada',21,1],['reels','Reels','Haftada, kurgu dahil',7,1]],
   x:['Yorum ve mesaj takibi','Aylık içerik takvimi','Aylık raporlama','Strateji toplantısı']},
  {id:'ic',t:'İçerik detayları',ic:'mt',p:'İçeriklerinizi size göre planlayabilmemiz için birkaç detay.',
   chips:[['tur','Hangi tür içerikler paylaşalım?',['Ürün ve hizmet tanıtımı','Kampanya ve indirimler','Bilgilendirici içerikler','Kamera arkası','Müşteri yorumları','Özel gün kutlamaları','Ekip ve firma tanıtımı','Önce ve sonra']],['gun','Hangi günler paylaşım yapılsın?',['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar']]],
   radios:[['ton','İçeriklerin tonu nasıl olsun?',['Kurumsal','Samimi','Eğlenceli','Lüks ve şık','Bilmiyorum, siz önerin']],['saat','Paylaşım saati',['Sabah','Öğle','Akşam','Siz belirleyin']],['gorsel','Görseller nereden gelsin?',['Biz çekelim','Kendi görsellerimiz var','İkisi birlikte']],['dil','Paylaşım dili',['Türkçe','İngilizce','Türkçe ve İngilizce']]],
   txt:[['hedef','Hedef kitleniz kim?','Örn. 25–45 yaş, İzmit ve çevresi, ev sahipleri'],['ornek','Beğendiğiniz veya örnek aldığınız hesaplar','Örn. @hesapadi, rakip markalar']]},
  {id:'ck',t:'Fotoğraf ve video çekimi',ic:'dr',p:'Profesyonel çekimlerle içeriklerinizi gerçek görüntülerle güçlendirin.',
   n:[['cekim','Çekim günü','Ayda',8,1],['drone','Drone çekimi','Adet',10,1],['film','Tanıtım filmi','Adet',5,1]],
   x:['Ürün fotoğrafı','Mekân fotoğrafı','Ekip ve portre çekimi']},
  {id:'rk',t:'Reklam yönetimi',ic:'ad',p:'Reklamlarınızı hangi kanallarda yönetelim?',
   chips:[['kanal','Kanallar',['Meta (Instagram ve Facebook)','Google Ads','TikTok Ads','LinkedIn Ads']]],
   x:['Reklam görselleri tasarımı','Pixel ve GA4 kurulumu','Yeniden pazarlama','Haftalık takip']},
  {id:'wb',t:'Web sitesi',ic:'wb',p:'Yeni bir site mi, yenileme mi? Türünü seçin, ekstraları ekleyin.',
   radios:[['web','Site türü',['İstemiyorum','Tek sayfa','Kurumsal (5 sayfaya kadar)','Kurumsal Pro (8 sayfaya kadar)','E-ticaret']]],
   x:['SEO çalışması','Kurumsal e-posta','Metin yazarlığı','Aylık bakım ve güncelleme','Alan adı ve hosting']},
  {id:'ks',t:'Tasarım ve baskı',ic:'lg',p:'Kurumsal kimlikten tabelaya, tek seferlik tasarım işleri.',
   x:['Logo','Kartvizit','Antetli kağıt ve zarf','E-posta imzası','Katalog veya broşür','Restoran menüsü','Ambalaj','Tabela','Araç giydirme','Cephe veya cam giydirme','Bayrak','Promosyon ürünleri']}];
 const blank=()=>({n:{},c:{},r:{web:'İstemiyorum'},t:{},x:[],sure:'',ad:'',tel:'',nt:''});
 let st=Object.assign(blank(),store.get('bc-build2',{}));
 const PRE={
  'Başlangıç':{n:{post:2,story:1},c:{plat:['Instagram','Facebook']},x:['Aylık içerik takvimi','Aylık raporlama'],sure:'3 ay'},
  'Standart':{n:{post:3,story:2,reels:1},c:{plat:['Instagram','Facebook','TikTok']},x:['Yorum ve mesaj takibi','Aylık içerik takvimi','Aylık raporlama'],sure:'3 ay'},
  'Profesyonel':{n:{post:4,story:3,reels:1,cekim:1},c:{plat:['Instagram','Facebook','TikTok'],kanal:['Meta (Instagram ve Facebook)']},x:['Yorum ve mesaj takibi','Aylık içerik takvimi','Aylık raporlama','Ürün fotoğrafı'],sure:'3 ay'},
  'Premium':{n:{post:5,story:5,reels:2,cekim:1,drone:1},c:{plat:['Instagram','Facebook','TikTok','LinkedIn','YouTube'],kanal:['Meta (Instagram ve Facebook)','Google Ads']},x:['Yorum ve mesaj takibi','Aylık içerik takvimi','Aylık raporlama','Strateji toplantısı','Reklam görselleri tasarımı'],sure:'6 ay'}};
 $('pre').innerHTML=Object.keys(PRE).map(k=>`<button type="button" data-p="${k}">${k} paketinden başla</button>`).join('');
 const chip=(name,v,on,type='checkbox')=>`<label><input type="${type}" name="${name}" value="${esc(v)}"${on?' checked':''}><span>${esc(v)}</span></label>`;
 const drawB=()=>{bb.innerHTML=G.map(g=>`<section class="grp" id="g-${g.id}"><h3><i><svg viewBox="0 0 24 24">${ico[g.ic]}</svg></i>${g.t}</h3><p>${g.p}</p>
  ${(g.chips||[]).map(([k,l,a])=>`<div class="lab">${l}</div><div class="ops">${a.map(v=>chip('c:'+k,v,(st.c[k]||[]).includes(v))).join('')}</div>`).join('')}
  ${(g.radios||[]).map(([k,l,a])=>`<div class="lab">${l}</div><div class="ops">${a.map(v=>chip('r:'+k,v,st.r[k]===v,'radio')).join('')}</div>`).join('')}
  ${(g.txt||[]).map(([k,l,ph])=>`<label class="lab" for="t-${k}" style="display:block">${l}</label><input class="tx" type="text" id="t-${k}" data-t="${k}" placeholder="${esc(ph)}" value="${esc(st.t[k]||'')}">`).join('')}
  ${g.n?`<div class="lab">Adetler</div>`+g.n.map(([k,l,u,mx,s])=>`<div class="stp"><div>${l}<small>${u}</small></div><div class="ctr"><button type="button" data-k="${k}" data-d="-${s}" aria-label="${l} azalt">−</button><output id="o-${k}">${st.n[k]||0}</output><button type="button" data-k="${k}" data-d="${s}" data-m="${mx}" aria-label="${l} artır">+</button></div></div>`).join(''):''}
  ${g.x?`<div class="lab">${g.n||g.chips||g.radios?'Ekstralar':'Seçin'}</div><div class="ops">${g.x.map(v=>chip('x',v,st.x.includes(v))).join('')}</div>`:''}
  </section>`).join('')+`<section class="grp"><h3><i><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg></i>Çalışma süresi</h3><p>Aylık hizmetler için ne kadar süreyle çalışmak istersiniz?</p><div class="ops">${['1 ay','3 ay','6 ay','12 ay','Tek seferlik iş'].map(v=>chip('sure',v,st.sure===v,'radio')).join('')}</div></section>`;
  $('bad').value=st.ad;$('btel').value=st.tel;$('bnt').value=st.nt;cart()};
 const SH={tur:'İçerik türleri',gun:'Paylaşım günleri',ton:'İçerik tonu',saat:'Paylaşım saati',gorsel:'Görseller',dil:'Paylaşım dili',hedef:'Hedef kitle',ornek:'Örnek hesaplar'};
 const lines=()=>{const L=[];
  G.forEach(g=>{const it=[];
   (g.chips||[]).forEach(([k,l])=>{const a=st.c[k]||[];if(a.length)it.push([SH[k]||l,a.join(', ')])});
   (g.radios||[]).forEach(([k,l])=>{const v=st.r[k];if(v&&v!=='İstemiyorum')it.push([SH[k]||l,v])});
   (g.txt||[]).forEach(([k,l])=>{const v=(st.t[k]||'').trim();if(v)it.push([SH[k]||l,v])});
   (g.n||[]).forEach(([k,l,u])=>{const v=st.n[k]||0;if(v)it.push([l,u==='Adet'?`${v} adet`:u.startsWith('Haftada')?`${v} / hafta (≈${Math.round(v*4.3)} / ay)`:`${v} / ay`])});
   (g.x||[]).forEach(v=>{if(st.x.includes(v))it.push([v,'✓'])});
   if(it.length)L.push([g.t,it])});
  return L};
 const text=()=>{const L=['Merhaba Blue Creative, kendi paketimi oluşturdum:'];
  lines().forEach(([t,it])=>{L.push('',`${t}:`);it.forEach(([a,b])=>L.push(b==='✓'?`- ${a}`:`- ${a}: ${b}`))});
  if(st.sure)L.push('',`Çalışma süresi: ${st.sure}`);if(st.nt)L.push('',st.nt);
  if(st.ad)L.push('',`Ad / firma: ${st.ad}`);if(st.tel)L.push(`Telefon: ${st.tel}`);return L.join('\n')};
 const cart=()=>{const L=lines(),n=L.reduce((a,[,it])=>a+it.length,0);
  $('cnt').textContent=n?`${n} kalem seçildi`:'Henüz seçim yapmadınız';
  $('cl').innerHTML=n?L.map(([t,it])=>`<li style="background:none;padding:6px 0 0;font-weight:600">${t}</li>`+it.map(([a,b])=>`<li><span>${esc(a)}</span><b>${esc(b)}</b></li>`).join('')).join(''):'<li class="empty">Soldan hizmet seçtikçe paketiniz burada oluşacak.</li>';
  $('mt').innerHTML=st.sure?`<span>${esc(st.sure)}</span>`:'';
  wire(text,$('bwa'),$('bmsg'));store.set('bc-build2',st)};
 $('bsend').addEventListener('click',async()=>{const msg=$('bmsg'),b=$('bsend');
  if(!lines().length){msg.textContent='Önce paketinize en az bir hizmet ekleyin.';return}
  if(!st.tel.trim()){msg.textContent='Size ulaşabilmemiz için telefon numaranızı yazın.';$('btel').focus();return}
  b.disabled=true;msg.textContent='Gönderiliyor…';
  try{await post('/api/lead',{type:'paket',name:st.ad.trim(),phone:st.tel.trim(),summary:text(),data:{lines:lines(),sure:st.sure,note:st.nt}});msg.textContent='Teşekkürler! Paketiniz bize ulaştı, size özel teklifimizi hazırlayıp döneceğiz.'}
  catch(err){msg.textContent=err.message}finally{b.disabled=false}});
 bb.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,d=+b.dataset.d,mx=+(b.dataset.m||1e9)||999;
  const g=G.flatMap(g=>g.n||[]).find(x=>x[0]===k);const v=Math.max(0,Math.min(g[3],(st.n[k]||0)+d));st.n[k]=v;$('o-'+k).textContent=v;cart()});
 bb.addEventListener('change',e=>{const i=e.target;if(!i.name)return;
  if(i.name.startsWith('c:')){const k=i.name.slice(2);st.c[k]=[...bb.querySelectorAll(`input[name="${i.name}"]:checked`)].map(x=>x.value)}
  else if(i.name.startsWith('r:'))st.r[i.name.slice(2)]=i.value;
  else if(i.name==='x')st.x=[...bb.querySelectorAll('input[name=x]:checked')].map(x=>x.value);
  else if(i.name==='sure')st.sure=i.value;cart()});
 bb.addEventListener('input',e=>{const i=e.target;if(i.dataset.t){st.t[i.dataset.t]=i.value;cart()}});
 ['bad','btel','bnt'].forEach((id,j)=>$(id).addEventListener('input',e=>{st[['ad','tel','nt'][j]]=e.target.value;cart()}));
 $('pre').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const p=PRE[b.dataset.p];
  st=Object.assign(blank(),{ad:st.ad,tel:st.tel,nt:st.nt},JSON.parse(JSON.stringify(p)));drawB();go($('bb'))});
 $('clr').addEventListener('click',()=>{st=Object.assign(blank(),{ad:st.ad,tel:st.tel,nt:st.nt});drawB()});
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
