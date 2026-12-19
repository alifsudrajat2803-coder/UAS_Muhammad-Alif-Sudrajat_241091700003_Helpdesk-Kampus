# Helpdesk Kampus - Website Pengaduan dan Helpdesk Kampus

## Identitas
- **Nama**: (Alif Sudrajat)
- **NIM**: (240191700003)
- **Nomor absensi**: 14
- **Tema proyek**: Website Pengaduan dan Helpdesk Kampus
- **Mata kuliah**: Pemrograman Web 1 - UAS Semester Ganjil 2026/2027, Universitas Pamulang Kampus Serang

## Deskripsi dan tujuan
Website ini membantu mahasiswa menyampaikan pengaduan kepada pihak kampus. Pengguna memilih kategori masalah, mengisi formulir, lalu memantau daftar laporan beserta statusnya. Tujuannya membuat proses pengaduan jelas, terdokumentasi, dan mudah diakses dari komputer maupun smartphone.

## Fitur utama
- Halaman utama dengan ringkasan statistik laporan dan navigasi ke semua bagian.
- Kategori masalah dan FAQ yang diambil lewat AJAX dari file JSON.
- Formulir pengaduan dengan validasi (nama, NIM, email, telepon Indonesia, kategori, tanggal, prioritas, judul, deskripsi) dan pesan kesalahan spesifik.
- Daftar laporan dalam tabel: tambah, hapus, ubah status (Menunggu/Diproses/Selesai), cari, dan filter kategori.
- Data disimulasikan dengan array dan disimpan di localStorage.
- Tampilan responsif (menu hamburger di layar kecil).

## Teknologi
HTML5 semantik, CSS3 (grid, flexbox, media query), JavaScript (variabel, array, fungsi, percabangan, perulangan dengan break/continue, DOM, addEventListener), jQuery 3.7.1 via CDN (selector, .text(), .html(), .val(), .append(), .remove(), slide/fade, .click/.keyup/.focus/.blur/.mouseenter/.mouseleave, .on() delegasi), dan AJAX (`$.ajax` dan `$.get`).

## Struktur folder
```
helpdesk-kampus/
├── index.html
├── README.md
├── css/style.css
├── js/main.js              (JavaScript murni)
├── js/jquery-features.js   (jQuery dan AJAX)
├── data/kategori.json
├── data/faq.json
└── images/hero.svg
```

## Cara menjalankan
AJAX tidak berjalan jika `index.html` dibuka langsung (`file://`). Gunakan salah satu cara:
1. VS Code: pasang ekstensi **Live Server**, klik kanan `index.html`, pilih *Open with Live Server*.
2. Terminal: `python -m http.server 8000`, lalu buka `http://localhost:8000`.
3. GitHub Pages: Settings > Pages > Deploy from branch `main` / root.

## Tautan
- Website: (https://alifsudrajat2803-coder.github.io/UAS_Muhammad-Alif-Sudrajat_241091700003_Helpdesk-Kampus/)
- Video tutorial: (https://drive.google.com/file/d/1A_dQ-QgzIeuj6uXfNF43kM2cUvhnCpsk/view?usp=sharing)

## Screenshot
(Tambahkan screenshot tampilan desktop dan smartphone di folder `images/` lalu tautkan di sini.)
