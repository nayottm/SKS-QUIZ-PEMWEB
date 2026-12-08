# Modul Pemrograman Web

Modul belajar interaktif minggu 9 sampai 14: Express API, Prisma & PostgreSQL, React,
Integrasi API (event, state, effect, fetch, error), React Router, dan Tailwind CSS.
Tanpa build tool — cukup buka `index.html` di browser (klik dua kali, atau pakai
ekstensi **Live Server** di VS Code agar halaman otomatis reload saat disimpan).

## Struktur

```
modul-pemweb/
├── index.html          # seluruh isi & markup halaman (teks materi ada di sini)
├── proyek-catatan-tugas/ # proyek akhir lengkap (backend Express+Prisma, frontend React+Router+Tailwind)
├── alat/
│   └── buat-kode-proyek.mjs # salin isi proyek-catatan-tugas/ ke js/proyek-kode.js
├── css/
│   ├── style.css       # tampilan Default; warna utama ada di :root paling atas
│   └── cute.css        # tema Cute (pink + bunga); semua aturan diawali .cute
└── js/
    ├── utils.js        # fungsi bantu ($, esc, simpan progres ke localStorage)
    ├── simulator.js    # simulator request + animasi kereta di bagian atas
    ├── modul-express.js# latihan "kode ini masuk ke mana?"
    ├── modul-prisma.js # Prisma vs SQL, anatomi model, urutan migration
    ├── modul-react.js  # playground BeritaCard + alur boot React
    ├── modul-api.js    # aplikasi React mini yang memanggil simulator + urutan submit form
    ├── modul-router.js # browser mini React Router (address bar, route yang cocok)
    ├── modul-tailwind.js # playground kelas Tailwind + lebar layar simulasi
    ├── proyek-kode.js  # DIBUAT OTOMATIS: isi file proyek akhir (jangan diedit langsung)
    ├── proyek.js       # penjelajah kode, skenario langkah demi langkah, unduh zip proyek akhir
    ├── kuis.js         # semua soal kuis
    ├── istilah.js      # kamus istilah + tooltip istilah di teks
    ├── soal-express.js # bank soal ujian akhir: 66 soal Express
    ├── soal-prisma.js  # bank soal ujian akhir: 67 soal Prisma & PostgreSQL
    ├── soal-react.js   # bank soal ujian akhir: 67 soal React & integrasi API
    ├── soal-router.js  # bank soal ujian akhir: 20 soal React Router
    ├── soal-tailwind.js# bank soal ujian akhir: 20 soal Tailwind CSS
    ├── ujian.js        # logika ujian akhir: 20 soal acak per putaran
    ├── bunga.js        # bunga hiasan + kelopak berguguran (tema Cute)
    └── tema.js         # tombol Default / Cute di atas (dimuat terakhir)
```

## Peta isi index.html

| Bagian | id | Isi |
|---|---|---|
| Header | `#pipe` | judul, jalur stasiun, simulator, tabel data |
| Navigasi | `nav.top-nav` | link ke tiap modul + skor kuis |
| Modul 1 | `#express` | API, method, status code, folder, latihan, kuis |
| Modul 2 | `#prisma` | array vs database, ORM, Prisma vs SQL, migration, kuis |
| Modul 3 | `#react` | komponen, JSX, alur boot, kuis |
| Modul 4 | `#api` | CORS, event & state, useEffect, fetch/loading/error, aplikasi mini, kuis |
| Modul 5 | `#router` | SPA, Routes/Link, browser mini, params/query/Outlet/useNavigate, kuis |
| Modul 6 | `#tailwind` | utility-first, setup v4, kelas umum, playground, responsif, kuis |
| Penutup | `#tugas` | rangkuman jalur + tugas |
| Proyek akhir | `#proyek` | aplikasi Catatan Tugas: peta fitur, cara menjalankan, penjelajah kode, skenario, tantangan, kuis |
| Ujian akhir | `#ujian` | 20 soal kode acak dari bank 240 soal (4 per bagian), dinilai setelah tombol Periksa |
| Kamus istilah | `aside.edge#istilah` | panel tepi kanan (seperti edge panel), bisa dibuka/tutup |

