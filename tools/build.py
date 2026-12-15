import os
import hashlib as _h, pathlib as _p
_PUB=_p.Path(__file__).resolve().parent.parent/'public'
VER=_h.md5((_PUB/'site.css').read_bytes()+(_PUB/'site.js').read_bytes()).hexdigest()[:8]
import os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public')+'/'
NAV=[('index.html','Ana sayfa'),('hakkimizda.html','Biz kimiz'),('hizmetler.html','Hizmetler'),('paketler.html','Paketler'),('iletisim.html','İletişim')]
ARCS='<svg class="arcs" viewBox="0 0 400 400" aria-hidden="true" fill="none" stroke-linecap="round"><g stroke="#5cc8ef" stroke-width="14"><path d="M200 40a160 160 0 0 1 0 320" stroke-dasharray="40 22"/><path d="M200 80a120 120 0 0 1 0 240" stroke-dasharray="30 18" stroke="#fff"/><path d="M200 120a80 80 0 0 1 0 160" stroke-dasharray="22 14"/></g><g fill="#5cc8ef"><circle cx="200" cy="40" r="10"/><circle cx="200" cy="360" r="10"/></g></svg>'
ARROW='<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
WA_SVG='<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.6 4.1 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3z"/></svg>'
SEARCH="Blue Creative Agency reklam ajansının çok sayfalı kurumsal web sitesi. Ziyaretçi hizmetleri ve hazır paketleri inceler, kendi paketini adet adet seçerek oluşturur ve teklif talebini WhatsApp veya e-posta ile ajansa iletir. Lacivert ve turkuaz marka renkleri, Poppins yazı tipi ve logodaki kesikli yaylardan gelen desenler kullanılıyor. Ajans sitesi, paket oluşturucu, teklif formu."

DESC={'index.html':"Blue Creative Agency: sosyal medya yönetimi, web tasarım, kurumsal kimlik, baskı ve tabela işlerinde markanızın yüzünü birlikte tasarlıyoruz.",'hakkimizda.html':"2022'de Kocaeli'de kurulan kreatif reklam ajansı Blue Creative Agency'yi tanıyın.",'hizmetler.html':"Sosyal medya, video, drone, web, kurumsal kimlik, baskı, tabela, giydirme, ambalaj, promosyon ve reklam hizmetlerimiz.",'paketler.html':"Sosyal medya, web, kurumsal kimlik ve reklam paketleri; dilerseniz kendi paketinizi oluşturun.",'iletisim.html':"Blue Creative Agency ile iletişime geçin, teklif alın ya da online görüşme randevusu oluşturun."}
def page(fn,title,body):
    FOOT=FULL
    links=''.join(f'<a href="{h}"{" aria-current=\"page\"" if h==fn else ""}{" class=\"new\"" if h=="paket-olustur.html" and h!=fn else ""}>{t}</a>' for h,t in NAV)
    _sub=''.join(f'<a href="hizmetler.html#d{i}">{t}</a>' for t,i in sorted(DI.items(),key=lambda x:x[1]))
    links=links.replace('>Hizmetler</a>','>Hizmetler</a><span class="ddm" role="group" aria-label="Hizmetlerimiz">'+_sub+'</span>',1).replace('<a href="hizmetler.html"','<span class="dd"><a href="hizmetler.html"',1).replace('</span><a','</span></span><a',1) if 'Hizmetler</a>' in links else links
    return f'''<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{DESC.get(fn,"")}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{DESC.get(fn,"")}">
<meta property="og:image" content="/img/sosyal-medya.jpg">
<link rel="icon" href="/img/mark-n.png">
<meta name="claude:search" content="{SEARCH}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="site.css?v={VER}">
</head>
<body>
<header class="nav"><div class="wrap">
  <a class="logo" href="index.html" aria-label="Blue Creative Agency ana sayfa"><img src="img/logo-w.png" alt="Blue Creative Agency" width="360" height="174"></a>
  <button class="mb" id="mb" type="button" aria-label="Menüyü aç" aria-expanded="false"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <nav class="links" aria-label="Ana menü">{links}</nav>
</div></header>
<main>
{body}
</main>
{FOOT}
<a class="fab" data-set="whatsapp" href="https://wa.me/905323991341" target="_blank" rel="noopener" aria-label="WhatsApp ile iletişime geçin"><svg class="fring" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="faC" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><text><textPath href="#faC" textLength="286">WHATSAPP İLE İLETİŞİME GEÇ · WHATSAPP İLE İLETİŞİME GEÇ ·</textPath></text></svg><span class="fin">{WA_SVG}</span></a>
<script src="site.js?v={VER}"></script>
</body>
</html>
'''

