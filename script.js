/**
 * ==========================================================================
 * BAGIAN KONFIGURASI — MUDAH DIEDIT (UBAH SEMUA TEKS, FOTO, SURAT & LAGU DI SINI)
 * ==========================================================================
 * Cukup ganti isi teks di dalam tanda kutip ("...") sesuai keinginan Anda.
 * Pastikan nama file foto di assets/images/ dan lagu di assets/audio/ cocok
 * dengan nilai `src` di bawah ini.
 */
const CONFIG = {
  // Pengaturan umum & layar pembuka
  umum: {
    judulWebsite: 'Selamat Ulang Tahun, Repa & Panya',
    brandHeader: 'November Duo',
    eyebrowPembuka: 'Sebuah hadiah kecil untuk dua sahabat tersayang',
    judulPembuka: 'Repa & Panya',
    subjudulPembuka:
      'Dua jiwa hangat yang lahir berdekatan di bulan November. Tekan tombol di bawah untuk membuka ucapan, kue ulang tahun, galeri kenangan, dan surat spesial.',
    teksTombolMulai: 'Buka Hadiah Ulang Tahun',
    judulHeroKeduanya: 'Selamat Ulang Tahun, Repa & Panya',
    subjudulHeroKeduanya:
      'Dua sahabat, dua warna favorit, dan satu ikatan yang selalu hangat. Pilih ruang masing-masing di atas atau nikmati seluruh perayaan bersama di halaman ini.',
    footerScript: 'Selamanya bersahabat, dua bintang November',
    footerCopy:
      'Dibuat dengan penuh kehangatan untuk Repa (25 November 2007) & Panya (28 November 2007).'
  },

  // Data profil, ucapan, dan 5 foto untuk REPA (Tema Coklat)
  repa: {
    nama: 'Repa',
    inisial: 'R',
    tanggalLahirISO: '2007-11-25', // Format YYYY-MM-DD (dipakai hitung umur otomatis)
    tanggalTampil: '25 November 2007',
    tagline: 'berenergi riang, hangat, dan selalu menenangkan',
    ucapanSingkat:
      'Terimakasih atas segala kebaikan dan kehadiranmu yang berarti. Semoga setiap langkahmu selalu diberkahi dan dikelilingi orang-orang yang tulus menyayangimu.',
    ucapanUtama:
      'Selamat ulang tahun, Repaa.\n\nSemoga di usia yang baru ini, kamu selalu punya banyak alasan untuk tersenyum dan tertawa. Tetap jadi Repa yang ceria, penuh energi, dan selalu bisa membawa suasana jadi lebih menyenangkan dengan tingkah lucumu. Semoga semua hal baik yang kamu harapkan satu per satu bisa terwujud. Jangan pernah kehilangan sisi ceria yang membuat kehadiranmu selalu terasa berbeda. Wishing you endless happiness and beautiful moments ahead. Have the best year!.',
    // 5 foto Repa (letakkan di assets/images/repa-1.jpg s/d repa-5.jpg)
    foto: [
      { src: 'assets/images/repa-1.jpg' },
      { src: 'assets/images/repa-2.jpg' },
      { src: 'assets/images/repa-3.jpg' },
      { src: 'assets/images/repa-4.jpg' },
      { src: 'assets/images/repa-5.jpg' }
    ]
  },

  // Data profil, ucapan, dan 5 foto untuk PANYA (Tema Pink)
  panya: {
    nama: 'Panya',
    inisial: 'P',
    tanggalLahirISO: '2007-11-28', // Format YYYY-MM-DD (dipakai hitung umur otomatis)
    tanggalTampil: '28 November 2007',
    tagline: 'tenang, manis, dan selalu membawa keceriaan',
    ucapanSingkat:
      'Terima kasih selalu mebawa keceriaaan dan warna manis ke hari-hari kami. Semoga dunia selalu lembut padamu.',
    ucapanUtama:
      'Selamat ulang tahun, Panyakk.\n\nSemoga bertambahnya usia membawa lebih banyak kebahagiaan, ketenangan, dan hal-hal baik dalam hidupmu. Tetap jadi Panya yang sabar, kalem, dan punya kehangatan yang membuat orang-orang di sekitarmu merasa nyaman. Semoga segala kebaikan yang selama ini kamu berikan kepada orang lain juga kembali kepadamu dalam bentuk yang lebih indah. Semoga langkahmu selalu dimudahkan, harapanmu tercapai, dan hatimu selalu punya alasan untuk merasa bahagia. You deserve all the beautiful things life has to offer.',
    // 5 foto Panya (letakkan di assets/images/panya-1.jpg s/d panya-5.jpg)
    foto: [
      { src: 'assets/images/panya-1.jpg' },
      { src: 'assets/images/panya-2.jpg' },
      { src: 'assets/images/panya-3.jpg' },
      { src: 'assets/images/panya-4.jpg' },
      { src: 'assets/images/panya-5.jpg' }
    ]
  },

  // Pengaturan kue ulang tahun & pesan setelah semua lilin ditiup
  kue: {
    jumlahLilin: 5,
    pesanHarapan: {
      both: 'Selamat ulang tahun, Repa & Panya! Semoga semua harapan baik tercapai dan persahabatan kalian selalu hangat selamanya.',
      repa: 'Selamat ulang tahun, Repa! Semoga semua harapan baik tercapai dan harimu selalu hangat penuh berkah.',
      panya: 'Selamat ulang tahun, Panya! Semoga semua harapan baik tercapai dan hidupmu selalu manis penuh senyuman.'
    },
    subPesan: 'Tetap sehat, selalu dikelilingi orang baik, dan jangan lupa terus bahagia bersama.'
  },

  // 4 Surat terpisah dari 2 teman: Raka & Renita (masing-masing 1 untuk Repa, 1 untuk Panya)
  // Saat mode Repa/Panya aktif, otomatis tampil 2 surat khusus untuknya.
  // Saat mode Keduanya aktif, tampil keempat suratnya.
  suratTeman: [
    {
      pengirim: 'Raka',
      inisial: 'R',
      target: 'repa',
      untuk: 'Untuk Repa',
      judul: 'Selamat ulang tahun, Repa',
      tanggal: '25 November',
      warnaSegel: '#a6683b',
      isi: [
        'Selamat habede yaa repa, panjang umur sehat selalu rezeki nya lancar jadi guru muda sukses doaa yangg terbaik buatt mu repp🤩🥳'
      ]
    },
    {
      pengirim: 'Renita',
      inisial: 'R',
      target: 'repa',
      untuk: 'Untuk Repa',
      judul: 'Doa terbaik buat Repa',
      tanggal: '25 November',
      warnaSegel: '#8f5b3a',
      isi: [
        'happy birthday repa my cinta kasih <3!!','Semoga di umur yang baru ini semakin banyak hal baik yang datang ke hidup kamu. semoga semua yang sedang kamu usahakan bisa tercapai, segala urusan dimudahkan & selalu dikelilingi orang orang yang tulus sayang sama kamu.',
        'Thank u for being u rep, aku harap kamu ga pernah kehilangan diri sendiri ditengah banyaknya hal yang kamu harus hadapi, aku beneran selalu berdoa supaya kamu selalu punya alasan buat percaya kalau hal hal baik pasti masih nunggu didepan. u deserve all the beautifull things this world has to offer, jangan lupa bahagia, jangan terlalu keras sama diri sendiri, n please stay the way u are 🫂💖. ',
        "Thank u for being a good friend, i'm genuinely happy to see u grow n work towards the things u want, semoga kamu selalu diberi kesehatan, kebahagiaan, dan kekuatan untuk melewati setiap proses nya. don't give up on urself. i'm rooting for u, always. 🤍"
      ]
    },
    {
      pengirim: 'Raka',
      inisial: 'R',
      target: 'panya',
      untuk: 'Untuk Panya',
      judul: 'Selamat ulang tahun, Panya',
      tanggal: '28 November',
      warnaSegel: '#c96b86',
      isi: [
        'Selamat ulang tahun panyak, panjang umur sehat selalu dilimpahkan rezeki sukses selaluu calon ahli gizi doa terbaik buat mu nyakk🥳🤩🥳🤩'
      ]
    },
    {
      pengirim: 'Renita',
      inisial: 'R',
      target: 'panya',
      untuk: 'Untuk Panya',
      judul: 'Doa manis buat Panya',
      tanggal: '28 November',
      warnaSegel: '#b45d79',
      isi: [
        'happy birthday my lovely panyak <3!!',
        'Semoga di umur yang baru ini, kamu selalu dijaga dalam keadaan apapun. semoga senantiasa dilimpahkan kesehatan, kebahagiaan, umur yang berkah, rezeki yang luas & kemudahan disetiap langkah yang kamu ambil.',
        'I hope u know that all the little things u do never go unnoticed nyak. kamu juga pantas mendapatkan perhatian, pengertian, dan kasih sayang yang selama ini kamu kasih ke orang lain. jangan sampai terlalu sibuk mastiin semua orang di sekitarmu baik baik aja sampai lupa perhatiin kebahagiaan mu sendiri ya. u deserve to be loved n appreciated just as much as u make other people feel loved n appreciated 🥹🫶🏻.', 'thank u for being such a thoughtful friend. i hope life gives u as much kindess as u have given to the people around u, keep being the thoughtful person u are nyak. wishing u nothing but the best, always 🤍🫂.'
      ]
    }
  ],

  // Daftar putar 3 lagu (letakkan file MP3 di assets/audio/lagu-1.mp3 s/d lagu-3.mp3)
  playlist: [
    {
      judul: 'Semua Aku Dirayakan',
      artis: 'Nadin Amizah',
      src: 'assets/audio/lagu-1.mp3'
    },
    {
      judul: 'Lilin Kecil',
      artis: 'Monica Christiana',
      src: 'assets/audio/lagu-2.mp3'
    },
    {
      judul: 'Tawa',
      artis: 'Nadin Amizah',
      src: 'assets/audio/lagu-3.mp3'
    }
  ]
};

