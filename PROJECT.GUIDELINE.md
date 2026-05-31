# Project Guideline — WebGIS Rumah Sakit Pekanbaru

## Project Overview

Project ini adalah WebGIS interaktif persebaran rumah sakit di Kota Pekanbaru. Project awal berasal dari export QGIS menggunakan qgis2web berbasis OpenLayers, lalu dikembangkan menjadi aplikasi WebGIS modern dengan tampilan seperti Google Maps custom dashboard.

## Main Goal

Mengubah tampilan qgis2web default menjadi WebGIS modern, elegan, interaktif, responsif, dan siap dipresentasikan sebagai project UAS Sistem Informasi Geografis.

## Tech Stack

Gunakan:
- HTML
- CSS
- JavaScript
- OpenLayers
- Tailwind CSS CDN
- GSAP CDN
- Three.js CDN
- Style visual terinspirasi shadcn/ui

Catatan:
- Jangan migrasi ke React dulu.
- Jangan merusak struktur OpenLayers bawaan qgis2web.
- shadcn/ui digunakan sebagai referensi gaya visual, bukan install komponen React.

## Existing Folder Structure
project/
├── images/
├── layers/
├── resources/
├── styles/
├── webfonts/
└── index.html


## Development Rules

1. Jangan hapus file bawaan qgis2web.
2. Jangan rewrite seluruh map dari nol.
3. Preserve semua layer OpenLayers.
4. Tambahkan file baru bila perlu:
   - styles/custom.css
   - custom.js
5. Semua fitur custom harus aman dan tidak merusak map.
6. Desain harus elegan, clean, premium, dan tidak berlebihan.
7. Jangan gunakan emoji berlebihan.
8. Harus responsif di desktop dan mobile.
9. Light mode dan dark mode wajib ada.
10. Komentar kode secukupnya agar mudah dipahami.

## Main Layers

Layer utama:
- Batas Kecamatan Pekanbaru
- Persebaran Rumah Sakit
- Jaringan Jalan Arteri
- Basemap

Layer mentah tidak perlu ditampilkan di UI final:
- Data Rumah Sakit
- Data Jalan Kota Pekanbaru

## Design Direction

Style:
- Google Maps custom dashboard
- shadcn/ui inspired
- glassmorphism ringan
- rounded card
- clean typography
- subtle shadow
- smooth transition
- premium GIS dashboard

Color palette:
- Light mode: white, slate, teal, emerald
- Dark mode: slate-950, slate-900, cyan, teal
- Accent color: teal/cyan

## Required Features

### Core UI
- Modern top navigation
- Floating search bar
- Sidebar informasi
- Layer control modern
- Statistic cards
- Floating action buttons
- Responsive mobile layout

### Map Interaction
- Search rumah sakit
- Zoom to hospital
- Reset map view
- Locate user
- Toggle layer visibility
- Popup modern
- Highlight selected hospital

### Filters
- Filter berdasarkan kelas rumah sakit
- Filter berdasarkan jenis rumah sakit
- Filter berdasarkan kecamatan

### Advanced UI
- Light/dark mode
- Smooth GSAP animation
- Three.js subtle background effect
- Loading screen
- Toast notification
- Empty search state
- Mobile bottom sheet

## Popup Fields

Popup rumah sakit hanya menampilkan:
- Nama Fasilitas Kesehatan
- Jenis
- Kelas
- Alamat
- Kecamatan / WADMKC

Sembunyikan:
- fid
- Latitude
- Longitude
- BKK
- Provinsi
- Kabupaten/Kota
- metadata teknis

## Final Website Title
WebGIS Persebaran Rumah Sakit di Kota Pekanbaru

## Final Website Description

## Success Criteria

Project dianggap berhasil jika:
- Map tetap berjalan normal.
- Tampilan tidak lagi terlihat seperti qgis2web default.
- Search rumah sakit berfungsi.
- Filter berfungsi.
- Dark mode dan light mode berfungsi.
- Popup tampil modern.
- UI responsif.
- Bisa dijalankan melalui Live Server.