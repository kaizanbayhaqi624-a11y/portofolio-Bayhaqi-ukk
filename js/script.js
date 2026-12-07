/* =========================================================
   Portofolio Bayhaqi Abdullah Kaizan - JavaScript Vanilla
   ========================================================= */
'use strict';

/* ---------------------------------------------------------
   1. PENGATURAN (EDIT BAGIAN INI)
   --------------------------------------------------------- */
const CONFIG = {
  email: 'kaizanbayhaqi624@gmail.com',
  github: 'https://github.com/kaizanbayhaqi624-a11y',
  instagram: 'https://www.instagram.com/haqq_zzz',
  instagramHandle: '@haqq_zzz',
  // Opsional: alamat form Formspree (contoh 'https://formspree.io/f/xxxxxxx').
  // Ini BUKAN rahasia, aman ditaruh di sini. Jika kosong, formulir memakai aplikasi email (mailto).
  formEndpoint: 'https://formspree.io/f/xaejypkq'
};

/* ---------------------------------------------------------
   2. DATA PROYEK (tambah proyek baru dengan menyalin satu blok { ... })
   category: 'Web' atau 'Networking' (boleh membuat kategori baru)
   live / source: isi tautan; kosongkan ('') jika belum ada -> tombol nonaktif
   --------------------------------------------------------- */
const PROJECTS = [
  {
    title: 'HaqzzTronik - Aplikasi Kasir Web',
    category: 'Web',
    image: 'assets/images/projects/haqzztronik.png',
    short: 'Aplikasi kasir berbasis web untuk toko komputer dan perangkat jaringan.',
    description: 'HaqzzTronik adalah aplikasi kasir sederhana berbasis web untuk toko komputer dan jaringan. Pengguna mengisi nama pembeli, memilih produk dari katalog, mengatur jumlah, lalu menghitung total pembayaran.',
    details: [
      'Katalog produk komputer dan jaringan beserta harga',
      'Tombol tambah/kurang jumlah sebelum masuk keranjang',
      'Keranjang belanja dan tombol hitung total pembayaran',
      'Tampilan gelap bergaya teknologi'
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: '',    // isi tautan GitHub Pages proyek ini jika sudah dipublikasikan
    source: ''   // isi tautan repository proyek ini
  },
  {
    title: 'Konfigurasi Routing Dynamic & VLAN',
    category: 'Networking',
    image: 'assets/images/projects/routing-dynamic.png',
    short: 'Simulasi jaringan di Cisco Packet Tracer dengan 3 router, switch, dan VLAN.',
    description: 'Tugas konfigurasi routing dinamis pada Cisco Packet Tracer. Topologi terdiri dari tiga router yang saling terhubung, satu switch 2960-24TT dengan VLAN 10 dan VLAN 20, serta empat PC. Pengujian konektivitas menggunakan ping (ICMP) antar PC dan berstatus Successful.',
    details: [
      '3 router (Router0, Router1, Router2) saling terhubung',
      'Switch 2960-24TT dengan pembagian VLAN 10 dan VLAN 20',
      '4 PC sebagai perangkat pengujian',
      'Uji koneksi ICMP antar PC berhasil (Successful)'
    ],
    tech: ['Cisco Packet Tracer', 'Routing Dynamic', 'VLAN'],
    live: '',
    source: ''
  }
];

/* ---------------------------------------------------------
   3. DATA SERTIFIKAT (tambah sertifikat baru dengan menyalin satu blok)
   --------------------------------------------------------- */
const CERTIFICATES = [
  {
    title: 'Sertifikat Kompetensi - Teknik Komputer dan Jaringan (KKNI Level II)',
    issuer: 'SMKN 1 Kota Blitar bersama CV. Fia Sejahtera Abadi',
    year: '2026',
    note: 'Predikat: Kompeten',
    image: 'assets/images/certificates/sertifikat-kkni-tkj.jpg'
  }
];

/* ---------------------------------------------------------
   Helper
   --------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function escapeHTML(str) {
  const d = document.createElement('div');
  d.textContent = str == null ? '' : String(str);
  return d.innerHTML;
}
function slug(str) { return String(str).toLowerCase().replace(/[^a-z0-9]+/g, '-'); }

/* ---------------------------------------------------------
   Toast notifikasi
   --------------------------------------------------------- */
function showToast(message, type = 'success') {
  const el = $('#appToast');
  const icons = { success: 'bi-check-circle-fill', error: 'bi-x-circle-fill', info: 'bi-info-circle-fill' };
  el.classList.remove('t-success', 't-error', 't-info');
  el.classList.add('t-' + type);
  $('#toastIcon').className = 'bi ' + (icons[type] || icons.info);
  $('#toastText').textContent = message;
  bootstrap.Toast.getOrCreateInstance(el, { delay: 4500 }).show();
}

/* ---------------------------------------------------------
   Dark / Light mode (disimpan di localStorage)
   --------------------------------------------------------- */
function initTheme() {
  const root = document.documentElement;
  $('#themeToggle').addEventListener('click', () => {
    const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-bs-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) { /* abaikan */ }
    document.querySelector('meta[name="theme-color"]').setAttribute('content', next === 'dark' ? '#0a1330' : '#f4f7ff');
  });
}

