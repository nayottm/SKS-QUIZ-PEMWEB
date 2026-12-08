/* proyek.js — bagian Proyek akhir "Catatan Tugas".
   Isi file proyek ada di js/proyek-kode.js (dibuat otomatis dari folder proyek-catatan-tugas/).
   - PJ_KET: penjelasan per baris. f = path file, c = potongan teks yang dicari di baris itu,
     k = kemunculan ke-berapa (opsional, mulai 1), n = jumlah baris yang ditandai (opsional),
     m = modul asal materi (e/p/r/a/n/t), t = judul, d = penjelasan (teks di antara backtick tampil sebagai kode).
     Jika kode proyek berubah dan potongan c tidak ditemukan, konsol menampilkan peringatan.
   - PJ_SKENARIO: langkah-langkah satu aksi, memakai format f/c/k/n yang sama.
   - Tombol unduh membuat file .zip langsung di browser (tanpa library). */

const PJ_MOD={
 e:['Express API','#express','Modul 1'],p:['Prisma & PostgreSQL','#prisma','Modul 2'],r:['React','#react','Modul 3'],
 a:['Integrasi API','#api','Modul 4'],n:['React Router','#router','Modul 5'],t:['Tailwind CSS','#tailwind','Modul 6']
};
const PJ_RINGKAS={
 'README.md':'Petunjuk menjalankan proyek dan daftar endpoint.',
 'backend/package.json':'Daftar library backend dan perintah npm run dev.',
 'backend/tsconfig.json':'Pengaturan TypeScript. Import ditulis dengan akhiran .js karena memakai modul ES (NodeNext).',
 'backend/.env.example':'Contoh isi .env. File .env asli berisi password database dan tidak di-commit.',
 'backend/.gitignore':'File yang tidak ikut masuk Git.',
 'backend/prisma/schema.prisma':'Bentuk data: model Tugas dan Kategori beserta relasinya. Diubah menjadi tabel lewat migration.',
 'backend/src/index.ts':'Titik masuk server: menyalakan app di port 3000.',
 'backend/src/app.ts':'Menyusun middleware, memasang router, menangani 404 dan error.',
 'backend/src/lib/prisma.ts':'Satu Prisma Client untuk seluruh backend.',
 'backend/src/lib/tangkap.ts':'Pembungkus agar error dari controller async sampai ke error handler.',
 'backend/src/middleware/logger.ts':'Mencatat setiap request beserta status dan lamanya.',
 'backend/src/middleware/validasiTugas.ts':'Menolak data yang salah sebelum controller dan database disentuh.',
 'backend/src/routes/tugas.ts':'Memasangkan method + path ke middleware dan controller.',
 'backend/src/controllers/tugasController.ts':'Lima fungsi CRUD yang memakai Prisma dan membalas JSON.',
 'frontend/package.json':'Daftar library frontend: React, React Router, Tailwind, Vite.',
 'frontend/vite.config.js':'Vite dengan plugin React (JSX) dan plugin Tailwind.',
 'frontend/index.html':'Satu-satunya file HTML. React mengisi div#root.',
 'frontend/.gitignore':'File yang tidak ikut masuk Git.',
 'frontend/src/index.css':'Memuat Tailwind dan menambah warna merek.',
 'frontend/src/main.jsx':'Memasang App ke halaman, dibungkus BrowserRouter.',
 'frontend/src/App.jsx':'Peta URL ke komponen halaman.',
 'frontend/src/api.js':'Semua komunikasi dengan backend ada di sini.',
 'frontend/src/components/Layout.jsx':'Kerangka tetap: judul, menu, dan Outlet untuk isi halaman.',
 'frontend/src/pages/DaftarTugas.jsx':'Halaman utama: memuat, menambah, mencentang, dan menghapus tugas.',
 'frontend/src/components/FormTugas.jsx':'Form tambah tugas dengan input terkontrol.',
 'frontend/src/components/TugasItem.jsx':'Satu baris tugas. Datanya datang lewat props.',
 'frontend/src/pages/DetailTugas.jsx':'Halaman /tugas/:id untuk membaca dan menulis catatan harian.',
 'frontend/src/pages/Tentang.jsx':'Halaman statis tanpa state dan tanpa API.',
 'frontend/src/pages/TidakDitemukan.jsx':'Halaman 404 di sisi frontend (route path="*").'
};