FULL='''<footer class="ft2 wmk w"><div class="wrap">
  <div class="fcols">
    <div class="fb">
      <a href="index.html"><img src="img/logo-w.png" alt="Blue Creative Agency" width="360" height="174"></a>
      <div class="soc" id="soc"></div>
      <p>Blue Creative Agency, 2022 yılında Kocaeli'de kurulmuş kreatif bir reklam ajansıdır. Kurumsal kimlikten sosyal medyaya, markanızın yüzünü birlikte tasarlıyoruz.</p>
    </div>
    <div><h3>Kurumsal</h3><nav><a href="hakkimizda.html">Biz kimiz</a><a href="hizmetler.html">Hizmetler</a><a href="paketler.html">Paketler</a><a href="paketler.html#olustur">Kendi paketini oluştur</a><a href="iletisim.html">Teklif al</a></nav></div>
    <div><h3>Hizmetler</h3><nav><a href="hizmetler.html#d0">Sosyal medya yönetimi</a><a href="hizmetler.html#d1">Video ve fotoğraf çekimi</a><a href="hizmetler.html#d2">Web site tasarımı ve SEO</a><a href="hizmetler.html#d3">Kurumsal kimlik ve basılı tasarım</a><a href="hizmetler.html#d4">Dış mekân ve tabela</a><a href="hizmetler.html#d5">Promosyon ürünleri</a></nav></div>
    <div><h3>İletişim</h3><nav><a href="tel:+905323991341" data-set="phone">0532 399 13 41</a><a href="mailto:info@kiyireklamcilik.com" data-set="email">info@kiyireklamcilik.com</a><a href="iletisim.html">İletişim formu</a></nav></div>
  </div>
  <div class="fbar"><span data-set="address">Körfez Mh. Salim Dervişoğlu Cd. No:25, Nefise Yıldız İş Merkezi Kat:2 Daire:3, İzmit / Kocaeli</span></div>
  <div class="fbar"><span>© 2026 Blue Creative Agency · Kıyı Reklamcılık markasıdır</span><span>Aradığınız 'Siz' burada!</span><a class="plink" href="/panel/" rel="nofollow">Panel girişi</a></div>
</div></footer>'''
SLIM='''<footer class="ct slim"><div class="wrap"><span>© 2026 Blue Creative Agency · Kıyı Reklamcılık markasıdır</span><span>Körfez Mh. Salim Dervişoğlu Cd. No:25, İzmit · <a href="tel:+905323991341" data-set="phone">0532 399 13 41</a></span></div></footer>'''

def head(small,h1,p,extra=''):
    h1=h1.replace('<span>','<em>').replace('</span>','<svg viewBox="0 0 300 24" aria-hidden="true"><path d="M4 16c60-10 150-14 292-6"/></svg></em>')
    return f'<section class="band ph-head"><img class="phk" src="img/mark-w.png" alt="" width="522" height="700"><div class="wrap"><nav class="crumb" aria-label="Konum"><a href="index.html">Ana sayfa</a><span>/</span><b>{small}</b></nav><h1>{h1}</h1><p>{p}</p>{extra}</div></section>'