/* ==========================================================================
   IKON SVG RINGAN UNTUK DEKORASI TEMA & PLACEHOLDER
   ========================================================================== */
const ICONS = {
  star: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor"><path d="M12 2l2.4 6.9L21 11.4l-6.6 2.5L12 21l-2.4-7.1L3 11.4l6.6-2.5L12 2z"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor"><path d="M12 1l1.8 7.2L21 10l-7.2 1.8L12 19l-1.8-7.2L3 10l7.2-1.8L12 1z"/></svg>',
  heart: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor"><path d="M12 21s-8-4.9-8-10.7C4 7.2 6.4 4.8 9.2 4.8c1.6 0 2.4.8 2.8 1.6.4-.8 1.2-1.6 2.8-1.6C17.6 4.8 20 7.2 20 10.3 20 16.1 12 21 12 21z"/></svg>',
  flower: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor"><circle cx="12" cy="7" r="3.4"/><circle cx="16.8" cy="10.4" r="3.4"/><circle cx="15" cy="16.1" r="3.4"/><circle cx="9" cy="16.1" r="3.4"/><circle cx="7.2" cy="10.4" r="3.4"/><circle cx="12" cy="12" r="2.2" fill="#FFF8F3"/></svg>',
  bow: '<svg viewBox="0 0 36 22" width="100%" height="100%" fill="currentColor"><path d="M18 11C12 3 2 4 4 12c1.5 5 8.5 3.5 14-1zm0 0c6-8 16-7 14 1-1.5 5-8.5 3.5-14-1z"/><path d="M16 12l-4 9 4-2 2-6zm4 0l4 9-4-2-2-6z" opacity=".8"/><circle cx="18" cy="11" r="2.6" fill="#FFF8F3"/></svg>',
  camera: '<svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>'
};

/* ==========================================================================
   STATE APLIKASI
   ========================================================================== */
const state = {
  theme: 'both', // 'both' | 'repa' | 'panya'
  showAllGalleriesOverride: false,
  candlesLit: [],
  wishTimer: null,
  loadedImages: new Set(),
  lightbox: { owner: 'repa', index: 0 },
  openedLetters: new Set(),
  activeLetterIndex: 0,
  audio: {
    index: 0,
    isPlaying: false,
    hasSourceLoaded: false,
    isSeeking: false,
    missingTracks: new Set()
  }
};

const prefersReducedMotion =
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==========================================================================
   HELPER UTILITAS
   ========================================================================== */
