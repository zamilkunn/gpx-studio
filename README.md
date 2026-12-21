# Strava Josjis (GPX Studio)

Aplikasi web berbasis browser untuk menyusun rute di peta, mengimpor file `.gpx`, mengatur estimasi waktu/pace serta detail aktivitas, lalu mengekspornya kembali menjadi file `.gpx` yang siap diunggah ke Strava.

## Tampilan

### Peta Rute & Ringkasan
![Tampilan Peta Rute Strava Josjis](docs/preview-main.png)

### Impor File GPX
![Tampilan Impor GPX Strava Josjis](docs/preview-import.png)

## Fitur

- **Peta Rute Interaktif**: Cari nama kota atau koordinat, klik peta untuk menyusun pin rute (hingga 200 pin), zoom/fit rute, serta tampilkan atau sembunyikan peta jalan (OpenStreetMap).
- **Ringkasan & Edit Pin**: Pantau jumlah pin, jarak total dan jarak tiap pin, batalkan pin terakhir, atau hapus semua pin.
- **Impor GPX**: Muat file `.gpx` yang sudah ada untuk ditampilkan kembali di peta.
- **Detail Aktivitas & Estimasi Pace**: Atur nama aktivitas, tanggal, jam mulai, jenis aktivitas (`Lari`, `Jalan kaki`, `Bersepeda`, `Hiking`), nama peserta, pace (`menit/km`) atau durasi manual (`JJ:MM:DD`), merek jam, merek sepatu, dan deskripsi.
- **Ekspor ke GPX**: Unduh file `.gpx` hasil penyusunan/penyuntingan beserta tautan langsung ke halaman unggahan Strava.

## Cara Menjalankan di Lokal

Pastikan [Node.js](https://nodejs.org/) sudah terpasang, lalu jalankan perintah berikut di root repository:

```bash
node preview.mjs
```

Setelah server berjalan, buka di browser:

```text
http://127.0.0.1:4173
```

## Struktur Proyek

```text
.
├── dist/
│   └── index.html    # Aplikasi web Strava Josjis (single-file HTML/CSS/JS)
├── docs/
│   ├── preview-main.png
│   └── preview-import.png
├── preview.mjs       # Server HTTP lokal untuk menjalankan dist/index.html
└── README.md
```
