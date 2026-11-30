// ============================================================================
// eProcure Internal — Interactive Prototype (100% Offline, State in localStorage)
// ============================================================================

const STORAGE_KEY = "eprocure_internal_demo_v1";

const USERS = {
  staf: {
    role: "staf",
    name: "Adrian Hanafi",
    roleLabel: "STAF DIVISI IT",
    avatar: "SD",
    divisi: "Divisi IT",
  },
  manajer: {
    role: "manajer",
    name: "Muhammad Billal Shidiq",
    roleLabel: "MANAJER / APPROVER",
    avatar: "MJ",
    divisi: "Manajemen Operasional",
  },
  purchasing: {
    role: "purchasing",
    name: "Muhammad Aiman Sayyaf",
    roleLabel: "PURCHASING / KEUANGAN",
    avatar: "PC",
    divisi: "Tim Purchasing & Keuangan",
  },
  vendor: {
    role: "vendor",
    name: "PT Nusantara Teknologi Mandiri",
    roleLabel: "VENDOR / SUPPLIER",
    avatar: "VN",
    divisi: "Mitra Pemasok Resmi",
  },
};

function getInitialData() {
  return {
    catalog: [
      { id: "BRG-001", nama: "Laptop Kerja Intel Core i7 RAM 16GB", kategori: "Perangkat IT", satuan: "Unit", harga: 12500000, stok: 8 },
      { id: "BRG-002", nama: "Printer Laser Multifungsi Wi-Fi", kategori: "Perangkat IT", satuan: "Unit", harga: 4200000, stok: 5 },
      { id: "BRG-003", nama: "Monitor IPS 27 Inch Full HD", kategori: "Perangkat IT", satuan: "Unit", harga: 2850000, stok: 12 },
      { id: "BRG-004", nama: "Paket ATK Kantor Lengkap (Kertas + Tinta)", kategori: "ATK & Operasional", satuan: "Paket", harga: 650000, stok: 30 },
      { id: "BRG-005", nama: "Kursi Kerja Ergonomis Mesh", kategori: "Furnitur Kantor", satuan: "Unit", harga: 1850000, stok: 10 },
      { id: "BRG-006", nama: "Proyektor Ruang Rapat Full HD", kategori: "Elektronik Kantor", satuan: "Unit", harga: 7400000, stok: 3 },
    ],
    vendors: [
      { id: "VND-01", nama: "PT Nusantara Teknologi Mandiri", kontak: "021-5550192", email: "sales@nusantaratech.co.id", alamat: "Jl. Sudirman Kav. 45, Jakarta" },
      { id: "VND-02", nama: "CV Mitra Kantor Sejahtera", kontak: "021-7789201", email: "order@mitrakantor.id", alamat: "Jl. Gatot Subroto No. 18, Jakarta" },
      { id: "VND-03", nama: "PT Graha Furnitur Nusantara", kontak: "022-4421900", email: "cs@grahafurnitur.co.id", alamat: "Jl. Asia Afrika No. 88, Bandung" },
    ],
    requests: [
      {
        id: "PR-2026-0042",
        noPo: null,
        pemohon: "Adrian Hanafi",
        divisi: "Divisi IT",
        barangId: "BRG-001",
        namaBarang: "Laptop Kerja Intel Core i7 RAM 16GB",
        kategori: "Perangkat IT",
        qty: 3,
        satuan: "Unit",
        estimasiHarga: 12500000,
        hargaFinal: null,
        vendor: "PT Nusantara Teknologi Mandiri",
        targetTanggal: "2026-12-07",
        alasan: "Pengadaan perangkat kerja untuk 3 staf analis sistem baru pada proyek Q4 2026.",
        tanggal: "30/11/2026",
        status: "MENUNGGU_PR",
        resi: null,
        penerimaan: null,
        history: [
          { waktu: "30/11/2026 09:15", aktor: "Adrian Hanafi (Staf Divisi)", aksi: "Mengajukan Permintaan Barang (PR-2026-0042)", catatan: "Menunggu tinjauan Manajer." },
        ],
      },
      {
        id: "PR-2026-0041",
        noPo: null,
        pemohon: "Hafeedz Rizkiy Amrullah",
        divisi: "Divisi Keuangan",
        barangId: "BRG-002",
        namaBarang: "Printer Laser Multifungsi Wi-Fi",
        kategori: "Perangkat IT",
        qty: 2,
        satuan: "Unit",
        estimasiHarga: 4200000,
        hargaFinal: null,
        vendor: "PT Nusantara Teknologi Mandiri",
        targetTanggal: "2026-12-05",
        alasan: "Penggantian printer ruang administrasi yang sudah rusak permanen.",
        tanggal: "29/11/2026",
        status: "PR_DISETUJUI",
        resi: null,
        penerimaan: null,
        history: [
          { waktu: "29/11/2026 10:05", aktor: "Hafeedz Rizkiy (Staf Divisi)", aksi: "Mengajukan PR-2026-0041", catatan: "Kebutuhan mendesak cetak dokumen." },
          { waktu: "29/11/2026 11:30", aktor: "Muhammad Billal Shidiq (Manajer)", aksi: "Menyetujui PR", catatan: "Layak diproses, silakan Purchasing cek anggaran." },
        ],
      },
      {
        id: "PR-2026-0040",
        noPo: "PO-2026-0018",
        pemohon: "Farhan Mujib Ghifary",
        divisi: "Divisi Umum",
        barangId: "BRG-004",
        namaBarang: "Paket ATK Kantor Lengkap (Kertas + Tinta)",
        kategori: "ATK & Operasional",
        qty: 10,
        satuan: "Paket",
        estimasiHarga: 650000,
        hargaFinal: 625000,
        vendor: "CV Mitra Kantor Sejahtera",
        targetTanggal: "2026-12-03",
        alasan: "Stok ATK bulanan untuk operasional 5 divisi kantor pusat.",
        tanggal: "28/11/2026",
        status: "DRAFT_PO",
        resi: null,
        penerimaan: null,
        history: [
          { waktu: "28/11/2026 08:40", aktor: "Farhan Mujib (Staf Divisi)", aksi: "Mengajukan PR-2026-0040", catatan: "Stok rutin bulanan." },
          { waktu: "28/11/2026 10:10", aktor: "Muhammad Billal Shidiq (Manajer)", aksi: "Menyetujui PR", catatan: "Sesuai kebutuhan rutin." },
          { waktu: "28/11/2026 14:20", aktor: "Muhammad Aiman Sayyaf (Purchasing)", aksi: "Menyusun Draft PO-2026-0018", catatan: "Anggaran tersedia, harga negosiasi Rp 625.000/paket. Menunggu persetujuan PO Manajer." },
        ],
      },
      {
        id: "PR-2026-0039",
        noPo: "PO-2026-0017",
        pemohon: "Hameed Rizki Amruddin",
        divisi: "Divisi IT",
        barangId: "BRG-003",
        namaBarang: "Monitor IPS 27 Inch Full HD",
        kategori: "Perangkat IT",
        qty: 4,
        satuan: "Unit",
        estimasiHarga: 2850000,
        hargaFinal: 2800000,
        vendor: "PT Nusantara Teknologi Mandiri",
        targetTanggal: "2026-12-02",
        alasan: "Penambahan layar kerja ganda untuk tim developer internal.",
        tanggal: "27/11/2026",
        status: "PO_TERBIT",
        resi: null,
        penerimaan: null,
        history: [
          { waktu: "27/11/2026 09:00", aktor: "Hameed Rizki (Staf Divisi)", aksi: "Mengajukan PR-2026-0039", catatan: "Monitor tambahan tim IT." },
          { waktu: "27/11/2026 10:15", aktor: "Muhammad Billal Shidiq (Manajer)", aksi: "Menyetujui PR", catatan: "Disetujui." },
          { waktu: "27/11/2026 13:00", aktor: "Muhammad Aiman Sayyaf (Purchasing)", aksi: "Menyusun Draft PO-2026-0017", catatan: "Anggaran disetujui." },
          { waktu: "27/11/2026 14:10", aktor: "Muhammad Billal Shidiq (Manajer)", aksi: "Menyetujui Draft PO", catatan: "PO sah untuk diterbitkan." },
          { waktu: "27/11/2026 15:00", aktor: "Muhammad Aiman Sayyaf (Purchasing)", aksi: "Menerbitkan & Mengirim PO ke Vendor", catatan: "Dikirim ke PT Nusantara Teknologi Mandiri." },
        ],
      },
      {
        id: "PR-2026-0038",
        noPo: "PO-2026-0016",
        pemohon: "Adrian Hanafi",
        divisi: "Divisi IT",
        barangId: "BRG-006",
        namaBarang: "Proyektor Ruang Rapat Full HD",
        kategori: "Elektronik Kantor",
        qty: 1,
        satuan: "Unit",
        estimasiHarga: 7400000,
        hargaFinal: 7200000,
        vendor: "PT Nusantara Teknologi Mandiri",
        targetTanggal: "2026-12-01",
        alasan: "Upgrade proyektor ruang rapat utama lantai 3.",
        tanggal: "26/11/2026",
        status: "DIKIRIM_VENDOR",
        resi: "JNE-CORP-9981204",
        penerimaan: null,
        history: [
          { waktu: "26/11/2026 09:30", aktor: "Adrian Hanafi (Staf Divisi)", aksi: "Mengajukan PR-2026-0038", catatan: "Upgrade fasilitas rapat." },
          { waktu: "26/11/2026 11:00", aktor: "Muhammad Billal Shidiq (Manajer)", aksi: "Menyetujui PR & PO-2026-0016", catatan: "Otorisasi lengkap." },
          { waktu: "26/11/2026 16:00", aktor: "PT Nusantara Teknologi Mandiri (Vendor)", aksi: "Konfirmasi Pesanan & Pengiriman", catatan: "Dikirim via kurir ekspres, Resi: JNE-CORP-9981204." },
        ],
      },
      {
        id: "PR-2026-0037",
        noPo: "PO-2026-0015",
        pemohon: "Sulaiman Albabili",
        divisi: "Divisi HRD",
        barangId: "BRG-005",
        namaBarang: "Kursi Kerja Ergonomis Mesh",
        kategori: "Furnitur Kantor",
        qty: 5,
        satuan: "Unit",
        estimasiHarga: 1850000,
        hargaFinal: 1800000,
        vendor: "PT Graha Furnitur Nusantara",
        targetTanggal: "2026-11-28",
        alasan: "Peremajaan kursi kerja staf HRD yang rusak.",
        tanggal: "24/11/2026",
        status: "SELESAI",
        resi: "LOG-GFN-44102",
        penerimaan: { tanggal: "28/11/2026 13:45", kondisi: "Baik / Sesuai", catatan: "5 unit diterima lengkap tanpa cacat." },
        history: [
          { waktu: "24/11/2026 08:30", aktor: "Sulaiman Albabili (Staf Divisi)", aksi: "Mengajukan PR-2026-0037", catatan: "Peremajaan kursi." },
          { waktu: "24/11/2026 10:00", aktor: "Muhammad Billal Shidiq (Manajer)", aksi: "Menyetujui PR & PO-2026-0015", catatan: "Disetujui." },
          { waktu: "25/11/2026 14:00", aktor: "PT Graha Furnitur Nusantara (Vendor)", aksi: "Konfirmasi Pengiriman", catatan: "Resi LOG-GFN-44102." },
          { waktu: "28/11/2026 13:45", aktor: "Sulaiman Albabili (Staf Divisi)", aksi: "Konfirmasi Penerimaan Barang", catatan: "Baik / Sesuai — Transaksi Selesai." },
        ],
      },
      {
        id: "PR-2026-0036",
        noPo: null,
        pemohon: "Hameed Rizki Amruddin",
        divisi: "Divisi Produksi",
        barangId: "BRG-001",
        namaBarang: "Laptop Kerja Intel Core i7 RAM 16GB",
        kategori: "Perangkat IT",
        qty: 6,
        satuan: "Unit",
        estimasiHarga: 12500000,
        hargaFinal: null,
        vendor: "PT Nusantara Teknologi Mandiri",
        targetTanggal: "2026-11-30",
        alasan: "Permintaan cadangan perangkat tambahan di luar rencana kuartal.",
        tanggal: "23/11/2026",
        status: "DITOLAK_PR",
        resi: null,
        penerimaan: null,
        history: [
          { waktu: "23/11/2026 11:20", aktor: "Hameed Rizki (Staf Divisi)", aksi: "Mengajukan PR-2026-0036", catatan: "Cadangan perangkat." },
          { waktu: "23/11/2026 15:10", aktor: "Muhammad Billal Shidiq (Manajer)", aksi: "Menolak PR", catatan: "Melebihi pagu kuartal Q4; ajukan ulang pada anggaran Q1 tahun depan." },
        ],
      },
    ],
    nextPrNum: 43,
    nextPoNum: 19,
  };
}