ABOUT='''<section class="band ab wmk l"><div class="wrap">
  <div>
    <h2>Biz kimiz?</h2>
    <p>Biz, "Siz kimsiniz?" sorusunun yanıtını verebilmek için yola çıkan güçlü bir ekibiz. Bizim için bizden çok, 'siz'in kim olduğunuz önemli. Çünkü siz, gücünüzü fark ettiğinizde 'siz' olacaksınız.</p>
    <p>Blue Creative Agency, 2022 yılında Kocaeli/İzmit'te kurulmuş kreatif bir reklam ajansıdır. Size güçlü bir kurumsal kimlik oluşturmak, etkin bir sosyal medya çalışması yapmak ve uygun bir bütçeyle doğru sonuçlar almanızı sağlamak için kurulduk. Attığınız her adımı birlikte planlıyoruz.</p>
    {MORE}
  </div>
  <div class="q">
    <blockquote>Sizlere ve markalarınıza zirveyi taahhüt ediyoruz.</blockquote>
    <p>Sizi dinliyor, markanızı en iyi şekilde anlıyor ve hedeflerinize göre stratejiler geliştiriyoruz. Her kampanyaya yaratıcı fikirlerle dolu, benzersiz tasarımlarla hizmet ediyoruz.</p>
    <span>Blue Creative ekibi</span>
    <svg viewBox="0 0 200 200" fill="none" stroke="var(--teal)" stroke-width="10" stroke-linecap="round" aria-hidden="true"><path d="M100 20a80 80 0 0 1 0 160" stroke-dasharray="26 16"/><path d="M100 50a50 50 0 0 1 0 100" stroke-dasharray="18 12"/></svg>
  </div>
</div></section>'''
PROCESS='''<section class="band prc"><div class="wrap">
  <h2>Nasıl çalışıyoruz?</h2>
  <p class="lede">Rakiplerinize kıyasla nerede durduğunuzu bilmeden adım atmıyoruz. Her işi aynı net süreçle yürütüyoruz.</p>
  <div class="st">
    <div><b>SWOT analizi</b><h3>Sizi dinliyoruz</h3><p>Güçlü ve zayıf yönlerinizi, fırsat ve tehditlerinizi rakiplerinizle birlikte masaya yatırıyoruz.</p></div>
    <div><b>Planlama</b><h3>Stratejiyi kuruyoruz</h3><p>Analizden çıkan sonuçlarla ihtiyacınıza göre içerik, tasarım ve yayın planı hazırlıyoruz.</p></div>
    <div><b>Tasarım ve üretim</b><h3>'Siz'e özel üretiyoruz</h3><p>Onayınızla tasarlıyor, çekiyor, kodluyor ve güçlü metinlerle markanızı farklı kılıyoruz.</p></div>
    <div><b>Yayın ve takip</b><h3>Birlikte büyüyoruz</h3><p>Yayına alıyor, sonuçları takip ediyor, işe yarayanı büyütüyoruz.</p></div>
  </div>
</div></section>'''
BUILD_CTA='''<div class="cta-strip"><div><h3>Hazır paketler size tam uymuyor mu?</h3><p>Post, Reels, çekim, reklam, web ve tasarım işlerini adet adet seçin; kendi paketinizi oluşturun.</p></div><a class="btn" href="paketler.html#olustur">Kendi paketini oluştur</a></div>'''
PACKS=f'''<div class="tabs" id="tabs" role="tablist" aria-label="Paket kategorileri"></div>
  <div class="pk" id="pk" role="tabpanel"></div>
  <p class="pkn">Paket içerikleri ihtiyacınıza göre özelleştirilebilir. Fiyat bilgisi için teklif alın; paket dışı ek çalışmalar ayrıca fiyatlandırılır.</p>
  {BUILD_CTA}'''