function $(id) {
  return document.getElementById(id);
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function hitungUmur(isoDate) {
  const parts = String(isoDate).split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return '';
  const [y, m, d] = parts;
  const now = new Date();
  let age = now.getFullYear() - y;
  const monthDiff = now.getMonth() + 1 - m;
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < d)) {
    age -= 1;
  }
  return age > 0 ? `${age} Tahun` : '';
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getFileName(path) {
  const chunks = String(path).split('/');
  return chunks[chunks.length - 1] || path;
}

function createPlaceholderSVG(owner, idx) {
  const label = owner === 'repa' ? 'REPA' : 'PANYA';
  const num = String(idx + 1).padStart(2, '0');
  const fileHint = escapeHtml(getFileName(CONFIG[owner].foto[idx].src));
  const icon = owner === 'repa' ? ICONS.star : ICONS.heart;
  return `
    <div class="polaroid-placeholder">
      <div style="width:28px;height:28px;opacity:0.45;">${icon}</div>
      ${ICONS.camera}
      <span class="placeholder-index">${label} · ${num}</span>
      <span class="placeholder-hint">Tambahkan ${fileHint}</span>
    </div>
  `;
}

/* ==========================================================================
   KONFETI RINGAN (HTML5 CANVAS)
   ========================================================================== */
