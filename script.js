// ==========================================
// 1. DATABASE 6 SERTIFIKAT ANDA (DISESUAIKAN DENGAN NAMA FILE DI C:\porto)
// ==========================================
const allCertificates = [
  // --- 3 SERTIFIKAT DICODING (TAMPIL DI HALAMAN DEPAN) ---
  {
    id: 1,
    featured: true,
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding Indonesia",
    category: "dicoding",
    categoryLabel: "Dicoding",
    date: "2025",
    credentialId: "DICODING-01",
    verifyUrl: "1RXYDL9O3XVM",
    file: "dicoding-1.pdf.pdf",
    fileType: "pdf",
    theme: "sky"
  },
  {
    id: 2,
    featured: true,
    title: "Introduction to Financial Literacy",
    issuer: "Dicoding Indonesia",
    category: "dicoding",
    categoryLabel: "Dicoding",
    date: "2025",
    credentialId: "DICODING-02",
    verifyUrl: "RVZKMR3KNXD5",
    file: "dicoding-2.pdf.pdf",
    fileType: "pdf",
    theme: "teal"
  },
  {
    id: 3,
    featured: true,
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia",
    category: "dicoding",
    categoryLabel: "Dicoding",
    date: "2026",
    credentialId: "DICODING-03",
    verifyUrl: "4EXGJQLNEXRL",
    file: "dicoding-3.pdf.pdf",
    fileType: "pdf",
    theme: "amber"
  },

  // --- 3 SERTIFIKAT KAMPUS (TAMPIL DI FITUR "LIHAT SEMUA SERTIFIKAT") ---
  {
    id: 4,
    featured: false,
    title: "Sertifikat Kuliah Tamu 2025",
    issuer: "Program Studi Sistem Informasi",
    category: "akademik",
    categoryLabel: "Akademik & Seminar",
    date: "2025",
    credentialId: "KT-2025",
    verifyUrl: "#",
    file: "SERTIFIKAT KULIAH TAMU 2025.pdf",
    fileType: "pdf",
    theme: "teal"
  },
  {
    id: 5,
    featured: false,
    title: "Sertifikat Kuliah Tamu 2026",
    issuer: "Program Studi Sistem Informasi",
    category: "akademik",
    categoryLabel: "Akademik & Seminar",
    date: "2026",
    credentialId: "KT-2026",
    verifyUrl: "#",
    file: "SERTIFIKAT KULIAH TAMU 2026.pdf",
    fileType: "pdf",
    theme: "sky"
  },
  {
    id: 6,
    featured: false,
    title: "Sertifikat PKKMB 2025",
    issuer: "Universitas / Fakultas",
    category: "organisasi",
    categoryLabel: "Kegiatan Kampus",
    date: "2025",
    credentialId: "PKKMB-CERT",
    verifyUrl: "#",
    file: "SERTIFIKAT PKKMB.pdf",
    fileType: "pdf",
    theme: "amber"
  }
];

// ==========================================
// 2. UPDATE PENGHITUNG SERTIFIKAT OTOMATIS
// ==========================================
const totalCount = allCertificates.length;
document.getElementById('hero-cert-count').textContent = totalCount;
document.getElementById('btn-total-certs').textContent = totalCount;
document.getElementById('bento-cert-count').textContent = `${totalCount} Sertifikat`;

// ==========================================
// 3. HELPER DESAIN KARTU SERTIFIKAT
// ==========================================
const cardThemes = {
  sky: {
    headerBg: "from-sky-100/90 via-blue-50/70 to-slate-100/80 dark:from-sky-950/60 dark:to-slate-900",
    badge: "bg-sky-700 text-white",
    borderHover: "hover:border-sky-400/80",
    textAccent: "text-sky-700 dark:text-sky-400"
  },
  teal: {
    headerBg: "from-teal-100/90 via-emerald-50/70 to-stone-100/80 dark:from-teal-950/60 dark:to-stone-900",
    badge: "bg-teal-700 text-white",
    borderHover: "hover:border-teal-400/80",
    textAccent: "text-teal-700 dark:text-teal-400"
  },
  amber: {
    headerBg: "from-amber-100/90 via-orange-50/70 to-stone-100/80 dark:from-amber-950/60 dark:to-stone-900",
    badge: "bg-amber-700 text-white",
    borderHover: "hover:border-amber-400/80",
    textAccent: "text-amber-700 dark:text-amber-400"
  }
};

