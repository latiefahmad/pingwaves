// PingWaves landing — interaksi ringan tanpa framework
const $ = (s, c = document) => c.querySelector(s);

// Tahun otomatis
$('#year').textContent = new Date().getFullYear();

// Header shadow saat scroll
const header = $('.header');
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 10), { passive: true });

// Menu mobile
const burger = $('#burger'), nav = $('#nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Search bar: lompat ke bagian yang cocok
const searchBar = $('#searchBar');
$('#searchBtn').addEventListener('click', () => {
  searchBar.classList.toggle('open');
  if (searchBar.classList.contains('open')) $('#searchInput').focus();
});
searchBar.addEventListener('submit', e => {
  e.preventDefault();
  const q = $('#searchInput').value.toLowerCase().trim();
  if (!q) return;
  const targets = [['harga', 'harga|price|biaya'], ['fitur', 'fitur|fitur|channel|whatsapp'], ['demo', 'demo|coba'], ['faq', 'faq|tanya']];
  const hit = targets.find(([, re]) => new RegExp(re).test(q));
  document.querySelector(hit ? hit[0] : 'fitur')?.scrollIntoView({ behavior: 'smooth' });
});

// Nav aktif mengikuti scroll
const sections = ['beranda', 'fitur', 'cara-kerja', 'harga', 'faq', 'kontak'].map(id => document.getElementById(id)).filter(Boolean);
const navLinks = nav.querySelectorAll('a');
sections.forEach(s => {
  new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' }).observe(s);
});

// Reveal saat terlihat
const revealObs = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('visible'); revealObs.unobserve(en.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// Animasi angka statistik
const countObs = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, target = +el.dataset.count, t0 = performance.now();
  (function tick(t) {
    const p = Math.min((t - t0) / 1200, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('id-ID');
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
  countObs.unobserve(el);
}), { threshold: .5 });
document.querySelectorAll('[data-count]').forEach(el => countObs.observe(el));

/* ===== Demo chat ===== */
const chatBody = $('#chatBody'), chatForm = $('#chatForm'), chatText = $('#chatText');

function addMsg(text, who = 'bot') {
  const d = document.createElement('div');
  d.className = 'msg ' + who;
  d.textContent = text;
  chatBody.appendChild(d);
  chatBody.scrollTop = chatBody.scrollHeight;
  return d;
}
function botAnswer(q) {
  const t = q.toLowerCase();
  if (/harga|biaya|price|berapa|bayar/.test(t)) return 'Paket kami mulai Rp149rb/bulan (Starter), Rp399rb/bulan (Bisnis, paling laris), hingga Rp999rb/bulan (Pro). Lihat bagian Harga di halaman ini ya 👇';
  if (/fitur|bisa apa|fungsi/.test(t)) return 'PingWaves bisa membalas otomatis 24/7, terhubung ke WhatsApp/Telegram/website, belajar dari katalog & FAQ Anda, plus serah terima mulus ke tim manusia. Cek bagian Fitur untuk lengkapnya!';
  if (/whatsapp|wa\b|telegram|channel|integrasi/.test(t)) return 'Bisa banget! Kami mendukung WhatsApp Business, Telegram, Instagram DM, dan widget chat website — semua dari satu dashboard. Paket Bisnis mendukung 3 channel sekaligus.';
  if (/manusia|cs|admin|operator|telepon|kontak/.test(t)) return 'Siap, saya teruskan ke tim kami ya. Untuk konsultasi gratis, email hello@pingwaves.ai.id — kami balas di jam kerja, maksimal 1×24 jam. 🙏';
  if (/halo|hai|hello|pagi|siang|malam|assalamualaikum/.test(t)) return 'Halo! 👋 Saya bot demo PingWaves. Tanya saya soal harga, fitur, atau integrasi WhatsApp ya.';
  if (/pasang|coding|install|sulit|mudah/.test(t)) return 'Tenang, tidak perlu coding sama sekali. Biasanya online dalam ±10 menit. Untuk paket Bisnis & Pro, pemasangan pertama kami bantu gratis.';
  return 'Pertanyaan bagus! Ini demo, jadi jawaban saya terbatas. Di versi aslinya, saya belajar dari katalog & FAQ bisnis Anda sendiri — coba tanya soal “harga”, “fitur”, atau “WhatsApp”.';
}
function sendUser(text) {
  if (!text.trim()) return;
  addMsg(text, 'user');
  const typing = addMsg('Bot sedang mengetik…', 'bot typing');
  setTimeout(() => { typing.remove(); addMsg(botAnswer(text)); }, 650);
}
chatForm.addEventListener('submit', e => { e.preventDefault(); sendUser(chatText.value); chatText.value = ''; });
$('#chatChips').addEventListener('click', e => { if (e.target.tagName === 'BUTTON') sendUser(e.target.textContent); });
addMsg('Halo! 👋 Saya asisten demo PingWaves. Ada yang bisa saya bantu? Coba klik tombol cepat di bawah atau ketik pertanyaan Anda.');
