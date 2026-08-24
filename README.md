<div align="center">

# 🎓 Dasbor Guru — adindautami

### Panel admin hasil **Kuis Magnet & Listrik** untuk media ajar IPA [utamiii.my.id](https://utamiii.my.id)

[![Live](https://img.shields.io/badge/Live-admin.utamiii.my.id-22c55e?style=for-the-badge)](https://admin.utamiii.my.id)
[![Demo](https://img.shields.io/badge/Demo_Tanpa_Login-%3Fmock%3D1-f59e0b?style=for-the-badge)](https://admin.utamiii.my.id/?mock=1)
[![Stack](https://img.shields.io/badge/Vanilla_JS_+_Supabase-No_Framework-2f6fd0?style=for-the-badge)](#-teknologi)

<img src="docs/preview/dasbor-gelap.png" width="100%" alt="Dasbor admin adindautami — tema gelap (galaxy)">

<sub><i>Pantau hasil kuis siswa secara real-time: KPI dengan tren mingguan, sebaran nilai, rata-rata per kelas, soal tersulit, dan feed aktivitas.</i></sub>

</div>

---

## ✨ Fitur

- **KPI ringkas + tren mingguan** — total kiriman, siswa unik, rata-rata nilai, kelulusan (KKM), nilai tertinggi; setiap kartu menampilkan naik/turun dibanding minggu lalu.
- **Sebaran nilai & rata-rata per kelas** — grafik batang rentang nilai dan peringkat kelas dengan warna khas per kelas.
- **Soal tersulit** — persentase siswa menjawab benar per soal, untuk bahan remedial.
- **Detail jawaban per siswa** — modal berisi 20 jawaban lengkap dengan tanda benar/salah, kunci, dan pembahasan.
- **Bank Soal** — 20 soal Magnet & Listrik (terverifikasi kisi-kisi) beserta kunci, alasan, dan diagram.
- **Notifikasi kiriman baru** — auto-refresh berkala + toast, bunyi, notifikasi desktop, dan sorot baris saat ada siswa mengumpulkan.
- **Cari · filter · sort · Ekspor CSV** — data hasil siap diolah di Excel/Sheets.
- **Dua tema hidup** — gelap (langit galaksi) dan terang (langit siang), latar kanvas interaktif mengikuti gerak mouse, hemat resource (partikel di-cap, patch-refresh tanpa membangun ulang DOM).
- **Mobile-friendly** — sidebar menjadi drawer + hamburger, kartu menumpuk rapi di layar HP.
- **Mode demo `?mock=1`** — tampilan penuh dengan data contoh, tanpa login (cocok untuk presentasi).

<div align="center">
<img src="docs/preview/dasbor-terang.png" width="68%" alt="Tema terang">&nbsp;<img src="docs/preview/dasbor-hp.png" width="19.05%" alt="Tampilan HP">
</div>

## 🚀 Cara Pakai

| Halaman | URL |
|---|---|
| Dasbor (login guru) | **https://admin.utamiii.my.id** |
| Demo tanpa login | **https://admin.utamiii.my.id/?mock=1** |
| Situs siswa (kuis) | https://utamiii.my.id/kuis/ |

Login menggunakan akun **Supabase Auth** milik admin. Hasil kuis masuk otomatis setiap siswa menekan *Kumpulkan* di situs utama.

## 🧠 Teknologi

| Lapisan | Pilihan | Catatan |
|---|---|---|
| Front-end | **HTML + CSS + JavaScript murni** | tanpa framework, tanpa build step — satu `index.html` + `app.js` |
| Data | **Supabase REST (PostgREST)** | tabel `hasil_kuis_utami`, fetch langsung tanpa library |
| Autentikasi | **Supabase Auth** (email + password) | sesi disimpan lokal, logout kapan saja |
| Keamanan | **Row Level Security (RLS)** | `anon` hanya boleh INSERT (siswa mengirim); SELECT hanya untuk akun login |
| Hosting | **GitHub Pages** + Cloudflare (Universal SSL) | domain `admin.utamiii.my.id` |

> 🔐 **Catatan keamanan** — repositori ini hanya berisi *anon/publishable key* (memang untuk publik). Kunci `service_role` tidak pernah ada di sini; pembacaan data dilindungi RLS di sisi server Supabase.

## 📁 Struktur

```text
utamiii-admin/
├── index.html      # markup dasbor (sidebar, KPI, panel, modal)
├── app.js          # logika: fetch Supabase, render, notifikasi, tema, mock
├── config.js       # URL proyek + anon key Supabase (aman untuk publik)
├── assets/         # favicon & ikon
├── docs/preview/   # tangkapan layar README
└── CNAME           # admin.utamiii.my.id (GitHub Pages)
```

## 🔗 Satu Ekosistem

| Bagian | Tautan |
|---|---|
| 🏠 Hub Media Ajar IPA | https://utamiii.my.id |
| ⚡ AR Transformasi Energi (listrik) | https://utamiii.my.id/listrik/ar/ |
| 🧲 AR Medan Magnet | https://utamiii.my.id/magnet/ |
| 📝 Kuis siswa | https://utamiii.my.id/kuis/ |
| 📦 Repo situs utama | https://github.com/Kstriabintang/augmented-reality-magnet |

---

<div align="center"><sub>© 2026 <b>Adinda Utami</b> · Media Ajar IPA — Magnet & Listrik untuk SD/SMP</sub></div>
