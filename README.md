# Blue Creative Agency web sitesi ve yönetim paneli

Kıyı Reklamcılık markası Blue Creative Agency'nin kurumsal web sitesi ve yönetim paneli.
Cloudflare Workers üzerinde çalışır; veriler Cloudflare D1 veritabanında tutulur. Ücretsiz plan yeterlidir.

## Yayına alma (bir kez)

1. Cloudflare panelinde **Workers & Pages → Create → Import a repository** ile bu repoyu seçin.
2. Build komutunu boş bırakın; deploy komutu `npx wrangler deploy` kalsın. **Deploy**'a basın.
3. İlk yayında veritabanı (`bca-web-db`) otomatik oluşturulur, tablolar ve mevcut site içeriği ilk ziyarette yüklenir.
4. `https://<site-adresi>/panel/` adresine gidin ve ilk yönetici hesabını oluşturun. Sitenin en altındaki **Panel girişi** bağlantısı da buraya götürür.
5. Panelde **Site ayarları** bölümünden bildirim e-postasını ve Resend API anahtarını girin.

Sonrasında `main` dalına yapılan her değişiklik siteyi otomatik günceller.

## Panelde neler var?

- **Gösterge:** yeni talepler, yaklaşan randevular, haftalık ziyaretçi
- **Talepler (mini CRM):** teklif formu, paket oluşturucu, hızlı iletişim ve randevu talepleri; durum ve not takibi
- **Randevular:** online görüşme randevuları ve takvim ayarları (çalışma günleri, saatler, kapalı günler)
- **Ziyaretçiler:** çerezsiz ziyaret istatistikleri, en çok bakılan sayfalar, gelinen siteler
- **İçerik:** tüm sayfa metinleri ve görseller, hizmetler, paketler, referanslar, slaytlar, SSS, medya kütüphanesi
- **Pazarlama:** Instagram paylaşımları (seçerek gösterme), YouTube videoları, sosyal medya linkleri, SEO
- **Yönetim:** iletişim bilgileri, e-posta bildirimleri, kullanıcılar (Yönetici / Editör), şifre değişikliği

## Klasör yapısı

- `public/` – site dosyaları ve `public/panel/` yönetim paneli
- `src/worker.js` – API, oturum, veritabanı, sayfalara panel içeriğini işleyen kısım
- `src/content.json` – düzenlenebilir metin ve görsellerin varsayılanları (otomatik üretilir)
- `src/seed.json` – ilk kurulumda veritabanına yüklenen hizmet, paket, referans ve SSS verisi
- `tools/build.py` – sayfaları yeniden üretir (`python3 tools/build.py`, BeautifulSoup gerekir)

## Yerelde çalıştırma

```
npm install
npx wrangler dev
```
Ardından http://localhost:8787 ve http://localhost:8787/panel/ adreslerini açın.

## Notlar

- Sayfa metinleri panelde anahtarlarıyla saklanır. `tools/build.py` ile sayfa yapısı değiştirilirse bazı metin anahtarları kayabilir; panelden kontrol edin.
- Panelden yüklenen görseller veritabanında tutulur (görsel başına en fazla 1,9 MB; panel görselleri otomatik küçültür).
- Instagram ve YouTube içerikleri 6 saatte bir otomatik yenilenir.


## Demo hesabı

Panel giriş ekranında bir **Demo hesabıyla giriş yap** düğmesi vardır.

- E-posta: `demo@bluecreativeagency.com`
- Şifre: `demo1234`

Demo hesabıyla panelin tamamı gezilebilir ama hiçbir değişiklik kaydedilmez. Gerçek talepler, randevular ve kullanıcılar yerine örnek veriler gösterilir. Yönetici, **Site ayarları > Demo hesabı** bölümünden demoyu kapatabilir.
