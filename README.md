# Modul Pemrograman Web

Modul belajar interaktif: Express API, Prisma & PostgreSQL, dan React.
Tanpa build tool — cukup buka `index.html` di browser (klik dua kali, atau pakai
ekstensi **Live Server** di VS Code agar halaman otomatis reload saat disimpan).

## Struktur

```
modul-pemweb/
├── index.html          # seluruh isi & markup halaman (teks materi ada di sini)
├── css/
│   ├── style.css       # tampilan Default; warna utama ada di :root paling atas
│   └── cute.css        # tema Cute (pink + bunga); semua aturan diawali .cute
└── js/
    ├── utils.js        # fungsi bantu ($, esc, simpan progres ke localStorage)
    ├── simulator.js    # simulator request + animasi kereta di bagian atas
    ├── modul-express.js# latihan "kode ini masuk ke mana?"
    ├── modul-prisma.js # Prisma vs SQL, anatomi model, urutan migration
    ├── modul-react.js  # playground BeritaCard + alur boot React
    ├── kuis.js         # semua soal kuis
    ├── istilah.js      # kamus istilah + tooltip istilah di teks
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
| Penutup | `#tugas` | rangkuman jalur + tugas |
| Kamus istilah | `aside.edge#istilah` | panel tepi kanan (seperti edge panel), bisa dibuka/tutup |

Tiap modul memakai pola yang sama: `.mhead` (pita warna di atas), lalu `.route`
berisi beberapa `.stop` (satu stop = satu subbab). Untuk menambah subbab,
salin satu blok `<div class="stop">…</div>`.

## Hal yang sering diubah

- **Warna**: `css/style.css` → `:root` (`--or` Express, `--bl` Prisma, `--cy` React).
- **Soal kuis**: `js/kuis.js` → objek `Q`. Format: `[pertanyaan, [pilihan], indeksBenar, penjelasan]`.
- **Contoh request simulator**: `js/simulator.js` → array `presets`; data awal di `seed()`.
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
- Simulator hanya meniru Express + Prisma di browser; tidak ada server/database sungguhan.
# SKS-QUIZ-PEMWEB