const PJ_KET=[
 // ---------- backend ----------
 {f:'backend/package.json',c:'"dev": "tsx watch',m:'e',t:'npm run dev',d:'Menjalankan server TypeScript langsung dengan tsx. `watch` memulai ulang server setiap file disimpan.'},
 {f:'backend/package.json',c:'"@prisma/client"',m:'p',t:'Prisma Client dan Prisma CLI',d:'`@prisma/client` dipakai kode untuk query. Paket `prisma` di devDependencies adalah alat baris perintah untuk `migrate` dan `studio`.'},
 {f:'backend/package.json',c:'"express": "^4',m:'e',t:'Express 4',d:'Versi 4 tidak menangkap error dari fungsi async, jadi proyek ini memakai pembungkus `tangkap` (lihat lib/tangkap.ts).'},
 {f:'backend/.env.example',c:'DATABASE_URL=',m:'p',t:'Connection string',d:'Prisma membaca alamat database dari variabel `DATABASE_URL` di file `.env`. Untuk Neon, salin string yang diawali `postgresql://` dari dashboard.'},
 {f:'backend/.gitignore',c:'.env',m:'p',t:'Rahasia tidak di-push',d:'`.env` berisi password database. Yang di-commit hanya `.env.example` tanpa password.'},
 {f:'backend/prisma/schema.prisma',c:'provider = "postgresql"',m:'p',t:'Jenis database',d:'Prisma membuat SQL khusus PostgreSQL. `url` diambil dari `.env` lewat `env("DATABASE_URL")`.'},
 {f:'backend/prisma/schema.prisma',c:'@id @default(autoincrement())',m:'p',t:'Primary key otomatis',d:'Database yang membuat id 1, 2, 3, dan seterusnya. Saat create kita tidak mengirim id.'},
 {f:'backend/prisma/schema.prisma',c:'catatan    String?',m:'p',t:'Boleh kosong',d:'Tanda `?` membuat kolom boleh bernilai NULL. Tugas baru belum punya catatan harian.'},
 {f:'backend/prisma/schema.prisma',c:'selesai    Boolean',n:2,m:'p',t:'Nilai awal',d:'`@default(false)` dan `@default(now())` diisi database jika tidak dikirim. Karena itu POST cukup mengirim judul.'},
 {f:'backend/prisma/schema.prisma',c:'kategori   Kategori?',n:2,m:'p',t:'Relasi ke Kategori',d:'`kategoriId` adalah foreign key yang menyimpan id kategori. `Kategori?` berarti tugas boleh tanpa kategori. Field `kategori` tidak menjadi kolom; ia dipakai Prisma untuk memuat relasi.'},
 {f:'backend/prisma/schema.prisma',c:'nama  String  @unique',m:'p',t:'Nama kategori unik',d:'Karena unik, nama bisa dipakai di `where` untuk mencari kategori. Ini syarat `connectOrCreate` di controller.'},
 {f:'backend/prisma/schema.prisma',c:'tugas Tugas[]',m:'p',t:'Sisi "banyak"',d:'Satu kategori memiliki banyak tugas. Pasangan dari field `kategori` di model Tugas.'},
 {f:'backend/src/index.ts',c:'app.listen(PORT',n:3,m:'e',t:'Server mulai mendengarkan',d:'`app` dibuat di app.ts, sedangkan `listen` di sini. Pemisahan ini membuat app bisa dites tanpa membuka port.'},
 {f:'backend/src/app.ts',c:'app.use(cors(',m:'a',t:'Izinkan frontend',d:'Frontend di port 5173 dan backend di 3000 adalah origin berbeda. Tanpa baris ini browser memblokir response dengan error CORS.'},
 {f:'backend/src/app.ts',c:'app.use(express.json());',m:'e',t:'Baca body JSON',d:'Mengubah body request dengan `Content-Type: application/json` menjadi objek di `req.body`. Harus dipasang sebelum router.'},
 {f:'backend/src/app.ts',c:'app.use(logger);',m:'e',t:'Middleware buatan sendiri',d:'Berjalan untuk setiap request sebelum route. Urutan `app.use` menentukan urutan middleware.'},
 {f:'backend/src/app.ts',c:"app.get('/api/halo'",n:3,m:'e',t:'Route paling sederhana',d:'Dipakai untuk mengecek server menyala. Buka di browser atau Postman: GET http://localhost:3000/api/halo.'},
 {f:'backend/src/app.ts',c:"app.use('/api/tugas', tugasRouter);",m:'e',t:'Memasang router',d:'Semua route di routes/tugas.ts otomatis diawali `/api/tugas`. Route `/:id` di sana menjadi `/api/tugas/:id`.'},
 {f:'backend/src/app.ts',c:'app.use((req, res) => {',n:3,m:'e',t:'404 untuk alamat yang tidak ada',d:'Middleware tanpa path ini hanya tercapai jika tidak ada route di atasnya yang membalas.'},
 {f:'backend/src/app.ts',c:'app.use((err: unknown',n:7,m:'e',t:'Error handler',d:'Express mengenali error handler dari empat parameternya. JSON yang rusak membuat `express.json()` melempar SyntaxError, jadi dibalas 400; error lain dibalas 500 tanpa membocorkan detail.'},
 {f:'backend/src/lib/prisma.ts',c:'new PrismaClient()',m:'p',t:'Satu instance',d:'Setiap PrismaClient membuka koneksi sendiri. Membuatnya sekali lalu dipakai bersama mencegah koneksi database habis.'},
 {f:'backend/src/lib/tangkap.ts',c:'fn(req, res, next).catch(next);',m:'e',t:'Error async diteruskan',d:'Jika query Prisma gagal, Promise ditolak. `.catch(next)` memanggil `next(err)` sehingga error handler di app.ts yang membalas. Tanpa ini, request menggantung.'},
 {f:'backend/src/middleware/logger.ts',c:"res.on('finish'",n:4,m:'e',t:'Mencatat setelah response terkirim',d:'Status code baru diketahui di akhir, jadi pencatatan dipasang pada event `finish`. Contoh di terminal: `POST /api/tugas -> 201 (35 ms)`.'},
 {f:'backend/src/middleware/logger.ts',c:'next();',m:'e',t:'Lanjut ke tahap berikutnya',d:'Tanpa `next()`, request berhenti di sini dan client menunggu selamanya.'},
 {f:'backend/src/middleware/validasiTugas.ts',c:'Number.isInteger(Number(req.params.id))',n:3,m:'e',t:'Tolak id bukan angka',d:'`/api/tugas/abc` dibalas 400 sebelum Prisma menerima `NaN`. Parameter URL selalu string, jadi diubah dengan `Number()`.'},
 {f:'backend/src/middleware/validasiTugas.ts',c:'= req.body ?? {};',m:'e',t:'Ambil isi body',d:'`?? {}` mencegah error jika body kosong. Destructuring mengambil field yang diperiksa.'},
 {f:'backend/src/middleware/validasiTugas.ts',c:"typeof judul !== 'string'",n:3,m:'e',t:'Validasi wajib',d:'`return` membuat fungsi berhenti, jadi `next()` tidak dipanggil dan controller tidak pernah jalan. Client menerima 400 dengan pesan yang jelas.'},
 {f:'backend/src/middleware/validasiTugas.ts',c:'next();',k:2,m:'e',t:'Lolos validasi',d:'Hanya data yang lolos semua pemeriksaan yang sampai ke controller.'},
 {f:'backend/src/routes/tugas.ts',c:'export const tugasRouter = Router();',m:'e',t:'Router terpisah',d:'Route dikelompokkan per sumber data. Proyek lebih besar tinggal menambah file router baru.'},
 {f:'backend/src/routes/tugas.ts',c:"tugasRouter.get('/', tangkap(getSemua));",n:5,m:'e',t:'Lima endpoint CRUD',d:'GET membaca, POST membuat, PUT mengubah, DELETE menghapus. Fungsi-fungsi di tengah adalah middleware yang dijalankan berurutan sebelum controller.'},
 {f:'backend/src/routes/tugas.ts',c:"tugasRouter.put('/:id'",m:'e',t:'Rantai middleware',d:'Urutannya: `cekId`, lalu `validasiTugas`, lalu `ubah`. Masing-masing bisa menghentikan request dengan membalas sendiri.'},
 {f:'backend/src/controllers/tugasController.ts',c:'const denganKategori',m:'p',t:'include relasi',d:'`include: { kategori: true }` membuat Prisma melakukan JOIN, sehingga setiap tugas membawa objek `kategori` lengkap dengan nama.'},
 {f:'backend/src/controllers/tugasController.ts',c:'connectOrCreate: {',n:4,m:'p',t:'Hubungkan atau buat',d:'Jika kategori dengan nama itu sudah ada, tugas dihubungkan ke sana. Jika belum, kategori dibuat dulu. Pengguna cukup mengetik nama kategori.'},
 {f:'backend/src/controllers/tugasController.ts',c:"err.code === 'P2025'",m:'p',t:'Kode error Prisma',d:'P2025 berarti record yang mau di-update atau dihapus tidak ada. Kode ini diubah menjadi 404, bukan 500.'},
 {f:'backend/src/controllers/tugasController.ts',c:'const { status, cari } = req.query;',m:'e',t:'Membaca query string',d:'`GET /api/tugas?status=aktif` mengisi `req.query.status` dengan "aktif".'},
 {f:'backend/src/controllers/tugasController.ts',c:"mode: 'insensitive'",m:'p',t:'Pencarian tanpa beda huruf besar',d:'Di PostgreSQL menjadi `ILIKE`, jadi "prisma" juga menemukan "Laporan Prisma".'},
 {f:'backend/src/controllers/tugasController.ts',c:'const daftar = await prisma.tugas.findMany({',n:5,m:'p',t:'findMany',d:'Kurang lebih: `SELECT * FROM "Tugas" LEFT JOIN "Kategori" … WHERE … ORDER BY selesai ASC, dibuat DESC`. Tugas yang belum selesai tampil di atas.'},
 {f:'backend/src/controllers/tugasController.ts',c:'res.json(daftar);',m:'e',t:'200 dan JSON',d:'`res.json` mengubah array menjadi teks JSON dan memakai status 200 jika tidak ditentukan.'},
 {f:'backend/src/controllers/tugasController.ts',c:'await prisma.tugas.findUnique({',n:4,m:'p',t:'findUnique',d:'Mencari berdasarkan field unik. Jika tidak ada hasilnya `null`, bukan error.'},
 {f:'backend/src/controllers/tugasController.ts',c:'if (!tugas) {',n:3,m:'e',t:'null menjadi 404',d:'Controller yang memutuskan status code. Frontend membaca pesan `error` dari body ini.'},
 {f:'backend/src/controllers/tugasController.ts',c:'await prisma.tugas.create({',n:8,m:'p',t:'create',d:'Hanya mengirim judul, catatan, dan relasi kategori. id, selesai, dan dibuat diisi default dari schema.'},
 {f:'backend/src/controllers/tugasController.ts',c:'res.status(201).json(tugas);',m:'e',t:'201 Created',d:'Status untuk data baru. Body berisi tugas lengkap dengan id dari database, sehingga frontend bisa langsung menampilkannya.'},
 {f:'backend/src/controllers/tugasController.ts',c:'{ disconnect: true }',m:'p',t:'Melepas relasi',d:'Jika kategori dikosongkan saat edit, hubungan ke kategori lama dilepas. Kategorinya sendiri tidak dihapus.'},
 {f:'backend/src/controllers/tugasController.ts',c:'throw err;',m:'e',t:'Error lain dilempar lagi',d:'Hanya P2025 yang ditangani di sini. Error lain diteruskan oleh `tangkap` ke error handler dan dibalas 500.'},
 {f:'backend/src/controllers/tugasController.ts',c:'await prisma.tugas.delete(',m:'p',t:'delete',d:'Mengembalikan baris yang dihapus, lalu dikirim sebagai response.'},
 // ---------- frontend ----------
 {f:'frontend/package.json',c:'"react": "^19',n:2,m:'r',t:'React',d:'`react` berisi komponen dan hook; `react-dom` menampilkannya di browser.'},
 {f:'frontend/package.json',c:'"react-router"',m:'n',t:'React Router 7',d:'Diimpor dari `react-router`. Di proyek versi 6, ganti menjadi `react-router-dom`.'},
 {f:'frontend/package.json',c:'"tailwindcss"',n:1,m:'t',t:'Tailwind 4',d:'Bersama `@tailwindcss/vite` di baris atasnya. Tidak perlu tailwind.config.js.'},
 {f:'frontend/vite.config.js',c:'plugins: [react(), tailwindcss()]',m:'t',t:'Dua plugin Vite',d:'`react()` mengubah JSX menjadi JavaScript; `tailwindcss()` memindai file dan membuat CSS untuk kelas yang dipakai.'},
 {f:'frontend/index.html',c:'<div id="root"></div>',m:'r',t:'Tempat aplikasi',d:'HTML ini hampir kosong. Seluruh tampilan dibuat React di dalam div ini.'},
 {f:'frontend/index.html',c:'<script type="module"',m:'r',t:'Titik masuk',d:'Vite memuat main.jsx dari sini. Dalam SPA, file ini dipakai untuk semua URL.'},
 {f:'frontend/src/index.css',c:'@import "tailwindcss";',m:'t',t:'Memuat Tailwind',d:'Satu baris ini menggantikan tiga direktif `@tailwind` di versi 3.'},
 {f:'frontend/src/index.css',c:'--color-merek',m:'t',t:'Warna sendiri',d:'Variabel `--color-merek` di `@theme` membuat kelas `bg-merek`, `text-merek`, `ring-merek`, dan `accent-merek` tersedia.'},
 {f:'frontend/src/main.jsx',c:'createRoot(',m:'r',t:'Memasang aplikasi',d:'React mengambil `div#root` lalu merender `App` ke dalamnya.'},
 {f:'frontend/src/main.jsx',c:'<StrictMode>',m:'a',t:'StrictMode',d:'Saat development, efek dijalankan dua kali untuk menguji cleanup. Itulah alasan DaftarTugas memakai penanda `batal`.'},
 {f:'frontend/src/main.jsx',c:'<BrowserRouter>',m:'n',t:'Router membungkus App',d:'Semua `Link`, `NavLink`, dan hook router di dalam App membaca URL dari sini.'},
 {f:'frontend/src/App.jsx',c:'<Route path="/" element={<Layout />}>',m:'n',t:'Layout route',d:'Layout selalu tampil. Child route di bawahnya dirender di `<Outlet />` milik Layout.'},
 {f:'frontend/src/App.jsx',c:'<Route index',m:'n',t:'Route index',d:'Tampil saat URL tepat `/`. Daftar tugas adalah halaman utama.'},
 {f:'frontend/src/App.jsx',c:'path="tugas/:id"',m:'n',t:'Parameter URL',d:'`/tugas/7` merender DetailTugas dengan `useParams().id === "7"`. Path child ditulis tanpa `/` di depan.'},
 {f:'frontend/src/App.jsx',c:'path="*"',m:'n',t:'404 frontend',d:'Menangkap URL yang tidak cocok, misalnya `/abc`. Tetap di dalam Layout sehingga menu tetap tampil.'},
 {f:'frontend/src/api.js',c:"const API = 'http://localhost:3000/api';",m:'a',t:'Alamat backend di satu tempat',d:'Saat deploy cukup ganti baris ini.'},
 {f:'frontend/src/api.js',c:'const res = await fetch(',m:'a',t:'fetch',d:'Mengirim request lalu menunggu response. Jika jaringan putus atau server mati, baris ini melempar `TypeError: Failed to fetch`.'},
 {f:'frontend/src/api.js',c:"'Content-Type': 'application/json'",m:'a',t:'Header JSON',d:'Tanpa header ini, `express.json()` tidak membaca body dan validasi di backend menolak dengan "Judul wajib diisi".'},
 {f:'frontend/src/api.js',c:'await res.json().catch(() => null)',m:'a',t:'Membaca body',d:'`res.json()` juga async. `.catch` menjaga agar response tanpa body JSON tidak membuat error kedua.'},
 {f:'frontend/src/api.js',c:'if (!res.ok) {',n:3,m:'a',t:'Memeriksa res.ok',d:'fetch tidak menganggap 400, 404, atau 500 sebagai error. Pemeriksaan ini mengubahnya menjadi `Error` berisi pesan dari backend, sehingga komponen cukup memakai try/catch.'},
 {f:'frontend/src/api.js',c:'daftar: (params = {})',m:'a',t:'Query string dari objek',d:'`new URLSearchParams({ status: "aktif" })` menghasilkan `status=aktif`.'},
 {f:'frontend/src/api.js',c:"body: JSON.stringify(data) })",m:'a',t:'Body harus string',d:'fetch mengirim teks, jadi objek diubah dengan `JSON.stringify`. Tanpa itu server menerima `[object Object]`.'},
 {f:'frontend/src/components/Layout.jsx',c:'const kelasMenu = ({ isActive })',m:'n',t:'className dari NavLink',d:'NavLink memanggil fungsi ini dengan `isActive`, jadi menu yang sedang dibuka bisa diberi gaya berbeda.'},
 {f:'frontend/src/components/Layout.jsx',c:"isActive ? 'bg-merek text-white'",m:'t',t:'Kelas bersyarat',d:'Kedua kemungkinan ditulis utuh sehingga Tailwind membuat CSS keduanya.'},
 {f:'frontend/src/components/Layout.jsx',c:'md:py-10',m:'t',t:'Wadah responsif',d:'`mx-auto max-w-2xl` menaruh isi di tengah dengan lebar maksimum. `py-6 md:py-10` menambah jarak atas-bawah mulai 768px.'},
 {f:'frontend/src/components/Layout.jsx',c:'<NavLink to="/" end',m:'n',t:'end',d:'Tanpa `end`, menu Tugas ikut aktif di semua halaman karena setiap URL diawali `/`.'},
 {f:'frontend/src/components/Layout.jsx',c:'<Outlet />',m:'n',t:'Outlet',d:'Tempat halaman anak (DaftarTugas, DetailTugas, Tentang) dirender.'},
 {f:'frontend/src/pages/DaftarTugas.jsx',c:'const [daftar, setDaftar] = useState([]);',n:4,m:'a',t:'State halaman',d:'Data, status loading, error saat memuat, dan pesan error saat aksi. Tampilan dipilih dari kombinasi keempatnya.'},
 {f:'frontend/src/pages/DaftarTugas.jsx',c:'const [params, setParams] = useSearchParams();',n:2,m:'n',t:'Filter disimpan di URL',d:'`/?status=selesai` bisa dibagikan atau di-refresh tanpa kehilangan filter. Jika tidak ada, nilainya "semua".'},
 {f:'frontend/src/pages/DaftarTugas.jsx',c:'useEffect(() => {',m:'a',t:'Memuat data setelah render',d:'Fetch adalah efek samping, jadi diletakkan di useEffect, bukan langsung di badan komponen.'},
 {f:'frontend/src/pages/DaftarTugas.jsx',c:'let batal = false;',m:'a',t:'Penanda batal',d:'Jika filter diganti cepat, response lama bisa datang setelah response baru. Penanda ini membuat hasil lama diabaikan.'},
 {f:'frontend/src/pages/DaftarTugas.jsx',c:'return () => {',n:3,m:'a',t:'Cleanup',d:'Dijalankan sebelum efek berikutnya dan saat halaman ditinggalkan.'},
 {f:'frontend/src/pages/DaftarTugas.jsx',c:'}, [status]);',m:'a',t:'Dependency [status]',d:'Efek berjalan saat pertama tampil dan setiap filter di URL berubah. Tanpa array, efek berjalan setiap render dan membuat loop.'},
 {f:'frontend/src/pages/DaftarTugas.jsx',c:'const baru = await api.tambah(data);',n:2,m:'a',t:'Tambah lalu perbarui state',d:'Tugas baru dari response (sudah punya id) disisipkan di depan dengan array baru. Tidak perlu memuat ulang seluruh daftar.'},
 {f:'frontend/src/pages/DaftarTugas.jsx',c:'lama.map((t) => (t.id === hasil.id ? hasil : t))',m:'a',t:'Ganti satu item',d:'`map` menghasilkan array baru dengan satu tugas diganti versi terbaru dari server.'},
 {f:'frontend/src/pages/DaftarTugas.jsx',c:'lama.filter((t) => t.id !== id)',m:'a',t:'Hapus dari state',d:'`filter` membuat array baru tanpa tugas yang dihapus.'},
 {f:'frontend/src/pages/DaftarTugas.jsx',c:'async function jalankan(aksi) {',n:7,m:'a',t:'Menangkap error aksi',d:'Jika centang atau hapus gagal, pesan ditampilkan di atas daftar tanpa mengganti seluruh halaman dengan pesan error.'},
 {f:'frontend/src/pages/DaftarTugas.jsx',c:'<FormTugas onTambah={tambah} />',m:'r',t:'Props berisi fungsi',d:'Form tidak tahu cara menyimpan. Ia memanggil `onTambah`, dan DaftarTugas yang mengurus fetch serta state.'},
 {f:'frontend/src/pages/DaftarTugas.jsx',c:'onClick={() => setParams(',m:'n',t:'Mengubah URL',d:'Klik filter mengubah `?status=` di URL. URL berubah, `status` berubah, efek memuat ulang.'},
 {f:'frontend/src/pages/DaftarTugas.jsx',c:"status === f.nilai ? 'bg-white shadow'",m:'t',t:'Tombol aktif',d:'Kelas bersyarat dengan template string. Kedua nama kelas tertulis utuh.'},
 {f:'frontend/src/pages/DaftarTugas.jsx',c:'{loading ? (',m:'a',t:'Satu tampilan untuk tiap keadaan',d:'Urutannya: sedang memuat, gagal, kosong, lalu daftar. Pengguna selalu tahu apa yang terjadi.'},
 {f:'frontend/src/pages/DaftarTugas.jsx',c:'{daftar.map((t) => (',n:3,m:'r',t:'Render daftar',d:'Setiap item butuh `key` yang stabil. id dari database cocok, indeks array tidak.'},
 {f:'frontend/src/components/FormTugas.jsx',c:"const [judul, setJudul] = useState('');",m:'r',t:'State milik form',d:'Isi input disimpan di komponen ini sendiri. Komponen lain tidak perlu tahu.'},
 {f:'frontend/src/components/FormTugas.jsx',c:'e.preventDefault();',m:'a',t:'Cegah reload',d:'Form bawaan browser memuat ulang halaman saat disubmit. Baris ini membatalkannya.'},
 {f:'frontend/src/components/FormTugas.jsx',c:'value={judul}',n:2,m:'a',t:'Controlled input',d:'Nilai input selalu sama dengan state. Karena itu `setJudul("")` setelah berhasil langsung mengosongkan input.'},
 {f:'frontend/src/components/FormTugas.jsx',c:'await onTambah({ judul, kategori });',m:'r',t:'Memanggil props',d:'Jika `onTambah` melempar error (misalnya 400 dari validasi backend), alur pindah ke `catch` dan pesannya tampil di bawah form.'},
 {f:'frontend/src/components/FormTugas.jsx',c:'} finally {',n:2,m:'a',t:'finally',d:'Tombol kembali aktif baik saat berhasil maupun gagal.'},
 {f:'frontend/src/components/FormTugas.jsx',c:'flex flex-col gap-2 md:flex-row',m:'t',t:'Mobile-first',d:'Di ponsel input bertumpuk ke bawah; mulai 768px berjajar ke samping.'},
 {f:'frontend/src/components/FormTugas.jsx',c:'focus:ring-merek/30',m:'t',t:'Varian focus:',d:'Saat input difokus, muncul cincin warna merek dengan transparansi 30%.'},
 {f:'frontend/src/components/FormTugas.jsx',c:'disabled={menyimpan}',m:'a',t:'Cegah klik ganda',d:'Selama request berjalan tombol mati, jadi tugas tidak tersimpan dua kali. `disabled:opacity-50` membuatnya terlihat pudar.'},
 {f:'frontend/src/components/TugasItem.jsx',c:'const WARNA_KATEGORI = [',n:6,m:'t',t:'Kelas lengkap, bukan dirakit',d:'Menulis `bg-${warna}-100` tidak akan bekerja karena Tailwind hanya membuat kelas yang tertulis utuh. Daftar ini dipilih berdasarkan id kategori.'},
 {f:'frontend/src/components/TugasItem.jsx',c:'export default function TugasItem(',m:'r',t:'Props',d:'Data tugas dan dua fungsi datang dari induk. TugasItem hanya menampilkan dan meneruskan event.'},
 {f:'frontend/src/components/TugasItem.jsx',c:'onChange={onToggle}',m:'a',t:'Event diteruskan',d:'Mencentang kotak memanggil fungsi dari DaftarTugas. Fungsi itulah yang mengirim PUT.'},
 {f:'frontend/src/components/TugasItem.jsx',c:'to={`/tugas/${tugas.id}`}',m:'n',t:'Link ke detail',d:'Berpindah ke `/tugas/7` tanpa memuat ulang halaman.'},
 {f:'frontend/src/components/TugasItem.jsx',c:"'text-slate-400 line-through'",m:'t',t:'Gaya dari data',d:'Tugas selesai dicoret dan dipudarkan. Begitu state berubah, kelasnya ikut berganti.'},
 {f:'frontend/src/components/TugasItem.jsx',c:'{tugas.kategori && (',n:5,m:'r',t:'Render bersyarat',d:'Label hanya tampil jika tugas punya kategori. Data `kategori` ada karena backend memakai `include`.'},
 {f:'frontend/src/pages/DetailTugas.jsx',c:'const { id } = useParams();',m:'n',t:'Membaca :id',d:'Nilainya string, misalnya "7". Langsung dipakai di URL fetch, jadi tidak perlu diubah ke angka.'},
 {f:'frontend/src/pages/DetailTugas.jsx',c:'const navigate = useNavigate();',m:'n',t:'Navigasi dari kode',d:'Dipakai setelah hapus berhasil untuk kembali ke daftar.'},
 {f:'frontend/src/pages/DetailTugas.jsx',c:"useState('memuat')",m:'a',t:'Satu state untuk keadaan',d:'Daripada dua boolean `loading` dan `error`, satu string mencegah kombinasi yang mustahil.'},
 {f:'frontend/src/pages/DetailTugas.jsx',c:'}, [id]);',m:'a',t:'Dependency [id]',d:'Pindah dari `/tugas/1` ke `/tugas/2` memakai komponen yang sama. Tanpa `[id]`, data tugas 1 tetap tampil.'},
 {f:'frontend/src/pages/DetailTugas.jsx',c:'.catch((err) => {',n:4,m:'a',t:'404 menjadi pesan',d:'Untuk `/tugas/99`, backend membalas 404, api.js melempar Error berisi "Tugas 99 tidak ditemukan", dan pesan itu yang tampil.'},
 {f:'frontend/src/pages/DetailTugas.jsx',c:"navigate('/', { replace: true });",m:'n',t:'replace',d:'Halaman detail tugas yang sudah dihapus diganti di riwayat, jadi tombol Back tidak membawa kembali ke halaman yang kosong.'},
 {f:'frontend/src/pages/DetailTugas.jsx',c:"if (status === 'memuat') return",m:'r',t:'Return lebih awal',d:'Komponen bisa mengembalikan JSX berbeda sesuai keadaan sebelum mencapai tampilan utama.'},
 {f:'frontend/src/pages/DetailTugas.jsx',c:'value={catatan}',n:2,m:'a',t:'Textarea terkontrol',d:'Catatan harian disimpan di state dan baru dikirim ke backend saat tombol Simpan ditekan.'},
 {f:'frontend/src/pages/Tentang.jsx',c:'export default function Tentang()',m:'r',t:'Komponen paling sederhana',d:'Tanpa state, props, atau efek. Hanya mengembalikan JSX.'},
 {f:'frontend/src/pages/TidakDitemukan.jsx',c:'const { pathname } = useLocation();',m:'n',t:'URL saat ini',d:'`useLocation` memberi pathname yang sedang dibuka untuk ditampilkan di pesan.'}
];