const confetti = (() => {
  const canvas = $('confetti-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let particles = [];
  let rafId = null;

  const palettes = {
    both: ['#a6683b', '#d4a373', '#f2e0cb', '#c96b86', '#f2b5c6', '#fff5ee'],
    repa: ['#7e4a27', '#a6683b', '#c99362', '#e4c29c', '#f5e6d2', '#d6a46f'],
    panya: ['#b85874', '#d67c96', '#f1b3c5', '#fae0e8', '#e895ae', '#fff4f8']
  };

  function resize() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function launch(options = {}) {
    if (!canvas || !ctx || prefersReducedMotion) return;
    resize();

    const count = options.count || 75;
    const originX = options.originX ?? window.innerWidth * 0.5;
    const originY = options.originY ?? window.innerHeight * 0.35;
    const spread = options.spread || window.innerWidth * 0.65;
    const colors = palettes[options.theme || state.theme] || palettes.both;

    for (let i = 0; i < count; i++) {
      const angle = (Math.random() - 0.5) * Math.PI * 1.15 - Math.PI / 2;
      const speed = 3.2 + Math.random() * 6.8;
      particles.push({
        x: originX + (Math.random() - 0.5) * (options.fromTop ? spread : 60),
        y: options.fromTop ? -15 - Math.random() * 80 : originY,
        vx: options.fromTop ? (Math.random() - 0.5) * 2.2 : Math.cos(angle) * speed,
        vy: options.fromTop ? 1.8 + Math.random() * 3.2 : Math.sin(angle) * speed - 1.2,
        w: 6 + Math.random() * 7,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.2,
        color: colors[i % colors.length],
        shape: i % 4 === 0 ? 'circle' : 'rect',
        alpha: 1,
        life: 0,
        maxLife: 130 + Math.random() * 80
      });
    }

    if (!rafId) loop();
  }

  function loop() {
    if (!ctx) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter((p) => {
      p.life += 1;
      p.vy += 0.095; // gravitasi lembut
      p.vx *= 0.992;
      p.x += p.vx + Math.sin(p.life * 0.08) * 0.45;
      p.y += p.vy;
      p.rot += p.vrot;
      if (p.life > p.maxLife * 0.68) {
        p.alpha = Math.max(0, 1 - (p.life - p.maxLife * 0.68) / (p.maxLife * 0.32));
      }
      if (p.alpha <= 0 || p.y > window.innerHeight + 40) return false;

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.h * 0.65, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
      return true;
    });

    if (particles.length > 0) {
      rafId = requestAnimationFrame(loop);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      rafId = null;
    }
  }

  window.addEventListener('resize', () => {
    if (particles.length > 0) resize();
  });

  return { launch };
})();

/* ==========================================================================
   DEKORASI AMBIENT (MOTIF BINTANG/PITA VS HATI/BUNGA + BALON)
   ========================================================================== */
function renderAmbientDecor(theme) {
  const motifsWrap = $('floating-motifs');
  const balloonsWrap = $('floating-balloons');
  if (!motifsWrap || !balloonsWrap) return;

  const motifSpecs = [
    { x: '6%', y: '18%', size: 18, dur: '11s', delay: '0s', rot: '-12deg' },
    { x: '91%', y: '15%', size: 22, dur: '13s', delay: '1.2s', rot: '16deg' },
    { x: '12%', y: '52%', size: 14, dur: '5s', delay: '0.4s', rot: '0deg', sparkle: true },
    { x: '87%', y: '44%', size: 16, dur: '4.6s', delay: '1.8s', rot: '0deg', sparkle: true },
    { x: '4%', y: '78%', size: 20, dur: '14s', delay: '2s', rot: '-8deg' },
    { x: '93%', y: '76%', size: 19, dur: '12.5s', delay: '0.8s', rot: '10deg' },
    { x: '24%', y: '10%', size: 14, dur: '4.2s', delay: '0.9s', rot: '0deg', sparkle: true },
    { x: '74%', y: '8%', size: 15, dur: '5.3s', delay: '2.4s', rot: '0deg', sparkle: true },
    { x: '18%', y: '90%', size: 18, dur: '10.5s', delay: '1.5s', rot: '14deg' },
    { x: '80%', y: '88%', size: 16, dur: '11.8s', delay: '0.2s', rot: '-14deg' }
  ];

  const repaSet = [ICONS.star, ICONS.bow, ICONS.sparkle];
  const panyaSet = [ICONS.heart, ICONS.flower, ICONS.sparkle];

  motifsWrap.innerHTML = motifSpecs
    .map((m, idx) => {
      let iconHtml = ICONS.sparkle;
      let ownerClass = '';
      if (theme === 'repa') {
        iconHtml = m.sparkle ? ICONS.sparkle : repaSet[idx % repaSet.length];
        ownerClass = 'motif-item--repa';
      } else if (theme === 'panya') {
        iconHtml = m.sparkle ? ICONS.sparkle : panyaSet[idx % panyaSet.length];
        ownerClass = 'motif-item--panya';
      } else {
        const isLeft = idx % 2 === 0;
        iconHtml = m.sparkle ? ICONS.sparkle : isLeft ? repaSet[idx % repaSet.length] : panyaSet[idx % panyaSet.length];
        ownerClass = isLeft ? 'motif-item--repa' : 'motif-item--panya';
      }
      return `
        <span class="motif-item ${ownerClass} ${m.sparkle ? 'motif-item--sparkle' : ''}"
              style="left:${m.x};top:${m.y};width:${m.size}px;height:${m.size}px;--dur:${m.dur};--delay:${m.delay};--rot:${m.rot};">
          ${iconHtml}
        </span>
      `;
    })
    .join('');

  const balloonPalettes = {
    both: [
      { c: '#f2dcc4', s: '#b57b4e' },
      { c: '#fad4e0', s: '#cf7490' },
      { c: '#e5c19b', s: '#98633d' },
      { c: '#f6c3d3', s: '#c06581' }
    ],
    repa: [
      { c: '#f3e1cb', s: '#b88254' },
      { c: '#e1bc94', s: '#965d34' },
      { c: '#edd2b4', s: '#a66d42' },
      { c: '#d8ad82', s: '#7e4a27' }
    ],
    panya: [
      { c: '#ffe3ec', s: '#d67b96' },
      { c: '#f7c5d5', s: '#b95c78' },
      { c: '#fdebf1', s: '#cf7892' },
      { c: '#f2b1c5', s: '#a84e69' }
    ]
  };

  const bSet = balloonPalettes[theme] || balloonPalettes.both;
  const positions = [
    { x: '2%', y: '24%', size: 46, dur: '9.5s', delay: '0s' },
    { x: '94%', y: '28%', size: 42, dur: '10.6s', delay: '1.1s' },
    { x: '3%', y: '62%', size: 36, dur: '11.4s', delay: '2.2s' },
    { x: '93%', y: '66%', size: 40, dur: '9.8s', delay: '0.7s' }
  ];

  balloonsWrap.innerHTML = positions
    .map((pos, i) => {
      const col = bSet[i % bSet.length];
      return `
        <span class="balloon"
              style="--x:${pos.x};--y:${pos.y};--size:${pos.size}px;--dur:${pos.dur};--delay:${pos.delay};--bcolor:${col.c};--bshade:${col.s};">
        </span>
      `;
    })
    .join('');
}

/* ==========================================================================
   INISIALISASI TEKS & PROFIL DARI CONFIG
   ========================================================================== */
function hydrateTextContent() {
  document.title = CONFIG.umum.judulWebsite;
  $('brand-text').textContent = CONFIG.umum.brandHeader;
  $('welcome-eyebrow').textContent = CONFIG.umum.eyebrowPembuka;
  $('welcome-title').textContent = CONFIG.umum.judulPembuka;
  $('welcome-subtitle').textContent = CONFIG.umum.subjudulPembuka;
  $('welcome-btn-text').textContent = CONFIG.umum.teksTombolMulai;
  // Izinkan pemenggalan rapi pada judul hero mode Keduanya
  const bothTitleEl = $('both-title');
  if (CONFIG.umum.judulHeroKeduanya.includes('Repa & Panya')) {
    const parts = CONFIG.umum.judulHeroKeduanya.split('Repa & Panya');
    bothTitleEl.innerHTML = `${escapeHtml(parts[0].trim())}<br /><span class="title-duo-names">Repa &amp; Panya${escapeHtml(parts[1] || '')}</span>`;
  } else {
    bothTitleEl.textContent = CONFIG.umum.judulHeroKeduanya;
  }
  $('both-subtitle').textContent = CONFIG.umum.subjudulHeroKeduanya;
  $('footer-script').textContent = CONFIG.umum.footerScript;
  $('footer-copy').textContent = CONFIG.umum.footerCopy;

  ['repa', 'panya'].forEach((key) => {
    const p = CONFIG[key];
    const ageText = hitungUmur(p.tanggalLahirISO);
    $(`duo-${key}-name`).textContent = p.nama;
    $(`duo-${key}-date`).textContent = p.tanggalTampil;
    const ageEl = $(`duo-${key}-age`);
    if (ageText) {
      ageEl.textContent = ageText;
      ageEl.hidden = false;
    } else {
      ageEl.hidden = true;
    }
    $(`duo-${key}-tagline`).textContent = p.tagline;
    $(`duo-${key}-short`).textContent = p.ucapanSingkat;

    $(`gallery-${key}-title`).textContent = `Galeri ${p.nama} · ${p.foto.length} Momen`;
    $(`gallery-${key}-meta`).textContent = p.tanggalTampil;
  });
}

/* ==========================================================================
   PENGATUR TEMA (KEDUANYA ↔ REPA ↔ PANYA)
   ========================================================================== */
function applyTheme(nextTheme, options = {}) {
  if (!['both', 'repa', 'panya'].includes(nextTheme)) return;
  state.theme = nextTheme;
  state.showAllGalleriesOverride = false;
  document.documentElement.setAttribute('data-theme', nextTheme);

  // Perbarui status tombol tab
  document.querySelectorAll('.theme-btn').forEach((btn) => {
    const active = btn.dataset.themeOption === nextTheme;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  // Hero split vs fokus solo
  const heroBoth = $('hero-both');
  const heroSolo = $('hero-solo');

  if (nextTheme === 'both') {
    heroBoth.hidden = false;
    heroSolo.hidden = true;
    $('cake-section-title').textContent = 'Tiup Lilin & Buat Permohonan';
    $('cake-section-subtitle').textContent =
      'Kue spesial coklat & pink untuk Repa dan Panya. Ketuk setiap lilin satu per satu atau tekan tombol di bawah.';
  } else {
    const person = CONFIG[nextTheme];
    const age = hitungUmur(person.tanggalLahirISO);
    heroBoth.hidden = true;
    heroSolo.hidden = false;

    // Trigger ulang animasi masuk halus
    const soloCard = heroSolo.querySelector('.solo-card');
    if (soloCard) {
      soloCard.style.animation = 'none';
      void soloCard.offsetWidth;
      soloCard.style.animation = '';
    }

    $('solo-date-badge').textContent = age ? `${person.tanggalTampil} · ${age}` : person.tanggalTampil;
    $('solo-eyebrow').textContent = 'Selamat Ulang Tahun';
    $('solo-title').textContent = person.nama;
    $('solo-tagline').textContent = person.tagline;
    $('solo-message').textContent = person.ucapanUtama;

    const orn = nextTheme === 'repa' ? ICONS.bow : ICONS.flower;
    $('solo-ornament-left').innerHTML = orn;
    $('solo-ornament-right').innerHTML = orn;

    $('cake-section-title').textContent = `Kue Ulang Tahun ${person.nama}`;
    $('cake-section-subtitle').textContent =
      nextTheme === 'repa'
        ? 'Kue coklat hangat khusus untuk Repa. Ketuk setiap lilin untuk meniupnya!'
        : 'Kue pink lembut khusus untuk Panya. Ketuk setiap lilin untuk meniupnya!';
  }

  updateGalleryVisibility();
  renderEnvelopes();
  renderAmbientDecor(nextTheme);

  if (options.scrollToTop) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function updateGalleryVisibility() {
  const repaGroup = $('gallery-repa-group');
  const panyaGroup = $('gallery-panya-group');
  const switchNote = $('gallery-switch-note');
  const switchText = $('gallery-switch-text');
  const switchBtn = $('btn-show-all-galleries');

  if (state.theme === 'both') {
    repaGroup.hidden = false;
    panyaGroup.hidden = false;
    switchNote.hidden = true;
    return;
  }

  const activeName = CONFIG[state.theme].nama;
  switchNote.hidden = false;

  if (state.showAllGalleriesOverride) {
    repaGroup.hidden = false;
    panyaGroup.hidden = false;
    repaGroup.classList.add('is-visible');
    panyaGroup.classList.add('is-visible');
    switchText.textContent = 'Menampilkan galeri Repa dan Panya sekaligus';
    switchBtn.textContent = `Fokus galeri ${activeName} saja`;
  } else {
    const showRepa = state.theme === 'repa';
    repaGroup.hidden = !showRepa;
    panyaGroup.hidden = showRepa;
    (showRepa ? repaGroup : panyaGroup).classList.add('is-visible');
    switchText.textContent = `Menampilkan galeri khusus ${activeName}`;
    switchBtn.textContent = 'Tampilkan kedua galeri';
  }
}

/* ==========================================================================
   4. KUE ULANG TAHUN & LILIN INTERAKTIF
   ========================================================================== */
function renderCandles() {
  const row = $('candles-row');
  if (!row) return;
  const total = Math.max(1, Math.min(9, CONFIG.kue.jumlahLilin || 5));
  state.candlesLit = Array(total).fill(true);

  row.innerHTML = Array.from({ length: total })
    .map((_, idx) => {
      const colorVar = `var(--candle-${(idx % 5) + 1})`;
      const fdur = (1.1 + (idx % 3) * 0.24).toFixed(2) + 's';
      const fdelay = (-0.3 * idx).toFixed(2) + 's';
      return `
        <button type="button"
                class="candle-btn"
                data-candle-index="${idx}"
                style="--candle-color:${colorVar};--fdur:${fdur};--fdelay:${fdelay};"
                aria-label="Tiup lilin nomor ${idx + 1}"
                aria-pressed="false">
          <span class="smoke-container" aria-hidden="true"></span>
          <span class="candle-flame-wrap" aria-hidden="true">
            <span class="candle-glow"></span>
            <span class="candle-flame"></span>
          </span>
          <span class="candle-wick" aria-hidden="true"></span>
          <span class="candle-body" aria-hidden="true"></span>
        </button>
      `;
    })
    .join('');

  row.querySelectorAll('.candle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.candleIndex);
      if (state.candlesLit[idx]) {
        extinguishCandle(idx);
      } else {
        // Klik lilin padam bisa menyalakan kembali lilin tersebut
        relightSingleCandle(idx);
      }
    });
  });

  updateCandleStatus();
}

function spawnSmoke(candleBtn) {
  const container = candleBtn ? candleBtn.querySelector('.smoke-container') : null;
  if (!container) return;

  for (let i = 0; i < 3; i++) {
    const puff = document.createElement('span');
    puff.className = 'smoke-puff';
    const drift = (Math.random() > 0.5 ? 1 : -1) * (6 + Math.random() * 12);
    puff.style.setProperty('--sx', `${drift}px`);
    puff.style.setProperty('--sdur', `${1.45 + i * 0.35}s`);
    puff.style.animationDelay = `${i * 0.14}s`;
    container.appendChild(puff);
    window.setTimeout(() => puff.remove(), 2600);
  }
}

function extinguishCandle(idx) {
  if (!state.candlesLit[idx]) return;
  state.candlesLit[idx] = false;
  const btn = document.querySelector(`.candle-btn[data-candle-index="${idx}"]`);
  if (btn) {
    btn.classList.add('is-out');
    btn.setAttribute('aria-pressed', 'true');
    btn.setAttribute('aria-label', `Lilin nomor ${idx + 1} sudah padam. Ketuk untuk menyalakan lagi`);
    spawnSmoke(btn);
  }

  updateCandleStatus();

  if (state.candlesLit.every((isLit) => !isLit)) {
    window.clearTimeout(state.wishTimer);
    confetti.launch({
      count: 110,
      originX: window.innerWidth * 0.5,
      originY: window.innerHeight * 0.44
    });
    state.wishTimer = window.setTimeout(openWishModal, 520);
  }
}

function relightSingleCandle(idx) {
  state.candlesLit[idx] = true;
  const btn = document.querySelector(`.candle-btn[data-candle-index="${idx}"]`);
  if (btn) {
    btn.classList.remove('is-out');
    btn.classList.remove('is-relighting');
    void btn.offsetWidth;
    btn.classList.add('is-relighting');
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', `Tiup lilin nomor ${idx + 1}`);
  }
  updateCandleStatus();
}

function blowAllCandles() {
  const litIndices = state.candlesLit
    .map((lit, idx) => (lit ? idx : -1))
    .filter((idx) => idx >= 0);

  if (litIndices.length === 0) {
    openWishModal();
    return;
  }

  litIndices.forEach((idx, step) => {
    window.setTimeout(() => extinguishCandle(idx), step * 105);
  });
}

function relightAllCandles() {
  window.clearTimeout(state.wishTimer);
  state.candlesLit.forEach((_, idx) => {
    window.setTimeout(() => relightSingleCandle(idx), idx * 65);
  });
}

function updateCandleStatus() {
  const statusEl = $('cake-status');
  const blowBtn = $('btn-blow-all');
  const litCount = state.candlesLit.filter(Boolean).length;
  const total = state.candlesLit.length;

  if (litCount === 0) {
    statusEl.textContent = 'Semua lilin sudah ditiup! Semoga harapanmu tercapai';
    statusEl.classList.add('is-all-out');
    blowBtn.disabled = false;
  } else {
    statusEl.textContent = `${litCount} dari ${total} lilin masih menyala`;
    statusEl.classList.remove('is-all-out');
    blowBtn.disabled = false;
  }
}

function openWishModal() {
  const msg = CONFIG.kue.pesanHarapan[state.theme] || CONFIG.kue.pesanHarapan.both;
  $('wish-title').textContent =
    state.theme === 'both'
      ? 'Selamat Ulang Tahun!'
      : `Selamat Ulang Tahun, ${CONFIG[state.theme].nama}!`;
  $('wish-message').textContent = msg;
  $('wish-sub').textContent = CONFIG.kue.subPesan;
  $('wish-modal').hidden = false;
}

function closeWishModal() {
  $('wish-modal').hidden = true;
}

/* ==========================================================================
   5. GALERI POLAROID & LIGHTBOX
   ========================================================================== */
const POLAROID_TILTS = [-2.4, 1.9, -1.4, 2.2, -1.8];
const TAPE_TILTS = [-3, 2.5, -1.8, 3.2, -2.4];

function renderGallery(owner) {
  const grid = $(`polaroid-grid-${owner}`);
  if (!grid) return;

  const photos = CONFIG[owner].foto;
  grid.innerHTML = '';

  photos.forEach((item, idx) => {
    const tilt = POLAROID_TILTS[idx % POLAROID_TILTS.length];
    const tapeRot = TAPE_TILTS[idx % TAPE_TILTS.length];

    const card = document.createElement('button');
    card.type = 'button';
    card.className = `polaroid-card polaroid-card--${owner}`;
    card.style.setProperty('--tilt', `${tilt}deg`);
    card.style.setProperty('--tape-rot', `${tapeRot}deg`);
    card.setAttribute('aria-label', `Buka foto ${CONFIG[owner].nama} nomor ${idx + 1}`);

    card.innerHTML = `
      <span class="polaroid-tape" aria-hidden="true"></span>
      <div class="polaroid-frame">
        ${createPlaceholderSVG(owner, idx)}
      </div>
    `;

    // Coba muat gambar asli; jika belum ada di folder assets/images/,
    // hapus elemen <img> secara halus agar placeholder SVG estetik tetap tampil rapi.
    const frame = card.querySelector('.polaroid-frame');
    const img = document.createElement('img');
    img.className = 'polaroid-img';
    img.alt = `Foto ${CONFIG[owner].nama} ${idx + 1}`;
    img.loading = 'lazy';
    img.decoding = 'async';

    img.addEventListener('load', () => {
      state.loadedImages.add(item.src);
      img.classList.add('is-loaded');
    });

    img.addEventListener('error', () => {
      img.remove();
    });

    img.src = item.src;
    frame.appendChild(img);

    card.addEventListener('click', () => openLightbox(owner, idx));
    grid.appendChild(card);
  });
}

function openLightbox(owner, index) {
  state.lightbox = { owner, index };
  updateLightboxView();
  $('lightbox-modal').hidden = false;
}

function updateLightboxView() {
  const { owner, index } = state.lightbox;
  const photos = CONFIG[owner].foto;
  const item = photos[index];
  const media = $('lightbox-media');

  if (state.loadedImages.has(item.src)) {
    media.innerHTML = `<img src="${escapeHtml(item.src)}" alt="Foto ${escapeHtml(CONFIG[owner].nama)} ${index + 1}" />`;
  } else {
    media.innerHTML = `<div class="polaroid-card--${owner}" style="position:relative;width:100%;height:100%;">${createPlaceholderSVG(owner, index)}</div>`;
  }

  $('lightbox-owner').textContent = `${CONFIG[owner].nama} · ${CONFIG[owner].tanggalTampil}`;
  const captionEl = $('lightbox-caption');
  captionEl.textContent = '';
  captionEl.hidden = true;
  $('lightbox-counter').textContent = `${index + 1} / ${photos.length}`;
}

function stepLightbox(delta) {
  const photos = CONFIG[state.lightbox.owner].foto;
  state.lightbox.index = (state.lightbox.index + delta + photos.length) % photos.length;
  updateLightboxView();
}

function closeLightbox() {
  $('lightbox-modal').hidden = true;
}

/* ==========================================================================
   6. SURAT / PESAN DARI TEMAN (RAKA & RENITA — TERPISAH UNTUK REPA & PANYA)
   ========================================================================== */
function getVisibleLetterIndices() {
  return CONFIG.suratTeman
    .map((letter, idx) => ({ letter, idx }))
    .filter(({ letter }) => state.theme === 'both' || !letter.target || letter.target === state.theme)
    .map(({ idx }) => idx);
}

function renderEnvelopes() {
  const grid = $('envelopes-grid');
  if (!grid) return;

  const subtitle = $('letters-subtitle');
  if (subtitle) {
    if (state.theme === 'repa') {
      subtitle.textContent =
        'Ada dua surat dari Raka dan Renita khusus untuk Repa. Klik setiap amplop untuk membukanya.';
    } else if (state.theme === 'panya') {
      subtitle.textContent =
        'Ada dua surat dari Raka dan Renita khusus untuk Panya. Klik setiap amplop untuk membukanya.';
    } else {
      subtitle.textContent =
        'Surat terpisah dari Raka dan Renita untuk Repa dan Panya. Klik setiap amplop untuk membukanya.';
    }
  }

  const visibleIndices = getVisibleLetterIndices();

  grid.innerHTML = visibleIndices
    .map((idx) => {
      const letter = CONFIG.suratTeman[idx];
      const isRead = state.openedLetters.has(idx);
      return `
        <button type="button"
                class="envelope-card glass-card"
                data-letter-index="${idx}"
                aria-label="Buka surat dari ${escapeHtml(letter.pengirim)} ${escapeHtml(letter.untuk)}: ${escapeHtml(letter.judul)}">
          <span class="envelope-status ${isRead ? 'is-read' : ''}" id="env-status-${idx}">
            ${isRead ? 'Sudah dibuka ✓' : 'Belum dibuka'}
          </span>

          <div class="envelope-visual" aria-hidden="true">
            <div class="envelope-back"></div>
            <div class="envelope-peek">
              <div class="envelope-peek-line"></div>
              <div class="envelope-peek-line"></div>
              <div class="envelope-peek-line"></div>
            </div>
            <div class="envelope-front"></div>
            <div class="envelope-flap"></div>
            <span class="wax-seal" style="--seal-color:${escapeHtml(letter.warnaSegel || 'var(--accent)')};">
              ${escapeHtml(letter.inisial || letter.pengirim.charAt(0))}
            </span>
          </div>

          <h3 class="envelope-sender">${escapeHtml(letter.pengirim)}</h3>
          <p class="envelope-title">${escapeHtml(letter.judul)}</p>
          <span class="envelope-for-chip">${escapeHtml(letter.untuk)}</span>
        </button>
      `;
    })
    .join('');

  grid.querySelectorAll('.envelope-card').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.letterIndex);
      card.classList.add('is-opening');
      window.setTimeout(() => {
        openLetterModal(idx);
        card.classList.remove('is-opening');
      }, 420);
    });
  });
}