let state = loadState();
let currentRole = null;
let currentView = "dashboard";
let filterStatus = "ALL";
let searchQuery = "";
let sessionSeconds = 30 * 60;
let timerInterval = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return getInitialData();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function formatRupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function nowStamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function todayDate() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}

const STATUS_META = {
  MENUNGGU_PR: { label: "Menunggu Approval PR", cls: "b-amber" },
  PR_DISETUJUI: { label: "PR Disetujui (Proses PO)", cls: "b-blue" },
  DRAFT_PO: { label: "Draft PO (Menunggu Manajer)", cls: "b-purple" },
  PO_DISETUJUI: { label: "PO Disetujui (Siap Kirim)", cls: "b-teal" },
  PO_TERBIT: { label: "PO Terbit & Dikirim", cls: "b-teal" },
  KONFIRMASI_VENDOR: { label: "Dikonfirmasi Vendor", cls: "b-blue" },
  DIKIRIM_VENDOR: { label: "Dalam Pengiriman", cls: "b-rose" },
  SELESAI: { label: "Selesai (Diterima)", cls: "b-green" },
  DITOLAK_PR: { label: "Ditolak (PR)", cls: "b-red" },
  DITOLAK_PO: { label: "Ditolak (PO)", cls: "b-red" },
};

function statusBadge(st) {
  const m = STATUS_META[st] || { label: st, cls: "b-blue" };
  return `<span class="badge ${m.cls}">${m.label}</span>`;
}

function showToast(msg) {
  const wrap = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

// ============================================================================
// AUTH & NAVIGATION
// ============================================================================
function loginAs(role) {
  currentRole = role;
  document.getElementById("login-screen").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");
  document.getElementById("quick-role").value = role;
  startTimer();
  updateUserHeader();
  currentView = role === "vendor" ? "vendor_portal" : "dashboard";
  renderSidebar();
  renderView();
  showToast(`Masuk sebagai ${USERS[role].name} (${USERS[role].roleLabel})`);
}

function switchRole(role) {
  currentRole = role;
  updateUserHeader();
  const allowed = getMenusForRole(role).map((m) => m.id);
  if (!allowed.includes(currentView)) {
    currentView = allowed[0];
  }
  renderSidebar();
  renderView();
  showToast(`Beralih peran ke: ${USERS[role].roleLabel}`);
}

function logout() {
  currentRole = null;
  if (timerInterval) clearInterval(timerInterval);
  document.getElementById("app-shell").classList.add("hidden");
  document.getElementById("login-screen").classList.remove("hidden");
}

function resetDemoData() {
  state = getInitialData();
  saveState();
  renderSidebar();
  renderView();
  showToast("Data demo berhasil dikembalikan ke kondisi awal.");
}

function startTimer() {
  sessionSeconds = 30 * 60;
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    sessionSeconds = Math.max(0, sessionSeconds - 1);
    const m = String(Math.floor(sessionSeconds / 60)).padStart(2, "0");
    const s = String(sessionSeconds % 60).padStart(2, "0");
    const el = document.getElementById("session-timer");
    if (el) el.textContent = `${m}:${s}`;
  }, 1000);
}

function updateUserHeader() {
  const u = USERS[currentRole];
  document.getElementById("sidebar-avatar").textContent = u.avatar;
  document.getElementById("sidebar-name").textContent = u.name;
  document.getElementById("sidebar-role").textContent = u.roleLabel;
}

function getMenusForRole(role) {
  const cWaitPr = state.requests.filter((r) => r.status === "MENUNGGU_PR").length;
  const cWaitPo = state.requests.filter((r) => r.status === "DRAFT_PO").length;
  const cForPur = state.requests.filter((r) => ["PR_DISETUJUI", "PO_DISETUJUI"].includes(r.status)).length;
  const cForVnd = state.requests.filter((r) => ["PO_TERBIT", "KONFIRMASI_VENDOR"].includes(r.status)).length;
  const cForRcv = state.requests.filter((r) => r.status === "DIKIRIM_VENDOR").length;

  if (role === "staf") {
    return [
      { id: "dashboard", label: "Dashboard & Tracking", badge: 0 },
      { id: "create_pr", label: "+ Ajukan Permintaan (PR)", badge: 0 },
      { id: "penerimaan", label: "Konfirmasi Penerimaan", badge: cForRcv },
    ];
  }
  if (role === "manajer") {
    return [
      { id: "dashboard", label: "Dashboard & Tracking", badge: 0 },
      { id: "approval", label: "Persetujuan PR & PO", badge: cWaitPr + cWaitPo },
      { id: "laporan", label: "Laporan & Audit", badge: 0 },
    ];
  }
  if (role === "purchasing") {
    return [
      { id: "dashboard", label: "Dashboard & Tracking", badge: 0 },
      { id: "purchasing_po", label: "Proses PR & Terbitkan PO", badge: cForPur },
      { id: "master_data", label: "Katalog Barang & Vendor", badge: 0 },
      { id: "laporan", label: "Laporan & Audit", badge: 0 },
    ];
  }
  return [
    { id: "vendor_portal", label: "Portal Pesanan PO (Vendor)", badge: cForVnd },
    { id: "dashboard", label: "Ringkasan Status PO", badge: 0 },
  ];
}