const PJ_SKENARIO=[
 {t:'Membuka aplikasi',s:[
  {f:'frontend/src/main.jsx',c:'<BrowserRouter>',d:'Pengguna membuka `http://localhost:5173/`. React dipasang dan BrowserRouter membaca URL `/`.'},
  {f:'frontend/src/App.jsx',c:'<Route index',d:'`/` cocok dengan Layout dan route index, jadi DaftarTugas dirender di dalam Outlet.'},
  {f:'frontend/src/pages/DaftarTugas.jsx',c:'const [loading, setLoading] = useState(true);',d:'Render pertama: `loading` bernilai true, jadi yang tampil "Memuat tugas…".'},
  {f:'frontend/src/pages/DaftarTugas.jsx',c:'.daftar(status',d:'Setelah render, useEffect berjalan. Filter "semua", jadi `api.daftar({})` dipanggil.'},
  {f:'frontend/src/api.js',c:'const res = await fetch(',d:'Browser mengirim `GET http://localhost:3000/api/tugas?` ke backend.'},
  {f:'backend/src/app.ts',c:'app.use(cors(',d:'Backend menambahkan header izin untuk origin 5173 supaya browser mau memberikan response ke React.'},
  {f:'backend/src/app.ts',c:'app.use(logger);',d:'Logger memasang pencatat lalu memanggil `next()`.'},
  {f:'backend/src/routes/tugas.ts',c:"tugasRouter.get('/', tangkap(getSemua));",d:'Path `/api/tugas` dengan method GET cocok dengan route ini, jadi `getSemua` dipanggil.'},
  {f:'backend/src/controllers/tugasController.ts',c:'const daftar = await prisma.tugas.findMany({',n:5,d:'Prisma menjalankan SELECT dengan JOIN ke Kategori di PostgreSQL.'},
  {f:'backend/src/controllers/tugasController.ts',c:'res.json(daftar);',d:'Backend membalas 200 dengan array tugas dalam JSON. Terminal mencatat `GET /api/tugas? -> 200`.'},
  {f:'frontend/src/api.js',c:'if (!res.ok) {',n:3,d:'Status 200, jadi `res.ok` true dan data dikembalikan.'},
  {f:'frontend/src/pages/DaftarTugas.jsx',c:'if (!batal) setDaftar(data);',d:'State `daftar` terisi, lalu `finally` mematikan loading. Dua perubahan state memicu render ulang.'},
  {f:'frontend/src/pages/DaftarTugas.jsx',c:'{daftar.map((t) => (',n:3,d:'Render ulang: setiap tugas ditampilkan oleh komponen TugasItem.'}
 ]},
 {t:'Menambah tugas',s:[
  {f:'frontend/src/components/FormTugas.jsx',c:'value={judul}',n:2,d:'Pengguna mengetik "Laporan Prisma". Setiap ketikan memanggil `setJudul`, dan input menampilkan isi state.'},
  {f:'frontend/src/components/FormTugas.jsx',c:'e.preventDefault();',d:'Tombol Tambah ditekan, `onSubmit` berjalan. Reload halaman dibatalkan.'},
  {f:'frontend/src/components/FormTugas.jsx',c:'setMenyimpan(true);',d:'Tombol mati dan tulisannya menjadi "Menyimpan…".'},
  {f:'frontend/src/components/FormTugas.jsx',c:'await onTambah({ judul, kategori });',d:'Form memanggil fungsi dari props, yaitu `tambah` milik DaftarTugas.'},
  {f:'frontend/src/pages/DaftarTugas.jsx',c:'const baru = await api.tambah(data);',d:'DaftarTugas meneruskan data ke api.js.'},
  {f:'frontend/src/api.js',c:"tambah: (data) =>",d:'Request `POST /api/tugas` dengan body `{"judul":"Laporan Prisma","kategori":"Kuliah"}` dan header JSON.'},
  {f:'backend/src/app.ts',c:'app.use(express.json());',d:'Body JSON dibaca menjadi `req.body`.'},
  {f:'backend/src/routes/tugas.ts',c:"tugasRouter.post('/'",d:'Route POST cocok. Sebelum controller, `validasiTugas` dijalankan.'},
  {f:'backend/src/middleware/validasiTugas.ts',c:"typeof judul !== 'string'",n:3,d:'Judul ada dan berupa teks, jadi tidak ditolak.'},
  {f:'backend/src/middleware/validasiTugas.ts',c:'next();',k:2,d:'Semua pemeriksaan lolos, request diteruskan ke controller `buat`.'},
  {f:'backend/src/controllers/tugasController.ts',c:'await prisma.tugas.create({',n:8,d:'Prisma menyimpan tugas. Kategori "Kuliah" dihubungkan atau dibuat lewat `connectOrCreate`.'},
  {f:'backend/src/controllers/tugasController.ts',c:'res.status(201).json(tugas);',d:'Balasan 201 berisi tugas baru, lengkap dengan id dan kategorinya.'},
  {f:'frontend/src/pages/DaftarTugas.jsx',c:'setDaftar((lama) => [baru, ...lama]);',d:'Tugas baru disisipkan di awal array baru. React merender ulang daftar.'},
  {f:'frontend/src/components/FormTugas.jsx',c:"setJudul('');",n:2,d:'Kembali di form: input dikosongkan, dan `finally` menghidupkan tombol lagi.'}
 ]},
 {t:'Mencentang selesai',s:[
  {f:'frontend/src/components/TugasItem.jsx',c:'onChange={onToggle}',d:'Pengguna mencentang kotak. TugasItem memanggil fungsi dari props.'},
  {f:'frontend/src/pages/DaftarTugas.jsx',c:'onToggle={() => jalankan(() => toggle(t))}',d:'Fungsi itu menjalankan `toggle(t)` di dalam `jalankan`, supaya error bisa ditampilkan.'},
  {f:'frontend/src/pages/DaftarTugas.jsx',c:'const hasil = await api.ubah(tugas.id, {',n:6,d:'Data tugas dikirim ulang dengan `selesai` dibalik. PUT mengirim data lengkap, bukan hanya satu field.'},
  {f:'backend/src/routes/tugas.ts',c:"tugasRouter.put('/:id'",d:'`PUT /api/tugas/3` melewati `cekId`, `validasiTugas`, lalu `ubah`.'},
  {f:'backend/src/controllers/tugasController.ts',c:'const tugas = await prisma.tugas.update({',n:9,d:'Prisma menjalankan UPDATE dan mengembalikan baris terbaru beserta kategorinya.'},
  {f:'backend/src/controllers/tugasController.ts',c:'res.json(tugas);',k:2,d:'Balasan 200 berisi tugas yang sudah ditandai selesai.'},
  {f:'frontend/src/pages/DaftarTugas.jsx',c:'lama.map((t) => (t.id === hasil.id ? hasil : t))',d:'Tugas lama di state diganti versi dari server.'},
  {f:'frontend/src/components/TugasItem.jsx',c:"'text-slate-400 line-through'",d:'Render ulang: `tugas.selesai` true, jadi judul dicoret dan dipudarkan oleh kelas Tailwind.'}
 ]},
 {t:'Membuka tugas yang tidak ada',s:[
  {f:'frontend/src/App.jsx',c:'path="tugas/:id"',d:'Pengguna membuka `/tugas/99`. Route `tugas/:id` cocok dengan id "99", walaupun datanya belum tentu ada.'},
  {f:'frontend/src/pages/DetailTugas.jsx',c:'const { id } = useParams();',d:'`id` bernilai "99".'},
  {f:'frontend/src/pages/DetailTugas.jsx',c:'.ambil(id)',d:'Efek dengan `[id]` berjalan dan memanggil `GET /api/tugas/99`.'},
  {f:'backend/src/middleware/validasiTugas.ts',c:'Number.isInteger(Number(req.params.id))',d:'"99" adalah angka bulat, jadi `cekId` meneruskan request.'},
  {f:'backend/src/controllers/tugasController.ts',c:'await prisma.tugas.findUnique({',n:4,d:'Tidak ada baris dengan id 99. Hasilnya `null`.'},
  {f:'backend/src/controllers/tugasController.ts',c:'if (!tugas) {',n:3,d:'Controller membalas 404 dengan `{ "error": "Tugas 99 tidak ditemukan" }`.'},
  {f:'frontend/src/api.js',c:'if (!res.ok) {',n:3,d:'`res.ok` false. api.js melempar Error berisi pesan dari backend.'},
  {f:'frontend/src/pages/DetailTugas.jsx',c:'.catch((err) => {',n:4,d:'Error ditangkap: pesan disimpan dan status menjadi "gagal".'},
  {f:'frontend/src/pages/DetailTugas.jsx',c:"if (status === 'gagal') {",n:9,d:'Yang tampil adalah pesan "Tugas 99 tidak ditemukan" dan link kembali ke daftar.'}
 ]},
 {t:'Server mati',s:[
  {f:'frontend/src/api.js',c:'const res = await fetch(',d:'Backend belum dijalankan. fetch tidak mendapat response sama sekali dan melempar `TypeError: Failed to fetch`.'},
  {f:'frontend/src/pages/DaftarTugas.jsx',c:'if (!batal) setError(err.message);',d:'Error ditangkap di `.catch` lalu disimpan di state `error`.'},
  {f:'frontend/src/pages/DaftarTugas.jsx',c:'Gagal memuat: {error}',d:'Tampilan error menjelaskan apa yang harus dicek. Halaman tidak kosong dan tidak crash.'},
  {f:'frontend/src/pages/Tentang.jsx',c:'tidak memanggil API',d:'Halaman yang tidak memanggil API tetap tampil normal. Router berjalan di browser, bukan di server.'}
 ]}
];

