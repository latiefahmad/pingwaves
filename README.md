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

Repo: <https://github.com/latiefahmad/pingwaves>

**Opsi A — Cloudflare Pages via GitHub (disarankan, auto-deploy tiap push)**
1. Dashboard Cloudflare → Workers & Pages → Create → Pages → Connect to Git.
2. Pilih repo `latiefahmad/pingwaves`, production branch: `main`.
3. Framework preset: **None**, Build command: *(kosongkan)*, Build output directory: `/`.
4. Save and Deploy → situs live di `pingwaves.pages.dev`.
5. Tab **Custom domains** → Set up a custom domain → `pingwaves.ai.id` (zona domain harus berada di akun Cloudflare yang sama; Cloudflare akan membuatkan record DNS-nya).

Deploy manual alternatif (butuh login): `npx wrangler@4.77.0 login` lalu `npx wrangler@4.77.0 pages deploy . --project-name pingwaves --branch main`.
Catatan: Wrangler terbaru (4.173+) butuh Node ≥ 22.19; di Node 22.17 pakai `wrangler@4.77.0` seperti di atas.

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