Tiap modul memakai pola yang sama: `.mhead` (pita warna di atas), lalu `.route`
berisi beberapa `.stop` (satu stop = satu subbab). Untuk menambah subbab,
salin satu blok `<div class="stop">…</div>`.

## Hal yang sering diubah

- **Warna**: `css/style.css` → `:root` (`--or` Express, `--bl` Prisma, `--cy` React, `--vi` Integrasi API, `--mg` Router, `--gr` Tailwind).
- **Soal kuis**: `js/kuis.js` → objek `Q`. Format: `[pertanyaan, [pilihan], indeksBenar, penjelasan]`.
  Pilihan kuis modul ditampilkan dalam urutan acak yang tetap (`urutanPilihan`). Kuis mini tanpa nomor
  didaftarkan di `MINI` (`jsx`, `rt`, `tw`).
- **Soal ujian akhir**: `js/soal-express.js`, `js/soal-prisma.js`, `js/soal-react.js`, `js/soal-router.js`, `js/soal-tailwind.js`. Format:
  `{ t: pertanyaan, c: kode, o: [4 pilihan], a: indeksBenar, x: penjelasan }`; teks di antara backtick tampil sebagai kode.
  Urutan pilihan diacak saat ujian, jadi pilihan jangan merujuk pilihan lain ("A dan B").
  Jumlah soal per putaran diatur di `js/ujian.js` → `BANK_UJIAN` (properti `ambil`).
  Soal yang sudah pernah keluar dicatat di localStorage (`ujianLihat`) agar soal baru didahulukan.
- **Contoh request simulator**: `js/simulator.js` → array `presets`; data awal di `seed()`.
- **Kondisi jaringan aplikasi mini Modul 4**: `js/modul-api.js` → array `NET`.
- **Route browser mini Modul 5**: `js/modul-router.js` → `RT_LINES` dan `cocokkan()`.
- **Kelas playground Tailwind**: `js/modul-tailwind.js` → `TW` (kelas → CSS) dan `TW_GRUP`.
- **Proyek akhir**: ubah file di `proyek-catatan-tugas/`, lalu jalankan `node alat/buat-kode-proyek.mjs`
  agar halaman ikut berubah (file baru juga harus ditambahkan ke daftar `URUTAN` di alat itu).
  Penjelasan per baris ada di `js/proyek.js` → `PJ_KET`: baris dicari lewat potongan teks `c`, bukan nomor baris,
  jadi tetap cocok walau baris lain bertambah. Jika potongannya tidak ditemukan, konsol browser memberi peringatan.
  Skenario langkah demi langkah ada di `PJ_SKENARIO`, tantangan di `PJ_TANTANGAN`.
- **Operasi Prisma vs SQL**: `js/modul-prisma.js` → array `ops`.
- **Istilah**: `js/istilah.js` → array `ISTILAH`. Istilah baru otomatis muncul di bagian
  Kamus dan diberi garis titik-titik (tooltip) di kemunculan pertamanya tiap subbab.
- **Panel kamus**: tampilannya di `css/style.css` (bagian `.edge`, versi pink di `css/cute.css`);
  buka/tutupnya di `js/istilah.js` → `setKamus()`. Panel menempel di kanan layar,
  dibuka lewat tab "Kamus istilah", ditutup dengan tab itu, tombol ✕, Esc, atau klik di luar panel.
  Klik istilah bergaris titik membuka panel langsung di istilah tersebut.

## Catatan

- Urutan `<script>` di akhir `index.html` penting: `utils.js` harus pertama.
  Semua file berbagi variabel global karena dimuat sebagai script biasa (bukan module),
  sehingga tetap jalan saat dibuka langsung dari file tanpa server.
- Progres kuis disimpan di `localStorage` browser dengan kunci `pemweb-modul-v1`.
- Modul 4 sampai 6 tidak berasal dari slide; materinya ditulis khusus mengikuti peta materi kuis.
- Simulator hanya meniru Express + Prisma di browser; tidak ada server/database sungguhan.
# SKS-QUIZ-PEMWEB