const PJ_TANTANGAN=[
 ['Tenggat waktu','p e r t','Tambah `tenggat DateTime?` di model Tugas, jalankan `npx prisma migrate dev --name tenggat`, terima `tenggat` di validasi dan controller, lalu tambahkan `<input type="date">` di FormTugas. Tampilkan tanggalnya dengan `text-red-600` jika sudah lewat.','schema.prisma, validasiTugas.ts, tugasController.ts, FormTugas.jsx, TugasItem.jsx'],
 ['Filter per kategori','e p n','Buat route `GET /api/kategori` yang memakai `prisma.kategori.findMany()`. Di frontend, tampilkan pilihan kategori dan simpan di URL sebagai `?kategori=Kuliah`, lalu tambahkan `where.kategori = { nama: kategori }` di `getSemua`.','routes/, controllers/, api.js, DaftarTugas.jsx'],
 ['Edit judul di halaman detail','a r','Jadikan judul di DetailTugas sebagai input terkontrol seperti catatan, lalu kirim dengan `api.ubah`. Tampilkan pesan error dari backend jika judul dikosongkan.','DetailTugas.jsx'],
 ['Endpoint PATCH','e p','Tambah `PATCH /api/tugas/:id` yang hanya menerima `{ selesai }`, sehingga mencentang tidak perlu mengirim judul dan kategori. Bandingkan dengan PUT yang mengganti data lengkap.','routes/tugas.ts, tugasController.ts, api.js'],
 ['Tombol coba lagi','a','Saat memuat gagal, tampilkan tombol Coba lagi. Petunjuk: tambah state `ulang` berisi angka, masukkan ke dependency array, dan naikkan nilainya saat tombol diklik.','DaftarTugas.jsx'],
 ['Mode gelap','t','Tambahkan varian `dark:` pada wadah dan kartu, misalnya `dark:bg-slate-900 dark:text-slate-100`. Secara bawaan mengikuti pengaturan sistem operasi.','Layout.jsx, TugasItem.jsx, FormTugas.jsx']
];