ICO={'sm':'<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r=".6"/>','wb':'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14l-2 2 2 2M16 14l2 2-2 2"/>','pr':'<path d="M6 3h9l3 3v15H6z"/><path d="M9 10h6M9 14h6M9 18h4"/>','pm':'<path d="M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7c-2-4-6-4-6-1s6 1 6 1zm0 0c2-4 6-4 6-1s-6 1-6 1z"/>','lg':'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>','tb':'<rect x="3" y="4" width="18" height="10" rx="1"/><path d="M8 14v6M16 14v6"/>','vd':'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>','ad':'<path d="M4 15V9l12-5v16L4 15z"/><path d="M16 9a3 3 0 0 1 0 6"/>'}
TL=[('sm', 'Sosyal medya yönetimi', 'İçerik, Reels, reklam ve topluluk'), ('vd', 'Video ve fotoğraf çekimi', 'Reels, tanıtım filmi ve drone'), ('wb', 'Web site tasarımı ve SEO', 'Kurumsal site, e-ticaret ve SEO'), ('lg', 'Kurumsal kimlik ve basılı tasarım', 'Logo, katalog, menü ve ambalaj'), ('tb', 'Dış mekân ve tabela', 'Tabela, afiş, araç ve cephe'), ('pm', 'Promosyon ürünleri', 'Logolu giyim, ofis ve hediyelik')]
DI={'Sosyal medya yönetimi': 0, 'Video ve fotoğraf çekimi': 1, 'Web site tasarımı ve SEO': 2, 'Kurumsal kimlik ve basılı tasarım': 3, 'Dış mekân ve tabela': 4, 'Promosyon ürünleri': 5}
SIMG=['https://images.unsplash.com/photo-1724862936518-ae7fcfc052c1?ixlib=rb-4.1.0&crop=entropy&cs=srgb&fm=jpg&q=75', 'https://images.unsplash.com/photo-1587050265310-1a2d98ccce5f?ixlib=rb-4.1.0&crop=entropy&cs=srgb&fm=jpg&q=75', 'https://images.unsplash.com/photo-1542837336-d14bdf342f9b?ixlib=rb-4.1.0&crop=entropy&cs=srgb&fm=jpg&q=75', 'https://images.unsplash.com/photo-1590102425828-07f1fa2ed1f6?ixlib=rb-4.1.0&crop=entropy&cs=srgb&fm=jpg&q=75', 'https://images.unsplash.com/photo-1775386582070-198ce36e7960?ixlib=rb-4.1.0&crop=entropy&cs=srgb&fm=jpg&q=75', 'https://images.unsplash.com/photo-1772890753143-bf12df009a51?ixlib=rb-4.1.0&crop=entropy&cs=srgb&fm=jpg&q=75']
TILES=''.join(f'    <a class="pc" href="hizmetler.html#d{DI[t]}"><img src="{SIMG[DI[t]]}&w=600&h=800&fit=crop" alt="" loading="lazy"><div class="pcx"><b>{t}</b><span>{d}</span></div></a>\n' for k,t,d in TL)
LOGOS=[('sr', 'SR Grup'), ('ozdemir', 'Özdemir Çelik'), ('temizel', 'Temizel İnşaat'), ('sengoz', 'Şengöz Siemens'), ('sengoz-ankastre', 'Şengöz Ankastre'), ('sengoz-insaat', 'Şengöz İnşaat'), ('byk', 'BYK Sigorta'), ('dahaonline', 'daha Online'), ('yiltem', 'Yıltem Telekom'), ('iyinet', 'iyinet'), ('bebekler', 'Bebekler Tarım Ürünleri')]
REFS=['İnceoğlu Bilişim','Haliloğlu İnşaat','SR Grup','Kartepe Vista','Özdemir Çelik','Yıldız Grup','Kocaeli Konaklama','Şengöz','TT Pilates','La Case de Mutfak','Temizel Group','Yıltem Telekom','Bebekler Tarım','İO Power','Mezen','Kocaeli FB Derneği']
WORKS=[('tabela','İnceoğlu Bilişim','Mağaza tabelası'),('arac','Kocaeli Konaklama','Araç giydirme'),('sm2','Özdemir Çelik','Sosyal medya tasarımı'),('bayrak','Yıldız Grup','Kurumsal bayrak'),('mezen','Mezen','Cephe tabelası'),('defter','İnceoğlu Bilişim','Promosyon defter')]
SLIDES=[('banner1','Kreatif fikirler','Markanızı \'siz\' yapan fikri birlikte buluyoruz.'),('banner2','Sosyal medya','Algoritmaya göre içerik, hedef kitleye göre strateji.'),('banner4','Fotoğraf ve video','Ürünlerinizi, mekânlarınızı ve hikâyenizi görüntülüyoruz.')]
index=f'''<section class="h2o">
  <img class="h2mk" src="img/mark-w.png" alt="" width="522" height="700">
  <div class="h2in">
    <h1>Aradığınız <em>'Siz'<svg viewBox="0 0 300 24" aria-hidden="true"><path d="M4 16c60-10 150-14 292-6" /></svg></em> burada!</h1>
    <p>Markanızın yüzünü birlikte tasarlıyoruz. Kurumsal kimlikten sosyal medyaya, web sitesinden baskıya; 'siz'i sektörün öne çıkanlarından yapıyoruz.</p>
  </div>
  <figure class="harch"><svg class="rings" viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="292" stroke-dasharray="1 13"/><circle cx="300" cy="300" r="262" stroke-dasharray="56 22"/><circle cx="300" cy="300" r="236" stroke-dasharray="3 10"/></svg><img src="img/hero-arch.jpg" alt="Blue Creative kolaj çalışması" width="720" height="900"><span class="hdot" aria-hidden="true"></span></figure>
  <a class="scroll" href="#hiz" aria-label="Aşağı kaydır"><span></span></a>
</section>
<section class="band svp" id="hiz"><div class="wrap">
  <div class="panel">
    <div class="ptop"><h2>Neler yapıyoruz?</h2><a href="hizmetler.html">Tüm hizmetler →</a></div>
    <div class="hs lt" id="tiles">
{TILES}    </div>
  </div>
</div></section>
<section class="smb"><div class="wrap smh"><div><h2>Sosyal medyada markaların sesi oluyoruz</h2><p class="lede">Her markanın kendine ait bir sesi var. Biz o sesi buluyor, doğru içerikle doğru kitleye ulaştırıyoruz.</p></div><a class="btn" href="hizmetler.html#d0">Sosyal medya yönetimi</a></div>
<figure class="smf"><img src="img/sosyal-medya.jpg" alt="Blue Creative'in markalar için hazırladığı Instagram paylaşımlarından örnekler" width="2000" height="556" loading="lazy"></figure></section>
<section class="band"><div class="wrap duo">
  <div>
    <h2>Biz kimiz?</h2>
    <p class="lede">Biz, "Siz kimsiniz?" sorusunun yanıtını verebilmek için yola çıkan güçlü bir ekibiz. Bizim için bizden çok, 'siz'in kim olduğunuz önemli. Çünkü siz, gücünüzü fark ettiğinizde 'siz' olacaksınız.</p>
    <p class="lede">Size güçlü bir kurumsal kimlik oluşturmak, etkin bir sosyal medya çalışması yapmak ve uygun bir bütçeyle doğru sonuçlar almanızı sağlamak için buradayız.</p>
    <a class="btn more" href="hakkimizda.html" style="background:var(--navy)">Bizi tanıyın</a>
  </div>
  <div class="sl" aria-roledescription="carousel" aria-label="Blue Creative görselleri">
      <div class="track" id="track">{''.join(f'<figure><img src="img/{f}.jpg" alt="{t}" width="1600" height="900"><figcaption><b>{t}</b>{d}</figcaption></figure>' for f,t,d in SLIDES)}</div>
      <div class="sc"><button type="button" id="prv" aria-label="Önceki görsel">‹</button><div class="dots" id="dots"></div><button type="button" id="nxt" aria-label="Sonraki görsel">›</button></div>
    </div>
</div></section>
<section class="band soft"><div class="wrap">
  <div class="sh2"><div><h2>Nasıl yapıyoruz?</h2><p class="lede">Rakiplerinize kıyasla nerede durduğunuzu bilmeden adım atmıyoruz.</p></div></div>
  <div class="how">
    <div><b>Anlıyoruz</b><h3>Markanızı ve ihtiyaçlarınızı dinliyoruz</h3><p>SWOT analiziyle güçlü ve zayıf yönlerinizi, fırsat ve tehditlerinizi masaya yatırıyoruz.</p></div>
    <div><b>Planlıyoruz</b><h3>Yol haritasını adım adım çiziyoruz</h3><p>Hedeflerinize göre içerik, tasarım, reklam ve yayın planını birlikte kuruyoruz.</p></div>
    <div><b>Harekete geçiyoruz</b><h3>Hızlı üretiyor, sonuçları takip ediyoruz</h3><p>Tasarlıyor, çekiyor, kodluyor ve yayına alıyoruz; işe yarayanı büyütüyoruz.</p></div>
  </div>
</div></section>
<section class="band igb" id="ig" hidden><div class="wrap">
  <div class="sh2"><div><h2>Instagram'da biz</h2><p class="lede">Son paylaşımlarımızdan bir seçki.</p></div><a class="btn ghost" id="igl" href="#" target="_blank" rel="noopener" style="color:var(--navy)">Instagram'da takip et</a></div>
  <div class="igg" id="igg"></div>
</div></section>
<section class="band soft ytb" id="yt" hidden><div class="wrap">
  <div class="sh2"><div><h2>Son videolarımız</h2><p class="lede">YouTube kanalımızdan en yeni çalışmalar.</p></div><a class="btn ghost" id="ytl" href="#" target="_blank" rel="noopener" style="color:var(--navy)">YouTube kanalı</a></div>
  <div class="ytg" id="ytg"></div>
</div></section>
<section class="band lg-band wmk w l"><div class="wrap">
  <div class="sh2"><div><h2>Referanslarımız</h2><p class="lede">Farklı sektörlerden markalarla, markalarının yüzünü birlikte tasarlıyoruz.</p></div></div>
  <div class="logos" id="logos">{''.join(f'<div><img src="img/ref-{f}.png" alt="{n}" loading="lazy"></div>' for f,n in LOGOS)}</div>
</div></section>
<section class="band ctab"><div class="wrap">
  <div class="cta-strip" style="margin-top:0"><div><h3>Size özel bir paket mi istiyorsunuz?</h3><p>Haftalık post, Reels, çekim, reklam, web ve baskı işlerini seçin; paketinizi kendiniz oluşturun.</p></div><a class="btn" href="paketler.html#olustur">Kendi paketini oluştur</a></div>
</div></section>
<section class="band qk" id="analiz"><div class="wrap wmk w">
  <div><span class="free">Ücretsiz</span><h2>Markanızı birlikte inceleyelim</h2><p>Instagram hesabınızı ya da web sitenizi yazın. Ekibimiz inceleyip neyin iyi gittiğini, neyin daha iyi olabileceğini size kısa bir değerlendirmeyle anlatsın.</p></div>
  <form id="qq" class="qf" novalidate>
    <input type="text" id="qacc" class="full" placeholder="Instagram hesabınız ya da web siteniz" autocomplete="url">
    <input type="text" id="qad" placeholder="Adınız ve firmanız" autocomplete="name">
    <input type="tel" id="qtel" placeholder="Telefon numaranız" autocomplete="tel">
    <input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button type="submit" class="btn full" id="qsend">Ücretsiz analiz iste</button>
    <p class="qmsg" id="qmsg" aria-live="polite"></p>
  </form>
</div></section>'''