/* ---------------------------------------------------------
   Tautan dari CONFIG (email, GitHub, Instagram)
   --------------------------------------------------------- */
function initLinks() {
  $$('[data-link="email"]').forEach(a => { a.href = 'mailto:' + CONFIG.email; });
  $$('[data-link="github"]').forEach(a => { a.href = CONFIG.github; });
  $$('[data-link="instagram"]').forEach(a => {
    if (CONFIG.instagram) { a.href = CONFIG.instagram; }
    else { a.href = '#contact'; a.removeAttribute('target'); }
  });
  $('#emailText').textContent = CONFIG.email;
  $('#igText').textContent = CONFIG.instagramHandle;

  $('#copyEmail').addEventListener('click', async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONFIG.email);
      } else {
        const t = document.createElement('textarea');
        t.value = CONFIG.email; t.style.position = 'fixed'; t.style.opacity = '0';
        document.body.appendChild(t); t.select();
        const ok = document.execCommand('copy');
        t.remove();
        if (!ok) throw new Error('copy gagal');
      }
      showToast('Alamat email berhasil disalin.', 'success');
    } catch (e) {
      showToast('Gagal menyalin. Salin manual: ' + CONFIG.email, 'error');
    }
  });
}

/* ---------------------------------------------------------
   Proyek: render, filter, modal
   --------------------------------------------------------- */
function linkButton(href, icon, label, primary) {
  if (!href) return `<span class="btn-sm-pill disabled" aria-disabled="true"><i class="bi ${icon}"></i>${label} (belum tersedia)</span>`;
  return `<a class="btn-sm-pill ${primary ? 'primary' : ''}" href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer"><i class="bi ${icon}"></i>${label}</a>`;
}

function renderProjects() {
  const grid = $('#projectGrid');
  const filters = $('#projectFilters');
  const cats = ['Semua', ...new Set(PROJECTS.map(p => p.category))];

  filters.innerHTML = cats.map((c, i) =>
    `<button type="button" class="filter-btn ${i === 0 ? 'active' : ''}" data-filter="${escapeHTML(c)}" aria-pressed="${i === 0}">${escapeHTML(c)}</button>`).join('');

  grid.innerHTML = PROJECTS.map((p, i) => `
    <div class="col-md-6 col-lg-4 project-item reveal visible" data-cat="${escapeHTML(p.category)}">
      <article class="project-card">
        <button type="button" class="project-thumb" data-project="${i}" aria-label="Lihat detail ${escapeHTML(p.title)}">
          <img src="${escapeHTML(p.image)}" alt="Pratinjau proyek ${escapeHTML(p.title)}" loading="lazy">
          <span class="badge-cat">${escapeHTML(p.category)}</span>
        </button>
        <div class="project-body">
          <h3>${escapeHTML(p.title)}</h3>
          <p>${escapeHTML(p.short)}</p>
          <div class="d-flex flex-wrap gap-2">${p.tech.map(t => `<span class="tech-badge">${escapeHTML(t)}</span>`).join('')}</div>
          <div class="project-actions">
            <button type="button" class="btn-sm-pill primary" data-project="${i}"><i class="bi bi-eye"></i>Detail</button>
            ${linkButton(p.live, 'bi-box-arrow-up-right', 'Live Demo', false)}
            ${linkButton(p.source, 'bi-github', 'Source Code', false)}
          </div>
        </div>
      </article>
    </div>`).join('');

  // Filter
  filters.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    $$('.filter-btn', filters).forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn); });
    const f = btn.dataset.filter;
    $$('.project-item', grid).forEach(item => item.classList.toggle('hide', f !== 'Semua' && item.dataset.cat !== f));
  });

  // Modal detail
  const modalEl = $('#projectModal');
  const modal = new bootstrap.Modal(modalEl);
  grid.addEventListener('click', e => {
    const trigger = e.target.closest('[data-project]');
    if (!trigger) return;
    const p = PROJECTS[Number(trigger.dataset.project)];
    $('#projectModalTitle').textContent = p.title;
    const img = $('#pmImg'); img.src = p.image; img.alt = 'Pratinjau proyek ' + p.title;
    $('#pmDesc').textContent = p.description;
    $('#pmDetails').innerHTML = (p.details || []).map(d => `<li>${escapeHTML(d)}</li>`).join('');
    $('#pmTech').innerHTML = p.tech.map(t => `<span class="tech-badge">${escapeHTML(t)}</span>`).join('');
    $('#pmLinks').innerHTML = linkButton(p.live, 'bi-box-arrow-up-right', 'Live Demo', true) + linkButton(p.source, 'bi-github', 'Source Code', false);
    modal.show();
  });
}

