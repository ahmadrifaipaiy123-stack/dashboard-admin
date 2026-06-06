// ============================================================
// LANG.JS — SDG Nexus Language Switcher System
// Simpan file ini sebagai: lang.js
// Letakkan di folder yang sama dengan file HTML kamu
// ============================================================

const translations = {
  en: {
    // Sidebar
    "nav.title": "SDG Nexus",
    "nav.subtitle": "Planetary OS v2.0",
    "nav.dashboard": "Dashboard",
    "nav.userinsights": "User Insights",
    "nav.globalgoals": "Global Goals",
    "nav.analytics": "Analytics",
    "nav.settings": "System Settings",
    "nav.newinitiative": "New Initiative",
    "nav.support": "Support",
    "nav.signout": "Sign Out",

    // Header
    "header.title": "SDG Command Center",
    "header.search": "Quantum Search...",
    "header.adminname": "Admin User",
    "header.adminrole": "System Admin",

    // Dashboard
    "dash.totalusers": "Total Users",
    "dash.activeinitiatives": "Active Initiatives",
    "dash.quizzesgenerated": "Quizzes Generated",
    "dash.aiinsights": "AI Insights",
    "dash.usergrowth.title": "User Growth Analytics",
    "dash.usergrowth.sub": "Monthly retention and onboarding velocity",
    "dash.learningdist.title": "Learning Distribution",
    "dash.learningdist.sub": "Engagement by SDG category",
    "dash.social": "Social Progress",
    "dash.biosphere": "Biosphere",
    "dash.economic": "Economic Growth",
    "dash.activitylog.title": "System Activity Log",
    "dash.viewall": "View All",
    "dash.planetary.title": "Planetary Coverage",
    "dash.planetary.live": "Live Monitoring",
    "dash.activity1.title": "AI Insight Generated",
    "dash.activity1.desc": "SDG 13 - Climate Action reports updated for APAC region.",
    "dash.activity2.title": "New User Joined",
    "dash.activity2.desc": "Quantum-certified researcher from Oslo joined the cluster.",
    "dash.activity3.title": "Initiative Milestone",
    "dash.activity3.desc": "'Ocean Clean-up 2024' reached 80% funding goal.",

    // Datauser
    "datauser.breadcrumb": "Academic Repository",
    "datauser.title": "Student Data Management",
    "datauser.activelearners": "Active Learners",
    "datauser.avgxp": "Global Avg. XP",
    "datauser.alerts": "Compliance Alerts",
    "datauser.bulkactions": "Bulk Actions",
    "datauser.export": "Export CSV",
    "datauser.col.student": "Student / Identity",
    "datauser.col.id": "ID Reference",
    "datauser.col.xp": "XP Progress",
    "datauser.col.module": "Current Module",
    "datauser.col.actions": "Actions",
    "datauser.filter": "Filter current view...",
    "datauser.showing": "Showing 1-20 of 1,240 records",

    // Globalgoals
    "global.breadcrumb": "Material Management",
    "global.title": "Global Goals",
    "global.subtitle": "Curate and manage educational assets for global sustainability initiatives.",
    "global.create": "Create New Material",
    "global.search.label": "Search Keywords",
    "global.search.placeholder": "Enter title or tag...",
    "global.category.label": "SDG Category",
    "global.date.label": "Publication Date",
    "global.clear": "Clear",
    "global.loadmore": "Load More Records",
    "global.showing": "Showing 6 of 142 Records",
    "global.status.active": "ACTIVE",
    "global.status.draft": "DRAFT",

    // Analytics
    "analytics.breadcrumb": "Quiz Activity",
    "analytics.completion": "Completion Rate",
    "analytics.avgscore": "Average Quiz Score",
    "analytics.leaderboard.title": "Quiz Leaderboard",
    "analytics.recent.title": "Recent Attempts",
    "analytics.viewall": "View All",
    "analytics.weekly": "Weekly",
    "analytics.monthly": "Monthly",
    "analytics.col.rank": "Rank",
    "analytics.col.student": "Student",
    "analytics.col.accuracy": "Accuracy",
    "analytics.col.xp": "Total XP",
    "analytics.col.trend": "Trend",
    "analytics.chart.title": "SDGs Quiz Popularity",
    "analytics.chart.sub": "Engagement levels across sustainable development modules",
    "analytics.chart.active": "Active Sessions",
    "analytics.chart.historical": "Historical Data",

    // Settings
    "settings.breadcrumb": "Security & Access",
    "settings.title": "Role Management",
    "settings.addrole": "Add New Role",
    "settings.matrix.title": "Permission Matrix",
    "settings.matrix.sub": "Role-based capability controls across the system",
    "settings.col.capabilities": "Capabilities",
    "settings.col.superadmin": "Super Admin",
    "settings.col.contentmgr": "Content Manager",
    "settings.col.moderator": "Moderator",
    "settings.perm1.title": "User Lifecycle Control",
    "settings.perm1.desc": "Create, delete, and ban users globally",
    "settings.perm2.title": "SDG Resource Deployment",
    "settings.perm2.desc": "Modify core educational datasets and AI parameters",
    "settings.perm3.title": "Audit Log Visibility",
    "settings.perm3.desc": "View all system actions and user interactions",
    "settings.userrole.title": "User Role Assignment",
    "settings.viewall": "View All",

    // Footer
    "footer.copy": "© 2024 SDG Nexus Planetary OS. All protocols active.",
    "footer.privacy": "Privacy Neural-Link",
    "footer.security": "Security Core",
    "footer.api": "System API",
  },

  id: {
    // Sidebar
    "nav.title": "SDG Nexus",
    "nav.subtitle": "Planetary OS v2.0",
    "nav.dashboard": "Beranda",
    "nav.userinsights": "Data Pengguna",
    "nav.globalgoals": "Tujuan Global",
    "nav.analytics": "Analisis",
    "nav.settings": "Pengaturan",
    "nav.newinitiative": "Inisiatif Baru",
    "nav.support": "Dukungan",
    "nav.signout": "Keluar",

    // Header
    "header.title": "SDG Command Center",
    "header.search": "Pencarian Kuantum...",
    "header.adminname": "Admin",
    "header.adminrole": "Admin Sistem",

    // Dashboard
    "dash.totalusers": "Total Pengguna",
    "dash.activeinitiatives": "Inisiatif Aktif",
    "dash.quizzesgenerated": "Kuis Dibuat",
    "dash.aiinsights": "Wawasan AI",
    "dash.usergrowth.title": "Analitik Pertumbuhan Pengguna",
    "dash.usergrowth.sub": "Retensi bulanan dan kecepatan orientasi",
    "dash.learningdist.title": "Distribusi Pembelajaran",
    "dash.learningdist.sub": "Keterlibatan berdasarkan kategori SDG",
    "dash.social": "Kemajuan Sosial",
    "dash.biosphere": "Biosfer",
    "dash.economic": "Pertumbuhan Ekonomi",
    "dash.activitylog.title": "Log Aktivitas Sistem",
    "dash.viewall": "Lihat Semua",
    "dash.planetary.title": "Cakupan Planet",
    "dash.planetary.live": "Pemantauan Langsung",
    "dash.activity1.title": "Wawasan AI Dibuat",
    "dash.activity1.desc": "Laporan SDG 13 - Aksi Iklim diperbarui untuk wilayah APAC.",
    "dash.activity2.title": "Pengguna Baru Bergabung",
    "dash.activity2.desc": "Peneliti bersertifikat kuantum dari Oslo bergabung ke kluster.",
    "dash.activity3.title": "Tonggak Inisiatif",
    "dash.activity3.desc": "'Ocean Clean-up 2024' mencapai 80% target pendanaan.",

    // Datauser
    "datauser.breadcrumb": "Repositori Akademik",
    "datauser.title": "Manajemen Data Siswa",
    "datauser.activelearners": "Pelajar Aktif",
    "datauser.avgxp": "Rata-rata XP Global",
    "datauser.alerts": "Peringatan Kepatuhan",
    "datauser.bulkactions": "Aksi Massal",
    "datauser.export": "Ekspor CSV",
    "datauser.col.student": "Siswa / Identitas",
    "datauser.col.id": "ID Referensi",
    "datauser.col.xp": "Progress XP",
    "datauser.col.module": "Modul Saat Ini",
    "datauser.col.actions": "Aksi",
    "datauser.filter": "Filter tampilan saat ini...",
    "datauser.showing": "Menampilkan 1-20 dari 1.240 data",

    // Globalgoals
    "global.breadcrumb": "Manajemen Materi",
    "global.title": "Tujuan Global",
    "global.subtitle": "Kurasi dan kelola aset pendidikan untuk inisiatif keberlanjutan global.",
    "global.create": "Buat Materi Baru",
    "global.search.label": "Kata Kunci",
    "global.search.placeholder": "Masukkan judul atau tag...",
    "global.category.label": "Kategori SDG",
    "global.date.label": "Tanggal Publikasi",
    "global.clear": "Hapus Filter",
    "global.loadmore": "Muat Lebih Banyak",
    "global.showing": "Menampilkan 6 dari 142 Data",
    "global.status.active": "AKTIF",
    "global.status.draft": "DRAF",

    // Analytics
    "analytics.breadcrumb": "Aktivitas Kuis",
    "analytics.completion": "Tingkat Penyelesaian",
    "analytics.avgscore": "Skor Kuis Rata-rata",
    "analytics.leaderboard.title": "Papan Peringkat Kuis",
    "analytics.recent.title": "Percobaan Terbaru",
    "analytics.viewall": "Lihat Semua",
    "analytics.weekly": "Mingguan",
    "analytics.monthly": "Bulanan",
    "analytics.col.rank": "Peringkat",
    "analytics.col.student": "Siswa",
    "analytics.col.accuracy": "Akurasi",
    "analytics.col.xp": "Total XP",
    "analytics.col.trend": "Tren",
    "analytics.chart.title": "Popularitas Kuis SDG",
    "analytics.chart.sub": "Tingkat keterlibatan di berbagai modul pembangunan berkelanjutan",
    "analytics.chart.active": "Sesi Aktif",
    "analytics.chart.historical": "Data Historis",

    // Settings
    "settings.breadcrumb": "Keamanan & Akses",
    "settings.title": "Manajemen Peran",
    "settings.addrole": "Tambah Peran Baru",
    "settings.matrix.title": "Matriks Izin",
    "settings.matrix.sub": "Kontrol kemampuan berbasis peran di seluruh sistem",
    "settings.col.capabilities": "Kemampuan",
    "settings.col.superadmin": "Super Admin",
    "settings.col.contentmgr": "Manajer Konten",
    "settings.col.moderator": "Moderator",
    "settings.perm1.title": "Kontrol Siklus Pengguna",
    "settings.perm1.desc": "Buat, hapus, dan blokir pengguna secara global",
    "settings.perm2.title": "Penerapan Sumber Daya SDG",
    "settings.perm2.desc": "Ubah dataset pendidikan inti dan parameter AI",
    "settings.perm3.title": "Visibilitas Log Audit",
    "settings.perm3.desc": "Lihat semua tindakan sistem dan interaksi pengguna",
    "settings.userrole.title": "Penugasan Peran Pengguna",
    "settings.viewall": "Lihat Semua",

    // Footer
    "footer.copy": "© 2024 SDG Nexus Planetary OS. Semua protokol aktif.",
    "footer.privacy": "Tautan Privasi",
    "footer.security": "Inti Keamanan",
    "footer.api": "API Sistem",
  }
};