/* ---------- data bantu ---------- */
const PJ_FILES_MAP=Object.fromEntries(PROYEK_FILES.map(f=>[f.p,f.k.split('\n')]));
// cari baris untuk {f,c,k}: kembalikan indeks 0-based, atau -1
function pjCari(x){
 const b=PJ_FILES_MAP[x.f];if(!b)return -1;let ke=x.k||1;
 for(let i=0;i<b.length;i++)if(b[i].includes(x.c)&&--ke===0)return i;
 return -1;
}
function pjSiapkan(list,nama){
 list.forEach(x=>{x.l=pjCari(x);x.n=x.n||1;if(x.l<0)console.warn(`proyek.js: ${nama} tidak menemukan "${x.c}" di ${x.f}`)});
}
pjSiapkan(PJ_KET,'PJ_KET');PJ_SKENARIO.forEach(s=>pjSiapkan(s.s,'skenario "'+s.t+'"'));
const pjFmt=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>');
const pjTag=m=>`<span class="rd ${m}">${m.toUpperCase()}</span>`;

/* tampilkan isi file sebagai baris; tanda = {baris: kelas} */
function pjKodeHTML(path,tanda){
 return PJ_FILES_MAP[path].map((t,i)=>{
  const k=tanda[i]||'';
  return `<span class="pl ${k.cls||''}" data-l="${i}"${k.a!==undefined?` data-a="${k.a}" tabindex="0" role="button" aria-label="Penjelasan baris ${i+1}"`:''}><i>${i+1}</i>${esc(t)||' '}</span>`;
 }).join('');
}
function pjGulirKe(pre,baris){
 const el=pre.querySelector(`[data-l="${baris}"]`);if(!el)return;
 const atas=el.offsetTop-pre.clientHeight/3;
 pre.scrollTo({top:Math.max(0,atas),behavior:reduce?'auto':'smooth'});
}