hak=head('Biz kimiz',"Bizim için bizden çok <span>'siz'</span> önemli.","Blue Creative Agency, 2022 yılında Kocaeli/İzmit'te kurulmuş kreatif bir reklam ajansıdır.")+ABOUT.replace('{MORE}','<a class="btn more" href="iletisim.html">Bizimle tanışın</a>')+'''
<section class="band soft"><div class="wrap center">
  <h2>Müşterilerimize, çalışanlarımıza ve topluma değer katıyoruz.</h2>
  <p class="lede" style="margin-top:16px">Sürdürülebilir değer sağlama taahhüdümüzü daima koruyoruz. Sosyal medya yönetimi, video oluşturma, reklam hizmetleri, metin yazarlığı, SEO, web site tasarımı, kurumsal kimlik ve afiş-tabela tasarımı başta olmak üzere 'siz'i güçlü kılacak hizmetleri hayata geçiriyoruz.</p>
</div></section>
'''+PROCESS

hiz=head("'Siz'in için yapacaklarımız",'Markanızın ihtiyacı olan her şey, <span>tek çatı</span> altında.','Kurumsal kimlikten sosyal medyaya, web sitesinden tabelaya; her işi aynı ekip, aynı özenle üretiyor.')+f'''
<section class="band soft"><div class="wrap">
  <div class="sv" id="sv" style="margin-top:0"></div>
  {BUILD_CTA}
</div></section>
'''+PROCESS