/* ---------------------------------------------------------
   Sertifikat: render + lightbox (modal)
   --------------------------------------------------------- */
function renderCertificates() {
  const grid = $('#certGrid');
  grid.innerHTML = CERTIFICATES.map((c, i) => `
    <div class="col-md-8 col-lg-5 reveal visible">
      <article class="cert-card">
        <button type="button" class="cert-thumb" data-cert="${i}" aria-label="Perbesar ${escapeHTML(c.title)}">
          <img src="${escapeHTML(c.image)}" alt="Sertifikat: ${escapeHTML(c.title)}" loading="lazy">
          <span class="zoom"><i class="bi bi-arrows-fullscreen"></i></span>
        </button>
        <div class="cert-body">
          <h3>${escapeHTML(c.title)}</h3>
          <p><i class="bi bi-building me-1"></i>${escapeHTML(c.issuer)}</p>
          <p><i class="bi bi-calendar3 me-1"></i>${escapeHTML(c.year)}${c.note ? ' &bull; ' + escapeHTML(c.note) : ''}</p>
          <button type="button" class="btn-sm-pill primary mt-2" data-cert="${i}"><i class="bi bi-zoom-in"></i>Lihat Sertifikat</button>
        </div>
      </article>
    </div>`).join('');

  const modal = new bootstrap.Modal($('#certModal'));
  grid.addEventListener('click', e => {
    const t = e.target.closest('[data-cert]');
    if (!t) return;
    const c = CERTIFICATES[Number(t.dataset.cert)];
    $('#certModalTitle').textContent = c.title;
    const img = $('#cmImg'); img.src = c.image; img.alt = 'Sertifikat: ' + c.title;
    modal.show();
  });
}

/* ---------------------------------------------------------
   Navbar: efek scroll, menu aktif, tutup menu mobile
   --------------------------------------------------------- */
function initNavbar() {
  const nav = $('#navbar');
  const links = $$('.site-nav .nav-link');
  const collapseEl = $('#navMenu');
  const collapse = bootstrap.Collapse.getOrCreateInstance(collapseEl, { toggle: false });

  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Tutup menu mobile saat link diklik
  links.forEach(l => l.addEventListener('click', () => { if (collapseEl.classList.contains('show')) collapse.hide(); }));

  // Menu aktif sesuai posisi halaman
  const sections = $$('main section[id]');
  const setActive = () => {
    const y = window.scrollY + 140;
    let current = sections[0].id;
    sections.forEach(s => { if (s.offsetTop <= y) current = s.id; });
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) current = sections[sections.length - 1].id;
    links.forEach(l => {
      const on = l.getAttribute('href') === '#' + current;
      l.classList.toggle('active', on);
      if (on) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
    });
  };
  setActive();
  window.addEventListener('scroll', setActive, { passive: true });
  window.addEventListener('resize', setActive);
}