/* ---------- penjelajah kode ---------- */
const PJ={file:'backend/src/app.ts',filter:'',aktif:null};
function pjKetFile(f){return PJ_KET.map((x,i)=>({x,i})).filter(o=>o.x.f===f&&o.x.l>=0)}
function renderPjFilter(){
 const tombol=[['','Semua materi']].concat(Object.entries(PJ_MOD).map(([k,v])=>[k,v[0]]));
 $('#pjFilter').innerHTML=tombol.map(([k,t])=>`<button class="chip ${PJ.filter===k?'on':''}" data-pjm="${k}" aria-pressed="${PJ.filter===k}">${k?pjTag(k):''}${esc(t)}</button>`).join('');
}
function renderPjTree(){
 const grup={};PROYEK_FILES.forEach(f=>{const g=f.p.includes('/')?f.p.split('/')[0]:'';(grup[g]=grup[g]||[]).push(f.p)});
 $('#pjTree').innerHTML=Object.entries(grup).map(([g,fs])=>`<div class="pj-grp">${g?`<h4>${esc(g)}/</h4>`:''}${fs.map(p=>{
  const n=pjKetFile(p).filter(o=>!PJ.filter||o.x.m===PJ.filter).length;
  return `<button class="${p===PJ.file?'on':''} ${PJ.filter&&!n?'redup':''}" data-pjf="${esc(p)}"><span>${esc(g?p.slice(g.length+1):p)}</span>${n?`<b>${n}</b>`:''}</button>`;
 }).join('')}</div>`).join('');
}
function renderPjKode(){
 const tanda={};
 pjKetFile(PJ.file).forEach(({x,i})=>{
  const cocok=!PJ.filter||x.m===PJ.filter;
  for(let j=0;j<x.n;j++){if(tanda[x.l+j])continue;tanda[x.l+j]={cls:`an m-${x.m} ${cocok?'':'redup'} ${PJ.aktif===i?'on':''} ${j?'lanjut':''}`,a:i}}
 });
 $('#pjPath').textContent=PJ.file;
 $('#pjCode').innerHTML=pjKodeHTML(PJ.file,tanda);
}
function renderPjKet(){
 const daftar=pjKetFile(PJ.file).filter(o=>!PJ.filter||o.x.m===PJ.filter);
 if(PJ.aktif===null||PJ_KET[PJ.aktif].f!==PJ.file){
  const mods=[...new Set(pjKetFile(PJ.file).map(o=>o.x.m))];
  $('#pjKet').innerHTML=`<p class="pj-tag">${mods.map(pjTag).join('')}</p><h4>${esc(PJ.file.split('/').pop())}</h4><p>${esc(PJ_RINGKAS[PJ.file]||'')}</p><p class="muted">${daftar.length?`${daftar.length} baris berwarna di file ini. Klik salah satunya, atau mulai dari yang pertama.`:'Tidak ada penjelasan untuk saringan ini di file ini.'}</p>${daftar.length?`<div class="row"><button class="btn" data-pjgo="${daftar[0].i}">Penjelasan pertama</button></div>`:''}`;
  return;
 }
 const x=PJ_KET[PJ.aktif],mod=PJ_MOD[x.m],pos=daftar.findIndex(o=>o.i===PJ.aktif);
 const prev=daftar[pos-1],next=daftar[pos+1];
 $('#pjKet').innerHTML=`<p class="pj-tag">${pjTag(x.m)}${esc(mod[0])}, <a href="${mod[1]}">buka ${esc(mod[2])}</a></p><h4>${esc(x.t)}</h4><p>${pjFmt(x.d)}</p><div class="row"><span class="muted">Baris ${x.l+1}${x.n>1?'–'+(x.l+x.n):''}${pos>=0?`, penjelasan ${pos+1} dari ${daftar.length}`:''}</span>${prev?`<button class="btn" data-pjgo="${prev.i}">Sebelumnya</button>`:''}${next?`<button class="btn go" data-pjgo="${next.i}">Berikutnya</button>`:''}</div>`;
}
// di layar sempit daftar file/langkah bergulir ke samping: tampilkan yang aktif
function pjTampakkan(box){const on=box.querySelector('.on');if(on&&box.scrollWidth>box.clientWidth)box.scrollLeft=on.offsetLeft-24}
function pjBuka(file,aktif=null){PJ.file=file;PJ.aktif=aktif;renderPjTree();pjTampakkan($('#pjTree'));renderPjKode();renderPjKet();if(aktif!==null)pjGulirKe($('#pjCode'),PJ_KET[aktif].l)}