pak=head('Paketler',"'Siz'e uygun <span>paketi</span> seçin.",'İşinizin ölçeğine göre hazırladığımız paketleri inceleyin; uymuyorsa hemen altta kendi paketinizi oluşturun.')+'''
<section class="band soft"><div class="wrap">
  <div class="tabs" id="tabs" role="tablist" aria-label="Paket kategorileri"></div>
  <div class="pk" id="pk" role="tabpanel"></div>
  <p class="pkn">Paket içerikleri ihtiyacınıza göre özelleştirilebilir. Fiyat bilgisi için teklif alın; paket dışı ek çalışmalar ayrıca fiyatlandırılır.</p>
</div></section>
<section class="band bl" id="olustur"><div class="wrap bhd"><h2>Kendi paketinizi oluşturun</h2><p class="lede">İhtiyacınız olan hizmetleri seçin, adetleri belirleyin ve gönderin. Size özel teklifimizi hazırlayıp dönelim.</p></div><div class="wrap">
  <div>
    <div class="bpick" id="bpick" aria-label="Hizmet seçin"></div>
    <div class="bbar" id="bbar" hidden aria-live="polite"></div>
    <div id="bb"></div>
  </div>
  <aside class="cart box" aria-label="Paket özeti">
    <h3>Paketiniz</h3>
    <p class="cnt" id="cnt"></p>
    <ul id="cl"></ul>
    <div class="mt" id="mt"></div>
    <div class="cinfo"><p class="lab">İletişim bilgileriniz</p><div class="f2"><input type="text" id="bad" placeholder="Adınız ve firmanız" autocomplete="name"><input type="tel" id="btel" placeholder="Telefon numaranız" autocomplete="tel"></div><input type="email" id="bmail" placeholder="E-posta adresiniz" autocomplete="email"><input type="text" id="bsoc" placeholder="Sosyal medya hesaplarınız (Instagram vb.)"></div>
    <textarea id="bnt" placeholder="Eklemek istedikleriniz (isteğe bağlı)"></textarea>
    <button type="button" class="btn wide" id="bsend">Paketi gönder</button>
    <p class="msg" id="bmsg" aria-live="polite"></p>
    <div class="cart-ft"><a id="bwa" href="#" target="_blank" rel="noopener">WhatsApp'tan gönder</a><button type="button" class="clr" id="clr">Tüm seçimleri temizle</button></div>
  </aside>
</div></section>'''