// ─── Core Functions ───────────────────────────────────────

function getLang() {
  return localStorage.getItem('sdg_lang') || 'en';
}

function setLang(lang) {
  localStorage.setItem('sdg_lang', lang);
  applyTranslations(lang);
  updateToggleUI(lang);
}

function applyTranslations(lang) {
  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      if (el.tagName === 'INPUT' && el.getAttribute('placeholder') !== null) {
        el.setAttribute('placeholder', t[key]);
      } else {
        el.textContent = t[key];
      }
    }
  });
}

function updateToggleUI(lang) {
  const btnEN = document.getElementById('lang-en');
  const btnID = document.getElementById('lang-id');
  if (!btnEN || !btnID) return;
  if (lang === 'en') {
    btnEN.classList.add('bg-primary-container', 'text-on-primary-container', 'shadow-[0_0_8px_rgba(0,242,255,0.4)]');
    btnEN.classList.remove('text-on-surface-variant');
    btnID.classList.remove('bg-primary-container', 'text-on-primary-container', 'shadow-[0_0_8px_rgba(0,242,255,0.4)]');
    btnID.classList.add('text-on-surface-variant');
  } else {
    btnID.classList.add('bg-primary-container', 'text-on-primary-container', 'shadow-[0_0_8px_rgba(0,242,255,0.4)]');
    btnID.classList.remove('text-on-surface-variant');
    btnEN.classList.remove('bg-primary-container', 'text-on-primary-container', 'shadow-[0_0_8px_rgba(0,242,255,0.4)]');
    btnEN.classList.add('text-on-surface-variant');
  }
}

// ─── Init on page load ────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const lang = getLang();
  applyTranslations(lang);
  updateToggleUI(lang);
});