function openLetterModal(idx) {
  state.activeLetterIndex = idx;
  state.openedLetters.add(idx);

  const badge = $(`env-status-${idx}`);
  if (badge) {
    badge.textContent = 'Sudah dibuka ✓';
    badge.classList.add('is-read');
  }

  const letter = CONFIG.suratTeman[idx];
  $('letter-for-pill').textContent = letter.untuk;
  $('letter-date').textContent = letter.tanggal || '';
  $('letter-modal-title').textContent = letter.judul;
  $('letter-from-name').textContent = letter.pengirim;

  const paragraphs = Array.isArray(letter.isi) ? letter.isi : [String(letter.isi)];
  $('letter-body').innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');

  $('letter-modal').hidden = false;
}

function closeLetterModal() {
  $('letter-modal').hidden = true;
}

/* ==========================================================================
   7. PEMUTAR MUSIK MINI (3 LAGU & KONTROL LENGKAP)
   ========================================================================== */
function initMusicPlayer() {
  const audio = $('bg-audio');
  const dock = $('music-dock');
  const vinyl = $('vinyl-disc');
  const vinylMini = $('vinyl-disc-mini');
  const seekSlider = $('seek-slider');
  const timeCurrent = $('time-current');
  const timeTotal = $('time-total');
  const trackHint = $('track-hint');
  const tracklistPopover = $('tracklist-popover');
  const tracklistBtn = $('btn-toggle-tracklist');

  function renderTracklist() {
    const container = $('tracklist-items');
    container.innerHTML = CONFIG.playlist
      .map(
        (track, idx) => `
          <button type="button"
                  class="track-option ${idx === state.audio.index ? 'is-active' : ''}"
                  data-track-index="${idx}">
            <span class="track-option-num">${idx + 1}</span>
            <span class="track-option-info">
              <span class="track-option-title">${escapeHtml(track.judul)}</span>
              <span class="track-option-artist">${escapeHtml(track.artis)}</span>
            </span>
            <span class="track-option-eq" aria-hidden="true">
              <span></span><span></span><span></span>
            </span>
          </button>
        `
      )
      .join('');

    container.querySelectorAll('.track-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.trackIndex);
        loadTrack(idx, true);
        setTracklistOpen(false);
      });
    });
  }

  function updateTrackUI() {
    const track = CONFIG.playlist[state.audio.index];
    $('track-title').textContent = track.judul;
    $('track-artist').textContent = track.artis;
    $('dock-mini-title').textContent = track.judul;

    const isMissing = state.audio.missingTracks.has(track.src);
    if (isMissing) {
      trackHint.textContent = `Belum ada file MP3 · ${getFileName(track.src)}`;
      trackHint.hidden = false;
    } else {
      trackHint.hidden = true;
    }

    document.querySelectorAll('.track-option').forEach((el, idx) => {
      el.classList.toggle('is-active', idx === state.audio.index);
    });
  }

  function setPlayingUI(isPlaying) {
    state.audio.isPlaying = isPlaying;
    dock.classList.toggle('is-playing', isPlaying);
    vinyl.classList.toggle('is-spinning', isPlaying);
    vinylMini.classList.toggle('is-spinning', isPlaying);
    $('btn-play-pause').setAttribute('aria-label', isPlaying ? 'Jeda musik' : 'Putar musik');
  }

  function updateSliderVisual(percent) {
    const safePct = Math.max(0, Math.min(100, percent || 0));
    seekSlider.style.setProperty('--progress', `${safePct}%`);
  }

  function loadTrack(idx, autoPlay = false) {
    const total = CONFIG.playlist.length;
    state.audio.index = ((idx % total) + total) % total;
    const track = CONFIG.playlist[state.audio.index];

    audio.src = track.src;
    state.audio.hasSourceLoaded = true;
    audio.load();

    seekSlider.value = 0;
    updateSliderVisual(0);
    timeCurrent.textContent = '0:00';
    timeTotal.textContent = '0:00';
    updateTrackUI();

    if (autoPlay) {
      playCurrent();
    } else {
      setPlayingUI(false);
    }
  }

  function playCurrent() {
    const track = CONFIG.playlist[state.audio.index];
    if (!state.audio.hasSourceLoaded) {
      loadTrack(state.audio.index, true);
      return;
    }
    if (state.audio.missingTracks.has(track.src)) {
      // Coba muat ulang jika user baru saja menambahkan file MP3
      state.audio.missingTracks.delete(track.src);
      audio.src = track.src;
      audio.load();
    }

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          state.audio.missingTracks.delete(track.src);
          updateTrackUI();
          setPlayingUI(true);
        })
        .catch(() => {
          setPlayingUI(false);
          updateTrackUI();
        });
    }
  }

  function togglePlay() {
    if (state.audio.isPlaying && !audio.paused) {
      audio.pause();
      setPlayingUI(false);
    } else {
      playCurrent();
    }
  }

  function seekBy(secondsDelta) {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const target = Math.max(0, Math.min(audio.duration, audio.currentTime + secondsDelta));
    audio.currentTime = target;
    timeCurrent.textContent = formatTime(target);
    const pct = (target / audio.duration) * 100;
    seekSlider.value = pct;
    updateSliderVisual(pct);
  }

  function setTracklistOpen(open) {
    tracklistPopover.hidden = !open;
    tracklistBtn.setAttribute('aria-expanded', String(open));
  }

  // Event listener audio HTML5
  audio.addEventListener('loadedmetadata', () => {
    timeTotal.textContent = formatTime(audio.duration);
    trackHint.hidden = true;
  });

  audio.addEventListener('timeupdate', () => {
    if (state.audio.isSeeking || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    seekSlider.value = pct;
    updateSliderVisual(pct);
    timeCurrent.textContent = formatTime(audio.currentTime);
    timeTotal.textContent = formatTime(audio.duration);
  });

  audio.addEventListener('ended', () => {
    loadTrack(state.audio.index + 1, true);
  });

  audio.addEventListener('error', () => {
    const track = CONFIG.playlist[state.audio.index];
    state.audio.missingTracks.add(track.src);
    setPlayingUI(false);
    updateTrackUI();
  });

  // Kontrol UI tombol
  $('btn-play-pause').addEventListener('click', togglePlay);
  $('btn-mini-play').addEventListener('click', togglePlay);
  $('btn-prev').addEventListener('click', () => loadTrack(state.audio.index - 1, true));
  $('btn-next').addEventListener('click', () => loadTrack(state.audio.index + 1, true));
  $('btn-rew-10').addEventListener('click', () => seekBy(-10));
  $('btn-fwd-10').addEventListener('click', () => seekBy(10));

  seekSlider.addEventListener('input', () => {
    state.audio.isSeeking = true;
    const pct = Number(seekSlider.value);
    updateSliderVisual(pct);
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      timeCurrent.textContent = formatTime((pct / 100) * audio.duration);
    }
  });

  seekSlider.addEventListener('change', () => {
    state.audio.isSeeking = false;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (Number(seekSlider.value) / 100) * audio.duration;
    }
  });

  tracklistBtn.addEventListener('click', () => setTracklistOpen(tracklistPopover.hidden));
  $('btn-close-tracklist').addEventListener('click', () => setTracklistOpen(false));

  // Minimize & Expand dock
  $('btn-minimize-player').addEventListener('click', () => {
    setTracklistOpen(false);
    $('dock-expanded').hidden = true;
    $('dock-mini').hidden = false;
  });

  $('btn-expand-player').addEventListener('click', () => {
    $('dock-mini').hidden = true;
    $('dock-expanded').hidden = false;
  });

  renderTracklist();
  updateTrackUI();

  return {
    startFromUserGesture: () => {
      if (!state.audio.hasSourceLoaded) {
        loadTrack(0, true);
      } else {
        playCurrent();
      }
    },
    closeTracklist: () => setTracklistOpen(false)
  };
}

