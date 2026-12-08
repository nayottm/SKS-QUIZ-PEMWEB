# Catatan Tugas

Proyek latihan full-stack yang memakai semua materi modul:
Express API, Prisma & PostgreSQL, React, integrasi API (event, state, effect, fetch, error),
React Router, dan Tailwind CSS.

```
catatan-tugas/
├── backend/    Express + Prisma + PostgreSQL (port 3000)
└── frontend/   React + Vite + React Router + Tailwind (port 5173)
```

## Menjalankan

Butuh Node.js 20 ke atas dan database PostgreSQL (misalnya Neon, gratis).

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env          # lalu isi DATABASE_URL dengan connection string Neon
npx prisma migrate dev --name init
npm run dev                   # API di http://localhost:3000
```

Cek: buka http://localhost:3000/api/halo di browser.

### 2. Frontend (terminal kedua)

```bash
cd frontend
npm install
npm run dev                   # buka http://localhost:5173
```

## Endpoint

| Method | Path | Isi |
|---|---|---|
| GET | /api/tugas?status=aktif\|selesai&cari=kata | semua tugas, beserta kategorinya |
| GET | /api/tugas/:id | satu tugas, 404 jika tidak ada |
| POST | /api/tugas | body `{ judul, catatan?, kategori? }`, balas 201 |
| PUT | /api/tugas/:id | body `{ judul, catatan?, selesai?, kategori? }` |
| DELETE | /api/tugas/:id | hapus, balas data yang dihapus |

Lihat data langsung di database: `npx prisma studio` (di folder backend).