function createCertificateCard(cert) {
  const style = cardThemes[cert.theme] || cardThemes.sky;
  const article = document.createElement('article');
  article.className = `group cursor-pointer rounded-3xl bg-white dark:bg-darkcard border border-stone-200/80 dark:border-stone-800 overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-200/50 dark:hover:shadow-none ${style.borderHover} transition-all duration-300 flex flex-col justify-between`;
  article.onclick = () => openCertViewer(cert.id);

  article.innerHTML = `
    <div>
      <div class="p-5 bg-gradient-to-br ${style.headerBg} border-b border-stone-200/60 dark:border-stone-800">
        <div class="bg-white dark:bg-stone-900 rounded-2xl p-4 shadow-sm border border-stone-200/70 dark:border-stone-700 group-hover:scale-[1.02] transition-transform duration-300">
          <div class="flex items-center justify-between mb-3">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase ${style.badge}">
              ${cert.categoryLabel}
            </span>
            <span class="text-[10px] font-mono uppercase text-stone-400">PDF</span>
          </div>
          <p class="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">Dokumen Sertifikat</p>
          <p class="text-xs font-bold text-ink dark:text-stone-100 mt-1 line-clamp-2">${cert.title}</p>
          <div class="mt-3 pt-2.5 border-t border-dashed border-stone-200 dark:border-stone-700 flex justify-between items-center text-[10px] text-stone-400">
            <span>${cert.credentialId}</span>
            <span class="text-emerald-600 dark:text-emerald-400 font-semibold">✓ Tersimpan</span>
          </div>
        </div>
      </div>

      <div class="p-5 pb-2">
        <p class="text-xs font-semibold ${style.textAccent} mb-1">${cert.issuer}</p>
        <h3 class="text-base font-bold leading-snug group-hover:underline">${cert.title}</h3>
      </div>
    </div>

    <div class="px-5 pb-5 pt-3 flex items-center justify-between text-xs text-stone-500">
      <span>${cert.date}</span>
      <span class="font-semibold text-ink dark:text-stone-200 group-hover:translate-x-1 transition-transform">Buka PDF →</span>
    </div>
  `;
  return article;
}

// ==========================================
// 4. RENDER 3 SERTIFIKAT DICODING DI HALAMAN DEPAN
// ==========================================
const featuredGrid = document.getElementById('featured-certificates-grid');
const featuredCerts = allCertificates.filter(c => c.featured).slice(0, 3);
featuredCerts.forEach(cert => {
  featuredGrid.appendChild(createCertificateCard(cert));
});

// ==========================================
// 5. FITUR ARSIP SEMUA SERTIFIKAT
// ==========================================
let activeArchiveFilter = 'all';
let archiveSearchQuery = '';

function renderAllCertificatesArchive() {
  const archiveGrid = document.getElementById('all-certificates-grid');
  const emptyState = document.getElementById('cert-empty-state');
  archiveGrid.innerHTML = '';

  const filtered = allCertificates.filter(cert => {
    const matchCategory = activeArchiveFilter === 'all' || cert.category === activeArchiveFilter;
    const matchSearch = cert.title.toLowerCase().includes(archiveSearchQuery) ||
                        cert.issuer.toLowerCase().includes(archiveSearchQuery);
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
    filtered.forEach(cert => {
      archiveGrid.appendChild(createCertificateCard(cert));
    });
  }
}

function openAllCertsModal() {
  renderAllCertificatesArchive();
  const modal = document.getElementById('all-certs-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeAllCertsModal() {
  const modal = document.getElementById('all-certs-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

document.querySelectorAll('.archive-filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.archive-filter-btn').forEach(b => {
      b.classList.remove('bg-ink', 'text-white', 'dark:bg-white', 'dark:text-ink');
      b.classList.add('bg-white', 'dark:bg-darkcard', 'border', 'border-stone-200', 'dark:border-stone-800');
    });
    btn.classList.add('bg-ink', 'text-white', 'dark:bg-white', 'dark:text-ink');
    btn.classList.remove('bg-white', 'dark:bg-darkcard', 'border', 'border-stone-200', 'dark:border-stone-800');

    activeArchiveFilter = btn.getAttribute('data-archive-filter');
    renderAllCertificatesArchive();
  });
});

document.getElementById('cert-search-input').addEventListener('input', (e) => {
  archiveSearchQuery = e.target.value.toLowerCase().trim();
  renderAllCertificatesArchive();
});

document.getElementById('all-certs-modal').addEventListener('click', (e) => {
  if (e.target.id === 'all-certs-modal') closeAllCertsModal();
});