/* ==========================================================================
   ANIMASI SCROLL-REVEAL (IntersectionObserver)
   ========================================================================== */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   INISIALISASI UTAMA
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  hydrateTextContent();
  renderGallery('repa');
  renderGallery('panya');
  renderEnvelopes();
  renderCandles();
  applyTheme('both');
  initScrollReveal();

  const player = initMusicPlayer();

  // Kunci scroll halaman selama layar pembuka tampil
  document.documentElement.classList.add('is-locked');

  // 1. Tombol Layar Pembuka -> Fade out + Konfeti + Autoplay lagu 1
  $('btn-open-gift').addEventListener('click', () => {
    const overlay = $('welcome-overlay');
    overlay.classList.add('is-hidden');
    document.documentElement.classList.remove('is-locked');
    document.body.classList.remove('is-locked');

    // Mulai lagu pertama langsung di dalam event klik user (anti-blokir browser)
    player.startFromUserGesture();

    // Konfeti lembut dua arah
    confetti.launch({ count: 70, fromTop: true, theme: 'both' });
    window.setTimeout(() => {
      overlay.hidden = true;
    }, 800);
  });

  // 2. Pengubah Tema di Header & Kartu Split
  document.querySelectorAll('.theme-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeOption));
  });

  document.querySelectorAll('[data-select-theme]').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.selectTheme, { scrollToTop: true }));
  });

  $('btn-show-all-galleries').addEventListener('click', () => {
    state.showAllGalleriesOverride = !state.showAllGalleriesOverride;
    updateGalleryVisibility();
  });

  // 4. Tombol Kue & Modal Harapan
  $('btn-blow-all').addEventListener('click', blowAllCandles);
  $('btn-relight').addEventListener('click', relightAllCandles);
  $('wish-close-btn').addEventListener('click', closeWishModal);
  $('wish-relight-btn').addEventListener('click', () => {
    closeWishModal();
    relightAllCandles();
  });
  $('wish-modal').addEventListener('click', (e) => {
    if (e.target.id === 'wish-modal') closeWishModal();
  });

  // 5. Kontrol Lightbox Galeri
  $('lightbox-close').addEventListener('click', closeLightbox);
  $('lightbox-prev').addEventListener('click', () => stepLightbox(-1));
  $('lightbox-next').addEventListener('click', () => stepLightbox(1));
  $('lightbox-modal').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox-modal') closeLightbox();
  });

  // 6. Kontrol Modal Surat Teman
  $('letter-close').addEventListener('click', closeLetterModal);
  $('letter-prev').addEventListener('click', () => {
    const visible = getVisibleLetterIndices();
    if (!visible.length) return;
    const pos = visible.indexOf(state.activeLetterIndex);
    const nextIdx = visible[(pos - 1 + visible.length) % visible.length];
    openLetterModal(nextIdx);
  });
  $('letter-next').addEventListener('click', () => {
    const visible = getVisibleLetterIndices();
    if (!visible.length) return;
    const pos = visible.indexOf(state.activeLetterIndex);
    const nextIdx = visible[(pos + 1) % visible.length];
    openLetterModal(nextIdx);
  });
  $('letter-modal').addEventListener('click', (e) => {
    if (e.target.id === 'letter-modal') closeLetterModal();
  });

  // Navigasi keyboard untuk semua modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeLetterModal();
      closeWishModal();
      player.closeTracklist();
    } else if (!$('lightbox-modal').hidden) {
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    }
  });
});
