# eProcure Internal — Sistem Pengadaan Barang Internal (PO)

Prototipe interaktif berbasis web untuk **Sistem Pengadaan Barang Internal (E-Procurement / Purchasing Order)** yang dikembangkan untuk simulasi demo APSI. Aplikasi ini berjalan 100% di sisi klien (HTML, CSS, dan Vanilla JavaScript) dengan penyimpanan data sementara di `localStorage` browser, tanpa memerlukan server backend atau proses build.

## Fitur Utama

- **Simulasi Multi-Peran (RBAC)** dengan fitur pindah peran cepat (*Quick Role Switcher*):
  - **Staf Divisi (Pemohon):** Mengajukan *Purchase Request* (PR), memantau status pengadaan secara *real-time*, dan mengonfirmasi penerimaan barang.
  - **Manajer / Kepala Divisi (Approver):** Meninjau serta menyetujui atau menolak PR dan *Draft* PO, serta memantau laporan & riwayat audit.
  - **Staf Purchasing / Keuangan:** Mengelola katalog barang & data vendor, memverifikasi anggaran, menyusun *Draft* PO, serta menerbitkan dan mengirim PO ke vendor.
  - **Vendor / Supplier (Eksternal):** Menerima dokumen PO, mengonfirmasi pesanan, dan memperbarui pengiriman beserta nomor resi.
- **Alur Pengadaan End-to-End:**
  `Pengajuan PR` → `Approval PR (Manajer)` → `Penyusunan Draft PO (Purchasing)` → `Approval PO (Manajer)` → `Penerbitan PO` → `Konfirmasi & Pengiriman Vendor` → `Konfirmasi Penerimaan Barang (Selesai)`
- **Dashboard & Tracking:** Filter status, pencarian dokumen PR/PO, riwayat audit (*audit trail*) per transaksi, serta timer sesi otomatis 30 menit.
- **Reset Data Demo:** Kembalikan seluruh data simulasi ke kondisi awal kapan saja lewat tombol **Reset Data Demo** di sidebar.

## Struktur Proyek

```text
eprocure-demo/
├── index.html   # Struktur halaman utama, layar login peran, dan layout aplikasi
├── styles.css   # Desain antarmuka dan styling responsif
├── app.js       # Logika aplikasi, state management (localStorage), dan data simulasi
└── README.md    # Dokumentasi proyek
```

## Menjalankan Secara Lokal

Karena aplikasi ini berupa situs statis, Anda cukup menjalankan server HTTP lokal di folder proyek:

```bash
python -m http.server 8080
```

Lalu buka http://localhost:8080 di browser.

> Atau bisa juga langsung membuka file `index.html` di browser.

## Deploy ke Vercel

1. Push repository ini ke GitHub.
2. Buka [vercel.com/new](https://vercel.com/new) dan pilih **Import** pada repository ini.
3. Biarkan pengaturan build kosong (**Framework Preset:** `Other`, **Output Directory:** `.`).
4. Klik **Deploy**.

## Tim Pengembang (Kelompok APSI)

Adrian, Billal, Aiman, Hafeedz, Hameed, Farhan, dan Sulaiman.