$('#pjFilter').addEventListener('click',e=>{const b=e.target.closest('[data-pjm]');if(!b)return;PJ.filter=b.dataset.pjm;
 // pindah ke file pertama yang punya materi ini jika file sekarang tidak punya
 if(PJ.filter&&!pjKetFile(PJ.file).some(o=>o.x.m===PJ.filter)){const o=PJ_KET.find(x=>x.m===PJ.filter&&x.l>=0);if(o)PJ.file=o.f}
 if(PJ.aktif!==null&&PJ.filter&&PJ_KET[PJ.aktif].m!==PJ.filter)PJ.aktif=null;
 renderPjFilter();pjBuka(PJ.file,PJ.aktif)});
$('#pjTree').addEventListener('click',e=>{const b=e.target.closest('[data-pjf]');if(b)pjBuka(b.dataset.pjf)});
function pjPilihBaris(el){const i=+el.dataset.a;PJ.aktif=i;renderPjKode();renderPjKet()}
$('#pjCode').addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(el)pjPilihBaris(el)});
$('#pjCode').addEventListener('keydown',e=>{const el=e.target.closest('[data-a]');if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pjPilihBaris(el);$(`#pjCode [data-l="${el.dataset.l}"]`).focus()}});
$('#pjKet').addEventListener('click',e=>{const b=e.target.closest('[data-pjgo]');if(b)pjBuka(PJ.file,+b.dataset.pjgo)});
$('#pjSalin').addEventListener('click',async()=>{
 const teks=PJ_FILES_MAP[PJ.file].join('\n');
 try{await navigator.clipboard.writeText(teks)}catch(err){const t=document.createElement('textarea');t.value=teks;document.body.append(t);t.select();document.execCommand('copy');t.remove()}
 const b=$('#pjSalin');b.textContent='Tersalin';setTimeout(()=>{b.textContent='Salin file'},1500);
});
renderPjFilter();pjBuka(PJ.file);

