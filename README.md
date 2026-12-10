# Blue Creative Agency web sitesi

Kıyı Reklamcılık markası Blue Creative Agency'nin kurumsal web sitesi. Derleme adımı olmayan, sade HTML/CSS/JS bir sitedir.

## Klasör yapısı

- `public/` – yayına giden dosyalar
  - `index.html`, `hakkimizda.html`, `hizmetler.html`, `paketler.html`, `iletisim.html`
  - `site.css` – tüm stiller
  - `site.js` – hizmet detayları, paketler, paket oluşturucu, teklif formu
  - `img/` – logo, referans logoları ve görseller
- `wrangler.jsonc` – Cloudflare Workers ayarı (statik dosyalar `public/` klasöründen sunulur)

## Cloudflare'de yayına alma

1. Cloudflare panelinde **Workers & Pages → Create → Import a repository** ile bu repoyu seçin.
2. Build komutu boş kalabilir; deploy komutu `npx wrangler deploy`.
3. Her `main` push'unda site otomatik güncellenir.

## Yerelde açma

`public/index.html` dosyasını tarayıcıda açmanız yeterli ya da `npx wrangler dev` çalıştırın.