/* ---------------------------------------------------------
   Scroll reveal
   --------------------------------------------------------- */
function initReveal() {
  const items = $$('.reveal:not(.visible)');
  if (reduceMotion || !('IntersectionObserver' in window)) { items.forEach(i => i.classList.add('visible')); return; }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); obs.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(i => io.observe(i));
}

/* ---------------------------------------------------------
   Back to top
   --------------------------------------------------------- */
function initBackToTop() {
  const btn = $('#backToTop');
  const toggle = () => btn.classList.toggle('show', window.scrollY > 500);
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
}

/* ---------------------------------------------------------
   Formulir kontak: validasi + pengiriman
   --------------------------------------------------------- */
function initContactForm() {
  const form = $('#contactForm');
  const fields = ['name', 'email', 'message'].map(id => $('#' + id));
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validate(field) {
    const v = field.value.trim();
    let ok = true;
    if (field.id === 'name') ok = v.length >= 3;
    if (field.id === 'email') ok = emailRe.test(v);
    if (field.id === 'message') ok = v.length >= 10;
    field.classList.toggle('is-invalid', !ok);
    field.classList.toggle('is-valid', ok);
    return ok;
  }
  fields.forEach(f => {
    f.addEventListener('blur', () => validate(f));
    f.addEventListener('input', () => { if (f.classList.contains('is-invalid') || f.classList.contains('is-valid')) validate(f); });
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const results = fields.map(validate);
    if (results.includes(false)) {
      showToast('Periksa kembali isian formulir.', 'error');
      fields[results.indexOf(false)].focus();
      return;
    }
    const data = { name: $('#name').value.trim(), email: $('#email').value.trim(), message: $('#message').value.trim() };
    const btn = $('button[type="submit"]', form);

    if (CONFIG.formEndpoint) {
      // Mode layanan pihak ketiga (misalnya Formspree)
      btn.disabled = true;
      try {
        const res = await fetch(CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        showToast('Pesan berhasil dikirim. Terima kasih!', 'success');
        form.reset(); fields.forEach(f => f.classList.remove('is-valid', 'is-invalid'));
      } catch (err) {
        showToast('Pesan gagal dikirim. Coba lagi atau kirim lewat email langsung.', 'error');
      } finally { btn.disabled = false; }
    } else {
      // Fallback jujur: membuka aplikasi email (tidak mengklaim pesan sudah terkirim)
      const subject = encodeURIComponent('Pesan dari portofolio: ' + data.name);
      const body = encodeURIComponent(data.message + '\n\nNama: ' + data.name + '\nEmail: ' + data.email);
      window.location.href = 'mailto:' + CONFIG.email + '?subject=' + subject + '&body=' + body;
      showToast('Aplikasi email dibuka. Tekan Kirim di aplikasi email untuk mengirim pesan.', 'info');
    }
  });
}

/* ---------------------------------------------------------
   Loading screen (1,5 detik)
   --------------------------------------------------------- */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) { document.body.classList.remove('is-loading'); return; }
  const bar = document.getElementById('loaderBar');
  const pct = document.getElementById('loaderPct');
  const status = document.getElementById('loaderStatus');
  const DURATION = 4000;
  const steps = [
    [0, 'Memulai sistem...'],
    [30, 'Mengonfigurasi routing...'],
    [60, 'Ping 192.168.10.1 ... reply'],
    [90, 'Menghubungkan antarmuka...'],
    [100, 'Connected']
  ];
  const t0 = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - t0) / DURATION);
    const v = Math.round(p * 100);
    bar.style.width = v + '%';
    pct.textContent = v + '%';
    for (let i = steps.length - 1; i >= 0; i--) { if (v >= steps[i][0]) { status.textContent = steps[i][1]; break; } }
    if (p < 1) { requestAnimationFrame(tick); }
    else {
      loader.classList.add('done');
      document.body.classList.remove('is-loading');
      setTimeout(() => loader.remove(), 800);
    }
  }
  requestAnimationFrame(tick);
}

/* ---------------------------------------------------------
   Inisialisasi
   --------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  $('#year').textContent = new Date().getFullYear();
  initTheme();
  initLinks();
  renderProjects();
  renderCertificates();
  initNavbar();
  initReveal();
  initBackToTop();
  initContactForm();
});