/* ---------- skenario ---------- */
const SK={i:0,step:0};
function renderSk(){
 const sk=PJ_SKENARIO[SK.i],st=sk.s[SK.step];
 $('#skPilih').innerHTML=PJ_SKENARIO.map((s,i)=>`<button class="chip ${i===SK.i?'on':''}" data-ski="${i}" aria-pressed="${i===SK.i}">${esc(s.t)}</button>`).join('');
 $('#skSteps').innerHTML=sk.s.map((s,i)=>`<li class="${i===SK.step?'on':i<SK.step?'lewat':''}"><button data-sks="${i}"><span class="sk-sisi ${s.f.startsWith('backend')?'be':'fe'}">${s.f.startsWith('backend')?'backend':'frontend'}</span>${esc(s.f.split('/').pop())}</button></li>`).join('');
 const tanda={};for(let j=0;j<st.n;j++)tanda[st.l+j]={cls:'an sk-on'};
 $('#skPath').textContent=st.f;
 $('#skNo').textContent=`Langkah ${SK.step+1} dari ${sk.s.length}`;
 $('#skCode').innerHTML=pjKodeHTML(st.f,tanda);
 pjGulirKe($('#skCode'),st.l);
 $('#skTx').innerHTML=`<p>${pjFmt(st.d)}</p>`;
 pjTampakkan($('#skSteps'));
 $('#skPrev').disabled=SK.step===0;
 $('#skNext').textContent=SK.step===sk.s.length-1?(SK.i<PJ_SKENARIO.length-1?'Skenario berikutnya':'Selesai, ulangi dari awal'):'Berikutnya';
}
$('#skPilih').addEventListener('click',e=>{const b=e.target.closest('[data-ski]');if(b){SK.i=+b.dataset.ski;SK.step=0;renderSk()}});
$('#skSteps').addEventListener('click',e=>{const b=e.target.closest('[data-sks]');if(b){SK.step=+b.dataset.sks;renderSk()}});
$('#skPrev').addEventListener('click',()=>{if(SK.step>0){SK.step--;renderSk()}});
$('#skNext').addEventListener('click',()=>{
 const n=PJ_SKENARIO[SK.i].s.length;
 if(SK.step<n-1)SK.step++;else{SK.i=(SK.i+1)%PJ_SKENARIO.length;SK.step=0}
 renderSk();
});
renderSk();

/* ---------- tantangan ---------- */
$('#pjTantangan').innerHTML=PJ_TANTANGAN.map(([t,m,d,f])=>`<details class="pj-tg"><summary><span>${m.split(' ').map(pjTag).join('')}</span>${esc(t)}</summary><p>${pjFmt(d)}</p><p class="muted">File: <span class="mono">${esc(f)}</span></p></details>`).join('');

/* ---------- unduh zip (metode "store", tanpa kompresi) ---------- */
const CRC_T=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(b){let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC_T[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
function buatZip(files){
 const enc=new TextEncoder(),lokal=[],pusat=[];let off=0;
 for(const f of files){
  const nama=enc.encode(f.p),isi=enc.encode(f.k),crc=crc32(isi);
  const h=new DataView(new ArrayBuffer(30));
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);
  h.setUint16(10,0,true);h.setUint16(12,0x21,true);h.setUint32(14,crc,true);h.setUint32(18,isi.length,true);h.setUint32(22,isi.length,true);
  h.setUint16(26,nama.length,true);h.setUint16(28,0,true);
  lokal.push(new Uint8Array(h.buffer),nama,isi);
  const c=new DataView(new ArrayBuffer(46));
  c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(10,0,true);
  c.setUint16(12,0,true);c.setUint16(14,0x21,true);c.setUint32(16,crc,true);c.setUint32(20,isi.length,true);c.setUint32(24,isi.length,true);
  c.setUint16(28,nama.length,true);c.setUint32(42,off,true);
  pusat.push(new Uint8Array(c.buffer),nama);
  off+=30+nama.length+isi.length;
 }
 const ukPusat=pusat.reduce((n,b)=>n+b.length,0),akhir=new DataView(new ArrayBuffer(22));
 akhir.setUint32(0,0x06054b50,true);akhir.setUint16(8,files.length,true);akhir.setUint16(10,files.length,true);
 akhir.setUint32(12,ukPusat,true);akhir.setUint32(16,off,true);
 return new Blob([...lokal,...pusat,new Uint8Array(akhir.buffer)],{type:'application/zip'});
}
// Saat halaman dibuka sebagai artifact di Claude, unduhan lewat capability "downloads";
// saat dibuka langsung dari file/server biasa, lewat link unduh biasa.
let pjUnduh=null;
const pjDiArtifact=!!(window.claude&&typeof window.claude.use==='function');
if(pjDiArtifact)window.claude.use('downloads').then(d=>{pjUnduh=d}).catch(()=>{});
$('#pjZip').addEventListener('click',async()=>{
 const blob=buatZip(PROYEK_FILES.map(f=>({p:'catatan-tugas/'+f.p,k:f.k}))),info=$('#pjZipInfo');
 const ukuran=`${PROYEK_FILES.length} file, ${Math.round(blob.size/1024)} KB`;
 if(pjUnduh){
  try{await pjUnduh.save({filename:'catatan-tugas.zip',data:blob});info.textContent=ukuran}
  catch(err){info.textContent=err&&err.code==='declined'?'Unduhan dibatalkan.':err&&err.code==='rate_limited'?'Tunggu sebentar, lalu coba lagi.':'Unduhan tidak tersedia di tampilan ini. Salin file satu per satu dengan tombol Salin file.'}
  return;
 }
 if(pjDiArtifact){info.textContent='Unduhan tidak tersedia di tampilan ini. Salin file satu per satu dengan tombol Salin file.';return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='catatan-tugas.zip';document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),4000);
 info.textContent=ukuran;
});
$('#pjZipInfo').textContent=`${PROYEK_FILES.length} file, ${PROYEK_FILES.reduce((n,f)=>n+f.k.split('\n').length,0)} baris kode`;
