# Website Profil Sekolah (SMA Negeri Nusantara 1)

Aplikasi web *front-end* statis berbasis **Single Page Application (SPA)** yang dibangun menggunakan **HTML5**, **CSS native**, dan **Vanilla JavaScript ES6+ (ES Modules)**. Aplikasi ini memuat data profil, akademik, galeri, dan informasi kontak sekolah secara dinamis dari berkas `data/sekolah.json`, menyimpan interaksi pengguna (favorit dan pendaftaran/kontak) ke `localStorage`, serta di-*deploy* secara otomatis ke **GitHub Pages** menggunakan **GitHub Actions**.

## Identitas Mahasiswa
* **Nama:** Dwi Alfian Ferdiansah
* **NIM:** 250040150
* **Kelas:** VA254
* **Mata Kuliah:** Pengembangan Web Sisi Klien

## Tautan Proyek & Publikasi
* **Repositori GitHub:** https://github.com/dwialfian500/website-profil-sekolah-250040150
* **Live Demo (GitHub Pages):** https://dwialfian500.github.io/website-profil-sekolah-250040150/

## Teknologi & Infrastruktur
* **Bahasa & Antarmuka:** HTML5 semantik, CSS3 *native*, Vanilla JavaScript ES6+ (`type="module"`)
* **Sumber Data:** `data/sekolah.json` (diambil secara asinkron menggunakan `fetch`)
* **Penyimpanan Sisi Klien:** Web Storage (`localStorage`)
* **Version Control & CI/CD:** Git, GitHub, dan GitHub Actions (`.github/workflows/deploy.yml`)
* **Hosting:** GitHub Pages

## Fitur Utama
1. **Navigasi SPA dengan Hash Routing:** Berpindah antar-halaman (`#/home`, `#/profil`, `#/akademik`, `#/galeri`, `#/kontak`) tanpa memuat ulang seluruh halaman, mendukung tombol *Back/Forward* *browser*, serta menampilkan halaman `404` (`Halaman Tidak Ditemukan`) untuk rute yang tidak terdaftar (contoh: `#/tidak-ada`).
2. **Pemuatan Konten Dinamis dari JSON:** Menampilkan identitas sekolah, visi dan misi, fasilitas unggulan, tenaga pendidik, prestasi, galeri kegiatan, serta informasi kontak dari `data/sekolah.json`.
3. **Pencarian, Filter & Manajemen Favorit:** Pengguna dapat mencari atau menyaring data (seperti kategori *Semua*, *Favorit*, *Akademik*, *Ekstrakurikuler*) dan menyimpan item favorit yang jumlahnya diperbarui langsung pada *header*.
4. **Formulir Kontak & Pendaftaran:** Menyediakan formulir pendaftaran/pertanyaan dengan validasi input dan penyimpanan data ke `localStorage` sehingga tetap bertahan setelah halaman di-*refresh* (`F5`).
5. **Deployment Otomatis GitHub Actions:** Setiap *push* ke *branch* `main` (atau pemicuan *workflow*) menjalankan alur kerja `.github/workflows/deploy.yml` untuk mengunggah artefak situs statis ke GitHub Pages.

## Struktur Direktori Proyek
```text
website-profil-sekolah-250040150/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── css/
│   └── styles.css
├── data/
│   └── sekolah.json
├── js/
│   ├── components/
│   │   ├── Card.js
│   │   ├── FormPendaftaran.js
│   │   └── Navbar.js
│   ├── pages/
│   │   ├── akademik.js
│   │   ├── galeri.js
│   │   ├── home.js
│   │   ├── kontak.js
│   │   ├── notFound.js
│   │   └── profil.js
│   ├── app.js
│   ├── router.js
│   └── state.js
├── media/
│   ├── galeri-praktikum.jpg
│   ├── galeri-seni.jpg
│   ├── guru-1.jpg
│   ├── guru-2.jpg
│   ├── lab-komputer.jpg
│   └── perpustakaan-digital.jpg
├── index.html
└── README.md