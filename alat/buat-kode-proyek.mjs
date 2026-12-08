// alat/buat-kode-proyek.mjs — salin isi folder proyek-catatan-tugas/ ke js/proyek-kode.js
// agar halaman (yang dibuka tanpa server) bisa menampilkan dan mengunduh kodenya.
// Jalankan ulang setiap kali file proyek diubah:   node alat/buat-kode-proyek.mjs
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = join(fileURLToPath(import.meta.url), '..', '..');
const proyek = join(akar, 'proyek-catatan-tugas');

// urutan tampil di penjelajah file; file baru wajib ditambahkan di sini
const URUTAN = [
  'README.md',
  'backend/package.json', 'backend/tsconfig.json', 'backend/.env.example', 'backend/.gitignore',
  'backend/prisma/schema.prisma',
  'backend/src/index.ts', 'backend/src/app.ts',
  'backend/src/lib/prisma.ts', 'backend/src/lib/tangkap.ts',
  'backend/src/middleware/logger.ts', 'backend/src/middleware/validasiTugas.ts',
  'backend/src/routes/tugas.ts', 'backend/src/controllers/tugasController.ts',
  'frontend/package.json', 'frontend/vite.config.js', 'frontend/index.html', 'frontend/.gitignore',
  'frontend/src/index.css', 'frontend/src/main.jsx', 'frontend/src/App.jsx', 'frontend/src/api.js',
  'frontend/src/components/Layout.jsx', 'frontend/src/pages/DaftarTugas.jsx',
  'frontend/src/components/FormTugas.jsx', 'frontend/src/components/TugasItem.jsx',
  'frontend/src/pages/DetailTugas.jsx', 'frontend/src/pages/Tentang.jsx', 'frontend/src/pages/TidakDitemukan.jsx',
];

const semua = [];
(function jelajah(dir) {
  for (const n of readdirSync(dir)) {
    if (n === 'node_modules' || n === 'dist' || n === '.env') continue;
    const p = join(dir, n);
    if (statSync(p).isDirectory()) jelajah(p);
    else semua.push(relative(proyek, p).split(sep).join('/'));
  }
})(proyek);

const lebih = semua.filter((f) => !URUTAN.includes(f));
const hilang = URUTAN.filter((f) => !semua.includes(f));
if (lebih.length || hilang.length) {
  console.error('Tidak cocok dengan URUTAN.', { lebih, hilang });
  process.exit(1);
}

const data = URUTAN.map((p) => ({ p, k: readFileSync(join(proyek, p), 'utf8').replace(/\r\n/g, '\n') }));
// "</" ditulis "<\/" agar aman saat file ini disisipkan ke dalam <script> (versi satu file)
const json = JSON.stringify(data, null, 1).replace(/<\//g, '<\\/');
writeFileSync(
  join(akar, 'js', 'proyek-kode.js'),
  '/* proyek-kode.js — DIBUAT OTOMATIS oleh alat/buat-kode-proyek.mjs dari folder proyek-catatan-tugas/.\n' +
    '   Jangan diedit langsung: ubah file proyeknya, lalu jalankan ulang alat tersebut. */\n' +
    'const PROYEK_FILES=' + json + ';\n'
);
console.log(`${data.length} file, ${data.reduce((n, f) => n + f.k.split('\n').length, 0)} baris`);
