# Portfolio | Muhammad Faturrahman Syakib

Website portofolio pribadi saya. Isinya profil, pengalaman, proyek, sertifikat, dan kontak, dibuat dengan HTML, CSS, dan JavaScript biasa tanpa framework.

**Demo:** https://MRFATRS.github.io/portofolio/

## Tentang saya

Mahasiswa Sistem Informasi Universitas Gunadarma (angkatan 2024) yang suka membangun website dan sistem dari nol, mulai dari database sampai tampilan. Saat ini bekerja sebagai IT Programmer di LABAMEN.

## Isi website

- **Home:** perkenalan singkat dan kartu ID yang bisa digoyang
- **About:** pendidikan, pengalaman, dan statistik singkat
- **Portfolio:** tab Projects, Certificates, Achievements, dan Tech Stack
- **Contact:** form kirim pesan (membuka aplikasi email) dan tautan sosial

Sertifikat bisa diperbesar lewat lightbox (tutup dengan `Esc`, pindah dengan tombol panah).

## Teknologi

| Bagian | Yang dipakai |
|---|---|
| Struktur & gaya | HTML5, CSS3 |
| Interaksi | JavaScript (tanpa library) |
| Font | Plus Jakarta Sans (Google Fonts) |
| Ikon teknologi | Devicon |

## Struktur folder

```
portofolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    └── images/        foto dan sertifikat
```

## Menjalankan di komputer

Tidak perlu `npm` atau server khusus.

1. Unduh atau clone repo ini
2. Klik dua kali `index.html`
3. Atau, di VS Code, klik kanan `index.html` lalu pilih **Open with Live Server**

Butuh koneksi internet untuk memuat font dan ikon.

## Cara mengubah isi

- **Foto:** timpa `assets/images/foto.jpg`
- **Sertifikat:** taruh gambar di `assets/images/`, lalu tambahkan datanya ke array `CERTS` di `js/script.js`
- **Warna:** ubah variabel di `:root` pada `css/style.css`
- **Email dan link sosial:** cari di `index.html` dan `js/script.js`

## Deploy

Situs ini dipublikasikan lewat GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / `(root)`**.

## Kontak

- Email: faturrahmansyakib95@gmail.com
- GitHub: [@MRFATRS](https://github.com/MRFATRS)
- LinkedIn: [muhammad-faturrahman-syakib](https://www.linkedin.com/in/muhammad-faturrahman-syakib-465901377)
- Instagram: [@smfaturrahman](https://instagram.com/smfaturrahman)
