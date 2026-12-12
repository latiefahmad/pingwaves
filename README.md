# PingWaves — Landing Page (`pingwaves.ai.id`)

One-page landing page statis terinspirasi `chatbot-landing-page.jpg`:
hero gelap ungu-navy, aksen cyan, ilustrasi HP + robot chatbot dengan
bubble chat cyan/magenta/oranye, pola hexagon menyala, dan nav tengah
(Home · Fitur · Cara Kerja · Harga · FAQ · Kontak + Search).

## Logo PingWaves

- `assets/logo.svg` — logo utama (ikon + wordmark dipakai di HTML)
- `assets/favicon.svg` — favicon tab browser
- Konsep ikon: **ping signal** (lingkaran sinyal dari satu titik) +
  **sound waves** — permainan kata *Ping + Waves*, gradasi ungu → cyan.

Wordmark di header/footer: **Ping** (putih) **Waves** (cyan), subteks `pingwaves.ai.id`.

## Struktur file

```
pingwaves/
├── index.html        # seluruh halaman (hero, fitur, harga, FAQ, demo chat)
├── style.css
├── script.js         # menu mobile, search, demo chat bot, animasi statistik
└── assets/
    ├── logo.svg
    └── favicon.svg
```

Tidak ada build step / dependency. Cukup upload isi folder ini ke hosting.

## Deploy ke pingwaves.ai.id

**Opsi A — Cloudflare Pages (gratis, HTTPS otomatis)**
1. Dashboard Cloudflare → Workers & Pages → Create → Pages → Upload assets.
2. Upload seluruh isi folder ini.
3. Custom domains → tambahkan `pingwaves.ai.id`, buat DNS record sesuai instruksi.

**Opsi B — Hosting biasa (cPanel/hPanel)**
1. Zip isi folder ini (jangan zip foldernya).
2. Upload & ekstrak ke `public_html/` domain `pingwaves.ai.id`.
3. Aktifkan SSL (Let's Encrypt) dari panel hosting.

**Opsi C — Netlify/Vercel:** drag-and-drop folder ini, lalu sambungkan domain.

## Kustomisasi cepat

- Harga & paket: bagian `#harga` di `index.html`.
- Jawaban demo bot: fungsi `botAnswer()` di `script.js`.
- Email kontak: ganti `hello@pingwaves.ai.id` bila perlu (ada di CTA, footer, dan jawaban bot).
- Nomor WhatsApp asli: tautkan ikon WA di hero/footer ke `https://wa.me/62xxxxxxxxxx`.

## Preview lokal

Buka `index.html` langsung di browser, atau:

```
npx serve .
```