function renderSidebar() {
  const nav = document.getElementById("sidebar-nav");
  const menus = getMenusForRole(currentRole);
  nav.innerHTML = menus
    .map(
      (m) => `
      <button class="nav-item ${currentView === m.id ? "active" : ""}" onclick="goView('${m.id}')">
        <span>${m.label}</span>
        ${m.badge > 0 ? `<span class="nav-badge">${m.badge}</span>` : ""}
      </button>`
    )
    .join("");
}

function goView(viewId) {
  currentView = viewId;
  renderSidebar();
  renderView();
}

// ============================================================================
// VIEW ROUTER
// ============================================================================
function renderView() {
  const titleEl = document.getElementById("page-title");
  const subEl = document.getElementById("page-subtitle");
  const root = document.getElementById("view-container");

  if (currentView === "dashboard") {
    titleEl.textContent = "Dashboard & Tracking Pengadaan (Real-Time)";
    subEl.textContent = "Pantau ringkasan PR, persetujuan berjenjang Manajer & Keuangan, penerbitan PO, dan pengiriman.";
    root.innerHTML = renderDashboardHTML();
  } else if (currentView === "create_pr") {
    titleEl.textContent = "Form Pengajuan Permintaan Barang (Purchase Request)";
    subEl.textContent = "Isi rincian kebutuhan barang unit/divisi. Pengajuan otomatis diteruskan ke Manajer.";
    root.innerHTML = renderCreatePrHTML();
  } else if (currentView === "approval") {
    titleEl.textContent = "Persetujuan PR & Draft Purchase Order";
    subEl.textContent = "Tinjau kelayakan pengajuan barang (PR) dan berikan otorisasi akhir sebelum PO dikirim ke Vendor.";
    root.innerHTML = renderApprovalHTML();
  } else if (currentView === "purchasing_po") {
    titleEl.textContent = "Pemrosesan PR, Cek Anggaran & Penerbitan PO";
    subEl.textContent = "Susun draft PO dari PR disetujui, kirim ke Manajer untuk otorisasi, lalu terbitkan PO ke Vendor.";
    root.innerHTML = renderPurchasingPoHTML();
  } else if (currentView === "master_data") {
    titleEl.textContent = "Kelola Master Katalog Barang & Vendor";
    subEl.textContent = "Tambah atau pantau data katalog barang referensi serta mitra pemasok resmi perusahaan.";
    root.innerHTML = renderMasterDataHTML();
  } else if (currentView === "vendor_portal") {
    titleEl.textContent = "Portal Vendor / Supplier — Pesanan PO Masuk";
    subEl.textContent = "Terima dokumen Purchase Order resmi, konfirmasi kesiapan pesanan, dan perbarui status pengiriman.";
    root.innerHTML = renderVendorPortalHTML();
  } else if (currentView === "penerimaan") {
    titleEl.textContent = "Konfirmasi Penerimaan Barang";
    subEl.textContent = "Verifikasi kondisi fisik barang yang telah dikirim Vendor untuk menutup siklus pengadaan.";
    root.innerHTML = renderPenerimaanHTML();
  } else if (currentView === "laporan") {
    titleEl.textContent = "Laporan Rekapitulasi & Jejak Audit Pengadaan";
    subEl.textContent = "Analisis status transaksi, total realisasi nilai PO, riwayat persetujuan, serta ekspor CSV/PDF.";
    root.innerHTML = renderLaporanHTML();
  }
}