ilet=head('İletişim',"Bize <span>ulaşın</span>",'Arayın, yazın ya da formu doldurun; size en kısa sürede dönüş yapalım.')+'''
<section class="band ct3"><div class="wrap">
  <div class="qa"><a class="qa1" href="tel:+905323991341" data-set="phone-href"><i><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></i><b>Bizi arayın</b><span data-set="phone-text">0532 399 13 41</span></a><a class="qa1" href="https://wa.me/905323991341" data-set="whatsapp" target="_blank" rel="noopener"><i><svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z"/><path d="M9 9.5c.5 2 2 3.5 4 4l1.2-1.2 2 .8v1.6c-4 .6-8.6-4-8-8H10l.8 2L9.5 9.5"/></svg></i><b>WhatsApp'tan yazın</b><span>Genellikle aynı gün yanıtlıyoruz</span></a><a class="qa1" href="mailto:info@kiyireklamcilik.com" data-set="email-href"><i><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg></i><b>E-posta gönderin</b><span data-set="email-text">info@kiyireklamcilik.com</span></a><a class="qa1" href="https://www.google.com/maps/search/?api=1&query=Nefise+Y%C4%B1ld%C4%B1z+%C4%B0%C5%9F+Merkezi+%C4%B0zmit" data-set="maps-href" target="_blank" rel="noopener"><i><svg viewBox="0 0 24 24"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg></i><b>Ofisimize gelin</b><span data-set="address">Körfez Mh. Salim Dervişoğlu Cd. No:25, Nefise Yıldız İş Merkezi Kat:2 Daire:3, İzmit / Kocaeli</span></a></div>
  <div class="cgrid">
    <form class="box cform" id="qf" novalidate>
      <h2>Bize yazın</h2>
      <p class="lede">Kısaca ihtiyacınızı yazın, en geç bir iş günü içinde dönüş yapalım.</p>
      <p class="pkt" id="pkt" hidden></p>
      <div class="f2"><label class="fl"><span>Adınız ve firmanız</span><input type="text" id="ad" autocomplete="name"></label><label class="fl"><span>Telefon</span><input type="tel" id="tel" autocomplete="tel" required></label></div>
      <label class="fl"><span>E-posta <small>(isteğe bağlı)</small></span><input type="email" id="mail" autocomplete="email"></label>
      <label class="fl"><span>İlgilendiğiniz hizmet</span><select id="svc"><option value="">Seçin (isteğe bağlı)</option></select></label>
      <label class="fl"><span>Mesajınız</span><textarea id="not" rows="4"></textarea></label>
      <input type="text" name="website" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
      <button type="submit" class="btn wide" id="send">Gönder</button>
      <p class="msg" id="msg" aria-live="polite"></p>
    </form>
    <aside class="cside">
      <div class="box"><h3>Çalışma saatleri</h3><p>Hafta içi 09.00 – 18.00</p><p>Cumartesi randevuyla</p></div>
      <a class="box rlink" href="#randevu" id="rlink" hidden><h3>Online görüşme ayarlayın</h3><p>Takvimden size uygun saati seçin, ücretsiz ön görüşmede konuşalım.</p><span>Randevu al →</span></a>
      <a class="box rlink" href="paketler.html#olustur"><h3>Ne istediğinizi biliyor musunuz?</h3><p>Hizmetleri ve adetleri seçerek kendi paketinizi oluşturun.</p><span>Paket oluştur →</span></a>
    </aside>
  </div>
</div></section>
<section class="band rdv" id="randevu" hidden><div class="wrap">
  <div class="sh2"><div><h2>Online görüşme randevusu</h2><p class="lede">Size uygun gün ve saati seçin; ücretsiz ön görüşmede markanızı ve hedeflerinizi konuşalım.</p></div></div>
  <div class="rbox box" id="rbox"></div>
</div></section>
<section class="band soft"><div class="wrap">
  <h2 class="center">Sık sorulan sorular</h2>
  <div class="fq" id="fq"></div>
</div></section>'''

for fn,t,b in [('index.html','Blue Creative Agency',index),('hakkimizda.html','Biz kimiz · Blue Creative Agency',hak),('hizmetler.html','Hizmetler · Blue Creative Agency',hiz),('paketler.html','Paketler · Blue Creative Agency',pak),('iletisim.html','İletişim · Blue Creative Agency',ilet)]:
    open(D+fn,'w',encoding='utf8').write(page(fn,t,b))
print('built')

import annotate
annotate.main()