// ==========================================
// 6. PENAMPIL PDF SERTIFIKAT
// ==========================================
function openCertViewer(certId) {
  const cert = allCertificates.find(c => c.id === certId);
  if (!cert) return;

  const safeFileUrl = encodeURI(cert.file);

  document.getElementById('viewer-issuer').textContent = `${cert.issuer} • ${cert.categoryLabel}`;
  document.getElementById('viewer-title').textContent = cert.title;
  document.getElementById('viewer-meta').textContent = `Diterbitkan: ${cert.date} • ID: ${cert.credentialId}`;
  document.getElementById('viewer-download').href = safeFileUrl;

  const contentArea = document.getElementById('viewer-content-area');
  contentArea.innerHTML = `
    <object data="${safeFileUrl}#view=FitH" type="application/pdf" class="w-full h-[60vh] sm:h-[65vh]">
      <div class="p-8 text-center">
        <p class="text-sm text-stone-600 dark:text-stone-300 mb-4">Klik tombol di bawah untuk membuka dokumen PDF sertifikat:</p>
        <a href="${safeFileUrl}" target="_blank" class="px-5 py-2.5 rounded-full bg-sky-700 text-white text-xs font-semibold">Buka PDF di Tab Baru</a>
      </div>
    </object>`;

  const verifyBtn = document.getElementById('viewer-verify');
  if (cert.verifyUrl && cert.verifyUrl !== '#' && !cert.verifyUrl.includes('DICODING-0')) {
    verifyBtn.href = cert.verifyUrl;
    verifyBtn.classList.remove('hidden');
  } else {
    verifyBtn.classList.add('hidden');
  }

  const modal = document.getElementById('cert-viewer-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeCertViewer() {
  const modal = document.getElementById('cert-viewer-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.getElementById('viewer-content-area').innerHTML = '';
}

document.getElementById('cert-viewer-modal').addEventListener('click', (e) => {
  if (e.target.id === 'cert-viewer-modal') closeCertViewer();
});

// ==========================================
// 7. DARK / LIGHT MODE TOGGLE
// ==========================================
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const htmlElement = document.documentElement;

if (localStorage.getItem('theme') === 'dark') {
  htmlElement.classList.add('dark');
  themeIcon.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  htmlElement.classList.toggle('dark');
  const isDark = htmlElement.classList.contains('dark');
  themeIcon.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ==========================================
// 8. FILTER & MODAL PROYEK
// ==========================================
const projFilterButtons = document.querySelectorAll('.proj-filter-btn');
const projectCards = document.querySelectorAll('.project-card');

projFilterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    projFilterButtons.forEach(b => {
      b.classList.remove('bg-teal-700', 'text-white');
      b.classList.add('bg-white', 'dark:bg-darkcard', 'border', 'border-stone-200', 'dark:border-stone-800');
    });

    btn.classList.add('bg-teal-700', 'text-white');
    btn.classList.remove('bg-white', 'dark:bg-darkcard', 'border', 'border-stone-200', 'dark:border-stone-800');

    const filter = btn.getAttribute('data-filter');
    projectCards.forEach(card => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

const projectDetails = {
  posyandu: {
    title: "Sistem Informasi Posyandu (SDG 3)",
    desc: "Aplikasi web berbasis tim yang dirancang untuk memodernisasi pencatatan layanan kesehatan ibu dan anak serta mempermudah pemantauan riwayat konsultasi medis.",
    features: [
      "Merancang skema migrasi database dan model Eloquent (Consultation, Child, User).",
      "Membangun alur CRUD lengkap beserta validasi input pada ConsultationController.",
      "Mengelola kolaborasi kode tim menggunakan Git branching dan Pull Request."
    ],
    repo: "https://github.com/Vitoade56/sistem-posyandu"
  },
  perpus: {
    title: "Aplikasi Perpustakaan Digital",
    desc: "Sistem manajemen perpustakaan mandiri yang mengelola katalog buku, stok ketersediaan, serta hak akses pengguna dengan arsitektur PHP dan MySQL.",
    features: [
      "Autentikasi aman berbasis PHP Session dan fitur Remember Me cookie.",
      "Validasi tipe file menggunakan PHP finfo untuk unggah gambar sampul buku (< 2 MB).",
      "Pembaruan status stok otomatis dan pembersihan file gambar lama saat data dihapus."
    ],
    repo: "https://github.com/Vitoade56"
  },
  mbg: {
    title: "Sistem Pengawasan Program Makan Bergizi Gratis (MBG)",
    desc: "Perancangan sistem informasi pengawasan operasional untuk memastikan kualitas vendor dan ketepatan distribusi makanan ke sekolah sasaran.",
    features: [
      "Pemodelan alur pengawasan kualitas vendor dan ketepatan Service Level Agreement (SLA).",
      "Perancangan metrik evaluasi cakupan distribusi dan pelaporan kendala lapangan."
    ],
    repo: "https://github.com/Vitoade56"
  }
};

function openProjectModal(projectKey) {
  const data = projectDetails[projectKey];
  document.getElementById('modal-title').textContent = data.title;
  document.getElementById('modal-desc').textContent = data.desc;
  document.getElementById('modal-repo').href = data.repo;

  const featuresList = document.getElementById('modal-features');
  featuresList.innerHTML = '';
  data.features.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    featuresList.appendChild(li);
  });

  const modal = document.getElementById('project-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

document.getElementById('project-modal').addEventListener('click', (e) => {
  if (e.target.id === 'project-modal') closeProjectModal();
});