// ============================================================================
// 1. DASHBOARD & TRACKING
// ============================================================================
function renderDashboardHTML() {
  const reqs = state.requests;
  const cMenunggu = reqs.filter((r) => ["MENUNGGU_PR", "DRAFT_PO"].includes(r.status)).length;
  const cDisetujui = reqs.filter((r) => ["PR_DISETUJUI", "PO_DISETUJUI"].includes(r.status)).length;
  const cDitolak = reqs.filter((r) => ["DITOLAK_PR", "DITOLAK_PO"].includes(r.status)).length;
  const cPoSelesai = reqs.filter((r) => ["PO_TERBIT", "KONFIRMASI_VENDOR", "DIKIRIM_VENDOR", "SELESAI"].includes(r.status)).length;

  const filtered = reqs.filter((r) => {
    const matchStatus = filterStatus === "ALL" || r.status === filterStatus;
    const q = searchQuery.toLowerCase();
    const matchQ =
      !q ||
      r.id.toLowerCase().includes(q) ||
      (r.noPo || "").toLowerCase().includes(q) ||
      r.namaBarang.toLowerCase().includes(q) ||
      r.divisi.toLowerCase().includes(q) ||
      r.pemohon.toLowerCase().includes(q);
    return matchStatus && matchQ;
  });

  return `
    <div class="kpi-grid">
      <div class="kpi-card amber">
        <div class="kpi-label">Menunggu Approval</div>
        <div class="kpi-value">${cMenunggu}</div>
        <div class="kpi-sub">PR &amp; Draft PO menunggu Manajer</div>
      </div>
      <div class="kpi-card blue">
        <div class="kpi-label">Disetujui / Proses PO</div>
        <div class="kpi-value">${cDisetujui}</div>
        <div class="kpi-sub">Siap diproses Tim Purchasing</div>
      </div>
      <div class="kpi-card red">
        <div class="kpi-label">Ditolak</div>
        <div class="kpi-value">${cDitolak}</div>
        <div class="kpi-sub">Tercatat dengan alasan di laporan</div>
      </div>
      <div class="kpi-card green">
        <div class="kpi-label">PO Terbit &amp; Selesai</div>
        <div class="kpi-value">${cPoSelesai}</div>
        <div class="kpi-sub">Proses vendor hingga barang diterima</div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head">
        <div>
          <h3>Daftar Pengajuan &amp; Status Pengadaan Terbaru</h3>
          <p>Klik tombol aksi sesuai kewenangan peran Anda, atau klik Detail untuk melihat jejak audit.</p>
        </div>
        <div class="toolbar">
          <input class="input-search" type="text" placeholder="Cari No. PR / PO / Barang..." value="${searchQuery}" oninput="onSearch(this.value)" />
          <select class="select-filter" onchange="onFilter(this.value)">
            <option value="ALL" ${filterStatus === "ALL" ? "selected" : ""}>Semua Status</option>
            ${Object.keys(STATUS_META)
              .map((k) => `<option value="${k}" ${filterStatus === k ? "selected" : ""}>${STATUS_META[k].label}</option>`)
              .join("")}
          </select>
          ${currentRole === "staf" ? `<button class="btn btn-primary" onclick="goView('create_pr')">+ Ajukan PR Baru</button>` : ""}
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>No. PR / PO</th>
              <th>Pemohon &amp; Divisi</th>
              <th>Barang &amp; Qty</th>
              <th>Nilai Estimasi / PO</th>
              <th>Status</th>
              <th>Tanggal</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${
              filtered.length === 0
                ? `<tr><td colspan="7" class="empty-state">Tidak ada data pengajuan yang sesuai filter.</td></tr>`
                : filtered
                    .map((r) => {
                      const nilai = (r.hargaFinal || r.estimasiHarga) * r.qty;
                      return `
                      <tr>
                        <td>
                          <strong>${r.id}</strong>
                          ${r.noPo ? `<div style="font-size:11.5px;color:#0F766E;font-weight:700">${r.noPo}</div>` : ""}
                        </td>
                        <td>
                          <div><strong>${r.pemohon}</strong></div>
                          <div style="font-size:11.5px;color:#64748B">${r.divisi}</div>
                        </td>
                        <td>
                          <div>${r.namaBarang}</div>
                          <div style="font-size:11.5px;color:#64748B">${r.qty} ${r.satuan} &bull; ${r.vendor}</div>
                        </td>
                        <td><strong>${formatRupiah(nilai)}</strong></td>
                        <td>${statusBadge(r.status)}</td>
                        <td>${r.tanggal}</td>
                        <td>
                          <div class="action-group">
                            <button class="btn btn-sm btn-outline" onclick="openDetailModal('${r.id}')">Detail</button>
                            ${r.noPo ? `<button class="btn btn-sm btn-outline" onclick="openPoModal('${r.id}')">Dok. PO</button>` : ""}
                            ${renderQuickAction(r)}
                          </div>
                        </td>
                      </tr>`;
                    })
                    .join("")
            }
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderQuickAction(r) {
  if (currentRole === "manajer" && r.status === "MENUNGGU_PR") {
    return `<button class="btn btn-sm btn-primary" onclick="openApprovalModal('${r.id}', 'PR')">Tinjau PR</button>`;
  }
  if (currentRole === "manajer" && r.status === "DRAFT_PO") {
    return `<button class="btn btn-sm btn-amber" onclick="openApprovalModal('${r.id}', 'PO')">Tinjau PO</button>`;
  }
  if (currentRole === "purchasing" && r.status === "PR_DISETUJUI") {
    return `<button class="btn btn-sm btn-primary" onclick="openDraftPoModal('${r.id}')">Buat Draft PO</button>`;
  }
  if (currentRole === "purchasing" && r.status === "PO_DISETUJUI") {
    return `<button class="btn btn-sm btn-success" onclick="issuePo('${r.id}')">Terbitkan &amp; Kirim PO</button>`;
  }
  if (currentRole === "vendor" && r.status === "PO_TERBIT") {
    return `<button class="btn btn-sm btn-primary" onclick="vendorConfirmOrder('${r.id}')">Konfirmasi Pesanan</button>`;
  }
  if (currentRole === "vendor" && r.status === "KONFIRMASI_VENDOR") {
    return `<button class="btn btn-sm btn-amber" onclick="openShipModal('${r.id}')">Kirim Barang</button>`;
  }
  if (currentRole === "staf" && r.status === "DIKIRIM_VENDOR") {
    return `<button class="btn btn-sm btn-success" onclick="openReceiveModal('${r.id}')">Konfirmasi Terima</button>`;
  }
  return "";
}

function onSearch(val) {
  searchQuery = val;
  renderView();
}

function onFilter(val) {
  filterStatus = val;
  renderView();
}

// ============================================================================
// 2. FORM PENGAJUAN PR (STAF DIVISI)
// ============================================================================
function renderCreatePrHTML() {
  const nextNo = `PR-2026-${String(state.nextPrNum).padStart(4, "0")}`;
  return `
    <div class="panel">
      <div class="panel-head">
        <div>
          <h3>Formulir Purchase Request (PR) Baru</h3>
          <p>Field bertanda (*) wajib diisi. Sistem akan otomatis membuat nomor PR dan meneruskannya ke Manajer.</p>
        </div>
        <span class="badge b-blue">Nomor Otomatis: ${nextNo}</span>
      </div>

      <form onsubmit="submitPr(event)">
        <div class="form-grid">
          <div class="form-group">
            <label for="pr-barang">Pilih Barang dari Katalog *</label>
            <select id="pr-barang" required onchange="onCatalogSelect(this.value)">
              <option value="">-- Pilih Barang --</option>
              ${state.catalog
                .map((b) => `<option value="${b.id}">${b.nama} (${formatRupiah(b.harga)}/${b.satuan})</option>`)
                .join("")}
            </select>
          </div>
          <div class="form-group">
            <label for="pr-kategori">Kategori Barang *</label>
            <input id="pr-kategori" type="text" readonly placeholder="Terisi otomatis dari katalog" />
          </div>

          <div class="form-group">
            <label for="pr-qty">Jumlah (Qty) *</label>
            <input id="pr-qty" type="number" min="1" value="1" required oninput="updatePrEstimate()" />
          </div>
          <div class="form-group">
            <label for="pr-satuan">Satuan *</label>
            <input id="pr-satuan" type="text" readonly placeholder="Unit / Paket / Box" />
          </div>

          <div class="form-group">
            <label for="pr-vendor">Vendor / Supplier Pilihan (Opsional)</label>
            <select id="pr-vendor">
              ${state.vendors.map((v) => `<option value="${v.nama}">${v.nama}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label for="pr-tanggal">Target Tanggal Dibutuhkan *</label>
            <input id="pr-tanggal" type="date" value="2026-12-10" required />
          </div>

          <div class="form-group">
            <label for="pr-estimasi">Estimasi Total Nilai (Otomatis)</label>
            <input id="pr-estimasi" type="text" readonly value="Rp 0" />
          </div>
          <div class="form-group">
            <label for="pr-divisi">Unit / Divisi Pemohon *</label>
            <input id="pr-divisi" type="text" value="${USERS.staf.divisi}" required />
          </div>

          <div class="form-group full">
            <label for="pr-alasan">Alasan / Keterangan Kebutuhan *</label>
            <textarea id="pr-alasan" rows="3" required placeholder="Jelaskan urgensi dan spesifikasi kebutuhan barang untuk ditinjau Manajer..."></textarea>
          </div>
        </div>

        <div class="form-actions">
          <button type="button" class="btn btn-outline" onclick="goView('dashboard')">Batal</button>
          <button type="submit" class="btn btn-primary">Kirim Permintaan Barang (PR)</button>
        </div>
      </form>
    </div>
  `;
}

function onCatalogSelect(brgId) {
  const b = state.catalog.find((x) => x.id === brgId);
  if (!b) return;
  document.getElementById("pr-kategori").value = b.kategori;
  document.getElementById("pr-satuan").value = b.satuan;
  updatePrEstimate();
}

function updatePrEstimate() {
  const brgId = document.getElementById("pr-barang")?.value;
  const qty = Number(document.getElementById("pr-qty")?.value || 0);
  const b = state.catalog.find((x) => x.id === brgId);
  const est = b ? b.harga * qty : 0;
  const el = document.getElementById("pr-estimasi");
  if (el) el.value = formatRupiah(est);
}

function submitPr(e) {
  e.preventDefault();
  const brgId = document.getElementById("pr-barang").value;
  const b = state.catalog.find((x) => x.id === brgId);
  const qty = Number(document.getElementById("pr-qty").value);
  if (!b || qty <= 0) return showToast("Pilih barang dan pastikan jumlah > 0.");

  const newId = `PR-2026-${String(state.nextPrNum++).padStart(4, "0")}`;
  const req = {
    id: newId,
    noPo: null,
    pemohon: USERS.staf.name,
    divisi: document.getElementById("pr-divisi").value.trim(),
    barangId: b.id,
    namaBarang: b.nama,
    kategori: b.kategori,
    qty,
    satuan: b.satuan,
    estimasiHarga: b.harga,
    hargaFinal: null,
    vendor: document.getElementById("pr-vendor").value,
    targetTanggal: document.getElementById("pr-tanggal").value,
    alasan: document.getElementById("pr-alasan").value.trim(),
    tanggal: todayDate(),
    status: "MENUNGGU_PR",
    resi: null,
    penerimaan: null,
    history: [
      { waktu: nowStamp(), aktor: `${USERS.staf.name} (Staf Divisi)`, aksi: `Mengajukan Permintaan Barang (${newId})`, catatan: "Menunggu persetujuan Manajer." },
    ],
  };
  state.requests.unshift(req);
  saveState();
  showToast(`Berhasil! ${newId} dikirim ke Manajer untuk persetujuan.`);
  goView("dashboard");
}

// ============================================================================
// 3. PERSETUJUAN PR & DRAFT PO (MANAJER)
// ============================================================================
function renderApprovalHTML() {
  const waitPr = state.requests.filter((r) => r.status === "MENUNGGU_PR");
  const waitPo = state.requests.filter((r) => r.status === "DRAFT_PO");

  return `
    <div class="info-strip">
      <strong>Alur Otorisasi Manajer:</strong> (1) Menyetujui/menolak pengajuan <strong>PR</strong> sebelum diteruskan ke Purchasing, dan (2) Memverifikasi <strong>Draft PO</strong> hasil pengecekan anggaran Purchasing sebelum PO resmi dikirim ke Vendor.
    </div>

    <div class="panel">
      <div class="panel-head">
        <div>
          <h3>1. Antrean Persetujuan Permintaan Barang (PR)</h3>
          <p>Tinjau detail kebutuhan unit kerja sebelum diproses oleh Tim Purchasing.</p>
        </div>
        <span class="badge b-amber">${waitPr.length} Menunggu</span>
      </div>
      ${
        waitPr.length === 0
          ? `<div class="empty-state">Tidak ada pengajuan PR yang menunggu persetujuan saat ini.</div>`
          : `<div class="table-wrap"><table>
              <thead><tr><th>No. PR</th><th>Pemohon / Divisi</th><th>Barang &amp; Qty</th><th>Estimasi Nilai</th><th>Alasan</th><th>Keputusan</th></tr></thead>
              <tbody>
                ${waitPr
                  .map(
                    (r) => `
                  <tr>
                    <td><strong>${r.id}</strong></td>
                    <td>${r.pemohon}<br/><small style="color:#64748B">${r.divisi}</small></td>
                    <td>${r.namaBarang}<br/><small style="color:#64748B">${r.qty} ${r.satuan}</small></td>
                    <td><strong>${formatRupiah(r.estimasiHarga * r.qty)}</strong></td>
                    <td style="max-width:240px">${r.alasan}</td>
                    <td>
                      <button class="btn btn-sm btn-primary" onclick="openApprovalModal('${r.id}', 'PR')">Tinjau &amp; Putuskan</button>
                    </td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table></div>`
      }
    </div>

    <div class="panel">
      <div class="panel-head">
        <div>
          <h3>2. Antrean Otorisasi Draft Purchase Order (PO)</h3>
          <p>Verifikasi final harga, vendor, dan nilai PO yang telah disiapkan Tim Purchasing.</p>
        </div>
        <span class="badge b-purple">${waitPo.length} Menunggu</span>
      </div>
      ${
        waitPo.length === 0
          ? `<div class="empty-state">Tidak ada Draft PO yang menunggu otorisasi saat ini.</div>`
          : `<div class="table-wrap"><table>
              <thead><tr><th>No. PO / PR</th><th>Barang &amp; Qty</th><th>Vendor Terpilih</th><th>Total Nilai PO</th><th>Keputusan</th></tr></thead>
              <tbody>
                ${waitPo
                  .map(
                    (r) => `
                  <tr>
                    <td><strong>${r.noPo}</strong><br/><small style="color:#64748B">${r.id}</small></td>
                    <td>${r.namaBarang} (${r.qty} ${r.satuan})</td>
                    <td>${r.vendor}</td>
                    <td><strong>${formatRupiah((r.hargaFinal || r.estimasiHarga) * r.qty)}</strong></td>
                    <td>
                      <button class="btn btn-sm btn-amber" onclick="openApprovalModal('${r.id}', 'PO')">Verifikasi Draft PO</button>
                    </td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table></div>`
      }
    </div>
  `;
}

function openApprovalModal(reqId, stage) {
  const r = state.requests.find((x) => x.id === reqId);
  if (!r) return;
  const nilai = (stage === "PO" ? r.hargaFinal || r.estimasiHarga : r.estimasiHarga) * r.qty;
  openModal(
    stage === "PR" ? `Persetujuan PR — ${r.id}` : `Otorisasi Draft PO — ${r.noPo}`,
    `
      <div class="detail-grid">
        <div class="detail-item"><small>Nomor Dokumen</small><strong>${stage === "PO" ? `${r.noPo} (Ref: ${r.id})` : r.id}</strong></div>
        <div class="detail-item"><small>Pemohon / Divisi</small><strong>${r.pemohon} (${r.divisi})</strong></div>
        <div class="detail-item"><small>Barang &amp; Jumlah</small><strong>${r.namaBarang} — ${r.qty} ${r.satuan}</strong></div>
        <div class="detail-item"><small>${stage === "PO" ? "Total Nilai PO Final" : "Estimasi Nilai"}</small><strong>${formatRupiah(nilai)}</strong></div>
        <div class="detail-item"><small>Vendor</small><strong>${r.vendor}</strong></div>
        <div class="detail-item"><small>Alasan Kebutuhan</small><strong>${r.alasan}</strong></div>
      </div>
      <div class="form-group">
        <label for="app-note">Catatan Persetujuan / Alasan Penolakan (wajib jika ditolak)</label>
        <textarea id="app-note" rows="3" placeholder="Tuliskan catatan keputusan Manajer..."></textarea>
      </div>
    `,
    `
      <button class="btn btn-outline" onclick="closeModal()">Batal</button>
      <button class="btn btn-danger" onclick="decideApproval('${r.id}', '${stage}', false)">Tolak ${stage}</button>
      <button class="btn btn-success" onclick="decideApproval('${r.id}', '${stage}', true)">Setujui ${stage}</button>
    `
  );
}

function decideApproval(reqId, stage, approved) {
  const r = state.requests.find((x) => x.id === reqId);
  const note = document.getElementById("app-note").value.trim();
  if (!approved && !note) {
    showToast("Mohon isi alasan penolakan terlebih dahulu.");
    return;
  }
  if (stage === "PR") {
    r.status = approved ? "PR_DISETUJUI" : "DITOLAK_PR";
  } else {
    r.status = approved ? "PO_DISETUJUI" : "DITOLAK_PO";
  }
  r.history.push({
    waktu: nowStamp(),
    aktor: `${USERS.manajer.name} (Manajer)`,
    aksi: approved ? `Menyetujui ${stage}` : `Menolak ${stage}`,
    catatan: note || (approved ? `Disetujui untuk diproses ke tahap berikutnya.` : "Ditolak."),
  });
  saveState();
  closeModal();
  renderSidebar();
  renderView();
  showToast(approved ? `${stage} ${stage === "PO" ? r.noPo : r.id} berhasil disetujui.` : `${stage} ditolak & notifikasi dikirim ke pemohon.`);
}

// ============================================================================
// 4. PURCHASING: BUAT DRAFT PO & TERBITKAN PO
// ============================================================================
function renderPurchasingPoHTML() {
  const readyDraft = state.requests.filter((r) => r.status === "PR_DISETUJUI");
  const readySend = state.requests.filter((r) => r.status === "PO_DISETUJUI");

  return `
    <div class="panel">
      <div class="panel-head">
        <div>
          <h3>1. PR Disetujui Manajer — Cek Anggaran &amp; Siapkan Draft PO</h3>
          <p>Verifikasi pagu anggaran, pilih vendor final, dan kirimkan draft PO untuk otorisasi Manajer.</p>
        </div>
        <span class="badge b-blue">${readyDraft.length} Siap Diproses</span>
      </div>
      ${
        readyDraft.length === 0
          ? `<div class="empty-state">Semua PR yang disetujui sudah dibuatkan Draft PO.</div>`
          : `<div class="table-wrap"><table>
              <thead><tr><th>No. PR</th><th>Pemohon / Divisi</th><th>Barang &amp; Qty</th><th>Estimasi Total</th><th>Aksi</th></tr></thead>
              <tbody>
                ${readyDraft
                  .map(
                    (r) => `
                  <tr>
                    <td><strong>${r.id}</strong></td>
                    <td>${r.pemohon} (${r.divisi})</td>
                    <td>${r.namaBarang} (${r.qty} ${r.satuan})</td>
                    <td><strong>${formatRupiah(r.estimasiHarga * r.qty)}</strong></td>
                    <td><button class="btn btn-sm btn-primary" onclick="openDraftPoModal('${r.id}')">Cek Anggaran &amp; Buat Draft PO</button></td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table></div>`
      }
    </div>

    <div class="panel">
      <div class="panel-head">
        <div>
          <h3>2. PO Disetujui Manajer — Terbitkan &amp; Kirim ke Vendor</h3>
          <p>Dokumen PO yang telah mendapat otorisasi Manajer siap dikirimkan resmi ke Vendor.</p>
        </div>
        <span class="badge b-teal">${readySend.length} Siap Dikirim</span>
      </div>
      ${
        readySend.length === 0
          ? `<div class="empty-state">Belum ada PO yang menunggu pengiriman ke Vendor.</div>`
          : `<div class="table-wrap"><table>
              <thead><tr><th>No. PO</th><th>Barang &amp; Qty</th><th>Vendor Tujuan</th><th>Total Nilai PO</th><th>Aksi</th></tr></thead>
              <tbody>
                ${readySend
                  .map(
                    (r) => `
                  <tr>
                    <td><strong>${r.noPo}</strong><br/><small style="color:#64748B">Ref: ${r.id}</small></td>
                    <td>${r.namaBarang} (${r.qty} ${r.satuan})</td>
                    <td>${r.vendor}</td>
                    <td><strong>${formatRupiah(r.hargaFinal * r.qty)}</strong></td>
                    <td>
                      <div class="action-group">
                        <button class="btn btn-sm btn-outline" onclick="openPoModal('${r.id}')">Preview PO</button>
                        <button class="btn btn-sm btn-success" onclick="issuePo('${r.id}')">Terbitkan &amp; Kirim ke Vendor</button>
                      </div>
                    </td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table></div>`
      }
    </div>
  `;
}

function openDraftPoModal(reqId) {
  const r = state.requests.find((x) => x.id === reqId);
  const nextPo = `PO-2026-${String(state.nextPoNum).padStart(4, "0")}`;
  openModal(
    `Susun Draft Purchase Order — ${nextPo}`,
    `
      <div class="detail-grid">
        <div class="detail-item"><small>Referensi PR</small><strong>${r.id}</strong></div>
        <div class="detail-item"><small>Barang &amp; Kuantitas</small><strong>${r.namaBarang} (${r.qty} ${r.satuan})</strong></div>
      </div>
      <div class="form-grid">
        <div class="form-group full">
          <label for="po-vendor">Vendor / Supplier Resmi *</label>
          <select id="po-vendor">
            ${state.vendors
              .map((v) => `<option value="${v.nama}" ${v.nama === r.vendor ? "selected" : ""}>${v.nama} (${v.kontak})</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group">
          <label for="po-harga">Harga Satuan Final (Rp) *</label>
          <input id="po-harga" type="number" min="1000" value="${r.estimasiHarga}" oninput="document.getElementById('po-total').value = formatRupiah(this.value * ${r.qty})" />
        </div>
        <div class="form-group">
          <label for="po-total">Total Nilai PO (Otomatis)</label>
          <input id="po-total" type="text" readonly value="${formatRupiah(r.estimasiHarga * r.qty)}" />
        </div>
        <div class="form-group full">
          <label for="po-note">Catatan Verifikasi Anggaran</label>
          <input id="po-note" type="text" value="Anggaran divisi tersedia &amp; sesuai pagu pengadaan Q4." />
        </div>
      </div>
    `,
    `
      <button class="btn btn-outline" onclick="closeModal()">Batal</button>
      <button class="btn btn-primary" onclick="saveDraftPo('${r.id}')">Simpan &amp; Kirim Draft PO ke Manajer</button>
    `
  );
}

function saveDraftPo(reqId) {
  const r = state.requests.find((x) => x.id === reqId);
  const harga = Number(document.getElementById("po-harga").value);
  if (harga <= 0) return showToast("Harga satuan final harus > 0.");

  const poNo = `PO-2026-${String(state.nextPoNum++).padStart(4, "0")}`;
  r.noPo = poNo;
  r.vendor = document.getElementById("po-vendor").value;
  r.hargaFinal = harga;
  r.status = "DRAFT_PO";
  r.history.push({
    waktu: nowStamp(),
    aktor: `${USERS.purchasing.name} (Purchasing)`,
    aksi: `Menyusun Draft ${poNo}`,
    catatan: `${document.getElementById("po-note").value} Total: ${formatRupiah(harga * r.qty)}. Dikirim ke Manajer.`,
  });
  saveState();
  closeModal();
  renderSidebar();
  renderView();
  showToast(`Draft ${poNo} berhasil dikirim ke Manajer untuk otorisasi.`);
}

function issuePo(reqId) {
  const r = state.requests.find((x) => x.id === reqId);
  r.status = "PO_TERBIT";
  r.history.push({
    waktu: nowStamp(),
    aktor: `${USERS.purchasing.name} (Purchasing)`,
    aksi: `Menerbitkan & Mengirim ${r.noPo} ke Vendor`,
    catatan: `Dokumen PO resmi dikirim ke ${r.vendor}.`,
  });
  saveState();
  renderSidebar();
  renderView();
  showToast(`${r.noPo} resmi diterbitkan dan dikirim ke ${r.vendor}!`);
}

// ============================================================================
// 5. MASTER KATALOG & VENDOR (PURCHASING)
// ============================================================================
function renderMasterDataHTML() {
  return `
    <div class="panel">
      <div class="panel-head">
        <div>
          <h3>Master Katalog Barang (${state.catalog.length} Item)</h3>
          <p>Data referensi barang yang muncul otomatis pada Form Permintaan Barang (PR).</p>
        </div>
        <button class="btn btn-primary" onclick="openAddCatalogModal()">+ Tambah Barang</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Kode</th><th>Nama Barang</th><th>Kategori</th><th>Satuan</th><th>Harga Estimasi</th><th>Stok</th></tr></thead>
          <tbody>
            ${state.catalog
              .map(
                (b) => `
              <tr>
                <td><strong>${b.id}</strong></td>
                <td>${b.nama}</td>
                <td><span class="badge b-teal">${b.kategori}</span></td>
                <td>${b.satuan}</td>
                <td><strong>${formatRupiah(b.harga)}</strong></td>
                <td>${b.stok}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head">
        <div>
          <h3>Master Vendor / Supplier (${state.vendors.length} Mitra)</h3>
          <p>Daftar pemasok resmi perusahaan untuk penerbitan Purchase Order.</p>
        </div>
        <button class="btn btn-amber" onclick="openAddVendorModal()">+ Tambah Vendor</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Kode</th><th>Nama Vendor</th><th>Telepon</th><th>Email</th><th>Alamat</th></tr></thead>
          <tbody>
            ${state.vendors
              .map(
                (v) => `
              <tr>
                <td><strong>${v.id}</strong></td>
                <td><strong>${v.nama}</strong></td>
                <td>${v.kontak}</td>
                <td>${v.email}</td>
                <td>${v.alamat}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function openAddCatalogModal() {
  openModal(
    "Tambah Barang Baru ke Katalog",
    `
      <div class="form-grid">
        <div class="form-group full"><label>Nama Barang *</label><input id="cat-nama" type="text" placeholder="Contoh: Scanner Dokumen A4" /></div>
        <div class="form-group"><label>Kategori *</label><input id="cat-kat" type="text" value="Perangkat IT" /></div>
        <div class="form-group"><label>Satuan *</label><input id="cat-sat" type="text" value="Unit" /></div>
        <div class="form-group"><label>Harga Estimasi (Rp) *</label><input id="cat-hrg" type="number" min="1000" value="1500000" /></div>
        <div class="form-group"><label>Stok Awal</label><input id="cat-stok" type="number" min="0" value="5" /></div>
      </div>
    `,
    `
      <button class="btn btn-outline" onclick="closeModal()">Batal</button>
      <button class="btn btn-primary" onclick="saveNewCatalog()">Simpan Barang</button>
    `
  );
}

function saveNewCatalog() {
  const nama = document.getElementById("cat-nama").value.trim();
  const harga = Number(document.getElementById("cat-hrg").value);
  if (!nama || harga <= 0) return showToast("Nama barang & harga wajib diisi.");
  const id = `BRG-${String(state.catalog.length + 1).padStart(3, "0")}`;
  state.catalog.push({
    id,
    nama,
    kategori: document.getElementById("cat-kat").value.trim() || "Umum",
    satuan: document.getElementById("cat-sat").value.trim() || "Unit",
    harga,
    stok: Number(document.getElementById("cat-stok").value || 0),
  });
  saveState();
  closeModal();
  renderView();
  showToast(`Barang ${nama} (${id}) ditambahkan ke katalog.`);
}

function openAddVendorModal() {
  openModal(
    "Tambah Mitra Vendor / Supplier",
    `
      <div class="form-grid">
        <div class="form-group full"><label>Nama Vendor *</label><input id="vnd-nama" type="text" placeholder="Contoh: PT Solusi Logistik Prima" /></div>
        <div class="form-group"><label>Telepon *</label><input id="vnd-telp" type="text" placeholder="021-8890123" /></div>
        <div class="form-group"><label>Email *</label><input id="vnd-email" type="email" placeholder="order@vendor.co.id" /></div>
        <div class="form-group full"><label>Alamat</label><input id="vnd-almt" type="text" placeholder="Alamat kantor vendor..." /></div>
      </div>
    `,
    `
      <button class="btn btn-outline" onclick="closeModal()">Batal</button>
      <button class="btn btn-amber" onclick="saveNewVendor()">Simpan Vendor</button>
    `
  );
}

function saveNewVendor() {
  const nama = document.getElementById("vnd-nama").value.trim();
  if (!nama) return showToast("Nama vendor wajib diisi.");
  const id = `VND-${String(state.vendors.length + 1).padStart(2, "0")}`;
  state.vendors.push({
    id,
    nama,
    kontak: document.getElementById("vnd-telp").value.trim() || "-",
    email: document.getElementById("vnd-email").value.trim() || "-",
    alamat: document.getElementById("vnd-almt").value.trim() || "-",
  });
  saveState();
  closeModal();
  renderView();
  showToast(`Vendor ${nama} berhasil ditambahkan.`);
}

// ============================================================================
// 6. PORTAL VENDOR / SUPPLIER
// ============================================================================
function renderVendorPortalHTML() {
  const poList = state.requests.filter((r) =>
    ["PO_TERBIT", "KONFIRMASI_VENDOR", "DIKIRIM_VENDOR", "SELESAI"].includes(r.status)
  );

  return `
    <div class="info-strip">
      <strong>Alur Vendor / Supplier:</strong> Menerima dokumen PO resmi dari Purchasing &rarr; Klik <strong>Konfirmasi Pesanan</strong> &rarr; Klik <strong>Konfirmasi Pengiriman</strong> beserta nomor resi agar Staf Divisi dapat menerima barang.
    </div>

    <div class="panel">
      <div class="panel-head">
        <div>
          <h3>Daftar Purchase Order (PO) Resmi</h3>
          <p>Menampilkan seluruh PO yang telah diterbitkan untuk diproses dan dikirimkan.</p>
        </div>
        <span class="badge b-rose">${poList.length} Dokumen PO</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>No. PO</th><th>Barang &amp; Qty</th><th>Vendor</th><th>Total Nilai</th><th>Status</th><th>Aksi Vendor</th></tr></thead>
          <tbody>
            ${poList
              .map(
                (r) => `
              <tr>
                <td><strong>${r.noPo}</strong><br/><small style="color:#64748B">Ref: ${r.id}</small></td>
                <td>${r.namaBarang} (${r.qty} ${r.satuan})</td>
                <td>${r.vendor}</td>
                <td><strong>${formatRupiah((r.hargaFinal || r.estimasiHarga) * r.qty)}</strong></td>
                <td>${statusBadge(r.status)}</td>
                <td>
                  <div class="action-group">
                    <button class="btn btn-sm btn-outline" onclick="openPoModal('${r.id}')">Lihat PO</button>
                    ${r.status === "PO_TERBIT" ? `<button class="btn btn-sm btn-primary" onclick="vendorConfirmOrder('${r.id}')">Konfirmasi Pesanan</button>` : ""}
                    ${r.status === "KONFIRMASI_VENDOR" ? `<button class="btn btn-sm btn-amber" onclick="openShipModal('${r.id}')">Konfirmasi Pengiriman</button>` : ""}
                  </div>
                </td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function vendorConfirmOrder(reqId) {
  const r = state.requests.find((x) => x.id === reqId);
  r.status = "KONFIRMASI_VENDOR";
  r.history.push({
    waktu: nowStamp(),
    aktor: `${r.vendor} (Vendor)`,
    aksi: `Mengonfirmasi Pesanan ${r.noPo}`,
    catatan: "Stok tersedia, pesanan sedang dipersiapkan untuk pengiriman.",
  });
  saveState();
  renderSidebar();
  renderView();
  showToast(`Pesanan ${r.noPo} dikonfirmasi! Selanjutnya kirim barang.`);
}

function openShipModal(reqId) {
  const r = state.requests.find((x) => x.id === reqId);
  openModal(
    `Konfirmasi Pengiriman Barang — ${r.noPo}`,
    `
      <div class="form-grid">
        <div class="form-group full"><label>Nomor Resi / Surat Jalan *</label><input id="ship-resi" type="text" value="SJ-EXP-${Math.floor(100000 + Math.random() * 900000)}" /></div>
        <div class="form-group full"><label>Catatan Pengiriman</label><input id="ship-note" type="text" value="Barang dikirim lengkap sesuai spesifikasi PO dengan pengemasan aman." /></div>
      </div>
    `,
    `
      <button class="btn btn-outline" onclick="closeModal()">Batal</button>
      <button class="btn btn-amber" onclick="confirmShipment('${r.id}')">Kirim Barang Sekarang</button>
    `
  );
}

function confirmShipment(reqId) {
  const r = state.requests.find((x) => x.id === reqId);
  const resi = document.getElementById("ship-resi").value.trim() || "SJ-INTERNAL";
  const note = document.getElementById("ship-note").value.trim();
  r.resi = resi;
  r.status = "DIKIRIM_VENDOR";
  r.history.push({
    waktu: nowStamp(),
    aktor: `${r.vendor} (Vendor)`,
    aksi: `Mengonfirmasi Pengiriman (${resi})`,
    catatan: note || "Dalam pengiriman ke unit pemesan.",
  });
  saveState();
  closeModal();
  renderSidebar();
  renderView();
  showToast(`Pengiriman ${r.noPo} tercatat! Staf Divisi kini dapat mengonfirmasi penerimaan.`);
}

// ============================================================================
// 7. KONFIRMASI PENERIMAAN BARANG (STAF DIVISI)
// ============================================================================
function renderPenerimaanHTML() {
  const incoming = state.requests.filter((r) => r.status === "DIKIRIM_VENDOR");
  const done = state.requests.filter((r) => r.status === "SELESAI");

  return `
    <div class="panel">
      <div class="panel-head">
        <div>
          <h3>Barang Dalam Pengiriman (Menunggu Konfirmasi Penerimaan)</h3>
          <p>Periksa kesesuaian jumlah dan kondisi barang yang datang, lalu konfirmasi penerimaan.</p>
        </div>
        <span class="badge b-rose">${incoming.length} Menunggu Verifikasi</span>
      </div>
      ${
        incoming.length === 0
          ? `<div class="empty-state">Tidak ada pengiriman barang yang menunggu konfirmasi saat ini.</div>`
          : `<div class="table-wrap"><table>
              <thead><tr><th>No. PO / PR</th><th>Barang &amp; Qty</th><th>Vendor &amp; Resi</th><th>Aksi</th></tr></thead>
              <tbody>
                ${incoming
                  .map(
                    (r) => `
                  <tr>
                    <td><strong>${r.noPo}</strong><br/><small style="color:#64748B">${r.id}</small></td>
                    <td>${r.namaBarang} (${r.qty} ${r.satuan})</td>
                    <td>${r.vendor}<br/><small style="color:#0F766E;font-weight:600">Resi: ${r.resi || "-"}</small></td>
                    <td><button class="btn btn-sm btn-success" onclick="openReceiveModal('${r.id}')">Konfirmasi Barang Diterima</button></td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table></div>`
      }
    </div>

    <div class="panel">
      <div class="panel-head">
        <div>
          <h3>Riwayat Barang Diterima (Selesai)</h3>
          <p>Transaksi pengadaan yang telah selesai diverifikasi dan tercatat di laporan.</p>
        </div>
        <span class="badge b-green">${done.length} Selesai</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>No. PO</th><th>Barang &amp; Qty</th><th>Tanggal Terima</th><th>Kondisi</th><th>Catatan</th></tr></thead>
          <tbody>
            ${done
              .map(
                (r) => `
              <tr>
                <td><strong>${r.noPo}</strong></td>
                <td>${r.namaBarang} (${r.qty} ${r.satuan})</td>
                <td>${r.penerimaan?.tanggal || "-"}</td>
                <td><span class="badge b-green">${r.penerimaan?.kondisi || "Baik"}</span></td>
                <td>${r.penerimaan?.catatan || "-"}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function openReceiveModal(reqId) {
  const r = state.requests.find((x) => x.id === reqId);
  openModal(
    `Konfirmasi Penerimaan Barang — ${r.noPo}`,
    `
      <div class="detail-grid">
        <div class="detail-item"><small>No. PO</small><strong>${r.noPo}</strong></div>
        <div class="detail-item"><small>Barang &amp; Qty</small><strong>${r.namaBarang} (${r.qty} ${r.satuan})</strong></div>
        <div class="detail-item"><small>Vendor</small><strong>${r.vendor}</strong></div>
        <div class="detail-item"><small>No. Resi</small><strong>${r.resi || "-"}</strong></div>
      </div>
      <div class="form-grid">
        <div class="form-group full">
          <label for="rcv-kondisi">Kondisi Fisik Barang *</label>
          <select id="rcv-kondisi">
            <option value="Baik / Sesuai">Baik / Sesuai Pesanan</option>
            <option value="Jumlah Kurang">Jumlah Kurang (Perlu Tindak Lanjut)</option>
            <option value="Barang Rusak">Barang Rusak / Cacat</option>
          </select>
        </div>
        <div class="form-group full">
          <label for="rcv-note">Catatan Berita Acara Penerimaan</label>
          <textarea id="rcv-note" rows="2">Barang diterima lengkap dalam kondisi baik dan sesuai spesifikasi PO.</textarea>
        </div>
      </div>
    `,
    `
      <button class="btn btn-outline" onclick="closeModal()">Batal</button>
      <button class="btn btn-success" onclick="confirmReceive('${r.id}')">Simpan Konfirmasi Penerimaan</button>
    `
  );
}

function confirmReceive(reqId) {
  const r = state.requests.find((x) => x.id === reqId);
  const kondisi = document.getElementById("rcv-kondisi").value;
  const catatan = document.getElementById("rcv-note").value.trim();
  r.status = "SELESAI";
  r.penerimaan = { tanggal: nowStamp(), kondisi, catatan };
  r.history.push({
    waktu: nowStamp(),
    aktor: `${USERS.staf.name} (Staf Divisi)`,
    aksi: "Konfirmasi Penerimaan Barang",
    catatan: `${kondisi} — ${catatan} (Status diperbarui: Selesai & tersimpan di Laporan).`,
  });
  saveState();
  closeModal();
  renderSidebar();
  renderView();
  showToast(`Penerimaan ${r.noPo} dikonfirmasi! Status transaksi kini SELESAI.`);
}

// ============================================================================
// 8. LAPORAN & AUDIT PENGADAAN
// ============================================================================
function renderLaporanHTML() {
  const reqs = state.requests;
  const totalPoVal = reqs
    .filter((r) => r.noPo && !["DITOLAK_PO"].includes(r.status))
    .reduce((sum, r) => sum + (r.hargaFinal || r.estimasiHarga) * r.qty, 0);
  const totalDone = reqs.filter((r) => r.status === "SELESAI").length;
  const totalRej = reqs.filter((r) => ["DITOLAK_PR", "DITOLAK_PO"].includes(r.status)).length;

  const groups = [
    { label: "Menunggu Approval", count: reqs.filter((r) => ["MENUNGGU_PR", "DRAFT_PO"].includes(r.status)).length, color: "#D97706" },
    { label: "Proses PO / Kirim", count: reqs.filter((r) => ["PR_DISETUJUI", "PO_DISETUJUI", "PO_TERBIT", "KONFIRMASI_VENDOR", "DIKIRIM_VENDOR"].includes(r.status)).length, color: "#0F766E" },
    { label: "Selesai (Diterima)", count: totalDone, color: "#15803D" },
    { label: "Ditolak (PR / PO)", count: totalRej, color: "#DC2626" },
  ];
  const maxC = Math.max(1, ...groups.map((g) => g.count));

  return `
    <div class="kpi-grid">
      <div class="kpi-card green">
        <div class="kpi-label">Total Nilai PO Aktif/Selesai</div>
        <div class="kpi-value" style="font-size:21px">${formatRupiah(totalPoVal)}</div>
        <div class="kpi-sub">Akumulasi realisasi pengadaan</div>
      </div>
      <div class="kpi-card blue">
        <div class="kpi-label">Total Pengajuan PR</div>
        <div class="kpi-value">${reqs.length}</div>
        <div class="kpi-sub">Seluruh departemen</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Transaksi Selesai</div>
        <div class="kpi-value">${totalDone}</div>
        <div class="kpi-sub">Barang sudah dikonfirmasi diterima</div>
      </div>
      <div class="kpi-card red">
        <div class="kpi-label">Pengajuan Ditolak</div>
        <div class="kpi-value">${totalRej}</div>
        <div class="kpi-sub">Tercatat pada jejak audit</div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head">
        <div>
          <h3>Distribusi Status Pengadaan</h3>
          <p>Ringkasan visual status seluruh transaksi di sistem.</p>
        </div>
        <div class="toolbar">
          <button class="btn btn-primary" onclick="exportCsv()">&#8681; Ekspor Excel (CSV)</button>
          <button class="btn btn-outline" onclick="window.print()">&#128424; Cetak Laporan (PDF)</button>
        </div>
      </div>
      <div class="bar-list">
        ${groups
          .map(
            (g) => `
          <div class="bar-row">
            <strong>${g.label}</strong>
            <div class="bar-track"><div class="bar-fill" style="width:${(g.count / maxC) * 100}%;background:${g.color}"></div></div>
            <strong style="text-align:right">${g.count} PR</strong>
          </div>`
          )
          .join("")}
      </div>
    </div>

    <div class="panel">
      <div class="panel-head">
        <div>
          <h3>Rekapitulasi Transaksi &amp; Jejak Audit</h3>
          <p>Klik Detail pada baris mana pun untuk melihat riwayat persetujuan lengkap.</p>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>No. PR</th><th>No. PO</th><th>Divisi</th><th>Barang &amp; Qty</th><th>Vendor</th><th>Nilai</th><th>Status</th></tr></thead>
          <tbody>
            ${reqs
              .map(
                (r) => `
              <tr style="cursor:pointer" onclick="openDetailModal('${r.id}')">
                <td><strong>${r.id}</strong></td>
                <td>${r.noPo || "-"}</td>
                <td>${r.divisi}</td>
                <td>${r.namaBarang} (${r.qty} ${r.satuan})</td>
                <td>${r.vendor}</td>
                <td><strong>${formatRupiah((r.hargaFinal || r.estimasiHarga) * r.qty)}</strong></td>
                <td>${statusBadge(r.status)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function exportCsv() {
  const header = ["No_PR", "No_PO", "Tanggal", "Pemohon", "Divisi", "Barang", "Qty", "Satuan", "Vendor", "Total_Nilai", "Status"];
  const lines = [header.join(",")];
  state.requests.forEach((r) => {
    const nilai = (r.hargaFinal || r.estimasiHarga) * r.qty;
    const row = [
      r.id,
      r.noPo || "-",
      r.tanggal,
      `"${r.pemohon}"`,
      `"${r.divisi}"`,
      `"${r.namaBarang}"`,
      r.qty,
      r.satuan,
      `"${r.vendor}"`,
      nilai,
      STATUS_META[r.status]?.label || r.status,
    ];
    lines.push(row.join(","));
  });
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "Laporan_Pengadaan_eProcure.csv";
  a.click();
  showToast("Laporan CSV berhasil diunduh (siap dibuka di Excel).");
}

// ============================================================================
// MODALS: DETAIL TIMELINE & DOKUMEN PO RESMI
// ============================================================================
function openDetailModal(reqId) {
  const r = state.requests.find((x) => x.id === reqId);
  if (!r) return;
  const nilai = (r.hargaFinal || r.estimasiHarga) * r.qty;
  openModal(
    `Detail Transaksi & Jejak Audit — ${r.id}`,
    `
      <div class="detail-grid">
        <div class="detail-item"><small>No. PR / No. PO</small><strong>${r.id} ${r.noPo ? `/ ${r.noPo}` : ""}</strong></div>
        <div class="detail-item"><small>Status Terkini</small><div>${statusBadge(r.status)}</div></div>
        <div class="detail-item"><small>Pemohon / Divisi</small><strong>${r.pemohon} (${r.divisi})</strong></div>
        <div class="detail-item"><small>Barang &amp; Qty</small><strong>${r.namaBarang} — ${r.qty} ${r.satuan}</strong></div>
        <div class="detail-item"><small>Vendor</small><strong>${r.vendor}</strong></div>
        <div class="detail-item"><small>Nilai Transaksi</small><strong>${formatRupiah(nilai)}</strong></div>
        <div class="detail-item" style="grid-column:1/-1"><small>Alasan Kebutuhan</small><strong>${r.alasan}</strong></div>
      </div>
      <h4 style="font-size:13.5px;color:#0D3B2E;margin-bottom:6px">Riwayat Persetujuan &amp; Status (Audit Trail)</h4>
      <div class="timeline">
        ${r.history
          .map(
            (h) => `
          <div class="tl-item">
            <div class="tl-time">${h.waktu} &bull; <strong>${h.aktor}</strong></div>
            <div><strong>${h.aksi}</strong></div>
            <div style="font-size:12.5px;color:#475569">${h.catatan}</div>
          </div>`
          )
          .join("")}
      </div>
    `,
    `<button class="btn btn-primary" onclick="closeModal()">Tutup</button>`
  );
}

function openPoModal(reqId) {
  const r = state.requests.find((x) => x.id === reqId);
  if (!r || !r.noPo) return;
  const harga = r.hargaFinal || r.estimasiHarga;
  const total = harga * r.qty;
  openModal(
    `Dokumen Resmi Purchase Order — ${r.noPo}`,
    `
      <div class="po-doc">
        <div class="po-doc-head">
          <div>
            <h3 style="color:#0D3B2E;font-size:17px">PURCHASE ORDER (PO)</h3>
            <div style="font-size:12px;color:#475569">eProcure Internal &bull; Sistem Pengadaan Barang Perusahaan</div>
          </div>
          <div style="text-align:right">
            <strong style="color:#0F766E;font-size:15px">${r.noPo}</strong>
            <div style="font-size:12px;color:#475569">Ref PR: ${r.id} &bull; Tgl: ${r.tanggal}</div>
          </div>
        </div>
        <div class="detail-grid" style="margin-bottom:14px">
          <div class="detail-item"><small>Kepada Vendor / Supplier</small><strong>${r.vendor}</strong></div>
          <div class="detail-item"><small>Unit Pemesan</small><strong>${r.divisi} (${r.pemohon})</strong></div>
          <div class="detail-item"><small>Target Pengiriman</small><strong>${r.targetTanggal}</strong></div>
          <div class="detail-item"><small>Status Dokumen</small><div>${statusBadge(r.status)}</div></div>
        </div>
        <table>
          <thead><tr><th>Kode</th><th>Nama Barang</th><th>Qty</th><th>Harga Satuan</th><th>Subtotal</th></tr></thead>
          <tbody>
            <tr>
              <td>${r.barangId}</td>
              <td>${r.namaBarang}</td>
              <td>${r.qty} ${r.satuan}</td>
              <td>${formatRupiah(harga)}</td>
              <td><strong>${formatRupiah(total)}</strong></td>
            </tr>
          </tbody>
        </table>
        <div style="text-align:right;margin-top:14px;font-size:15px">
          Total Nilai PO: <strong style="color:#0D3B2E">${formatRupiah(total)}</strong>
        </div>
      </div>
    `,
    `
      <button class="btn btn-outline" onclick="window.print()">&#128424; Cetak / Simpan PDF</button>
      <button class="btn btn-primary" onclick="closeModal()">Tutup</button>
    `
  );
}

function openModal(title, bodyHtml, footerHtml) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = bodyHtml;
  document.getElementById("modal-footer").innerHTML = footerHtml;
  document.getElementById("modal-backdrop").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal-backdrop").classList.add("hidden");
}

function closeModalOnBackdrop(e) {
  if (e.target.id === "modal-backdrop") closeModal();
}
