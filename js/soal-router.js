/* soal-router.js — bank soal ujian akhir, bagian React Router (20 soal).
   Format sama dengan soal-express.js: {t: pertanyaan, c: kode (opsional), o: 4 pilihan, a: indeks benar, x: penjelasan}.
   Asumsi: React Router 7 mode deklaratif (BrowserRouter, Routes, Route), perilakunya sama dengan versi 6. */
const SOAL_ROUTER=[
 {t:'URL-nya `/produk/baru`. Komponen apa yang dirender?',
  c:`<Routes>
  <Route path="/produk/:id" element={<DetailProduk />} />
  <Route path="/produk/baru" element={<FormBaru />} />
</Routes>`,
  o:['`FormBaru`, karena segmen statis diberi peringkat lebih tinggi daripada `:id`','`DetailProduk` dengan id = "baru", karena route itu ditulis lebih dulu','Keduanya dirender berurutan','Error, karena dua route bentrok'],a:0,
  x:'`<Routes>` tidak memilih berdasarkan urutan tulis, tetapi memberi skor pada tiap route. Segmen statis seperti `baru` lebih spesifik daripada parameter dinamis `:id`, jadi `FormBaru` menang di mana pun posisinya.'},

 {t:'Data produk berisi id angka 1, 2, 3. Pengguna membuka `/produk/2`. Apa yang tampil?',
  c:`function DetailProduk() {
  const { id } = useParams();
  const produk = products.find(p => p.id === id);
  if (!produk) return <p>Produk tidak ditemukan</p>;
  return <h2>{produk.name}</h2>;
}`,
  o:['"Produk tidak ditemukan", karena `id` dari URL berupa string "2"','Nama produk kedua','Error, karena `useParams` hanya boleh dipakai di `App`','Halaman kosong tanpa teks'],a:0,
  x:'Parameter URL selalu string. `2 === "2"` bernilai false, jadi `find` tidak menemukan apa pun. Perbaiki dengan `p.id === Number(id)`.'},

 {t:'Komponen `DetailProduk` dibuka di `/produk/1`, lalu pengguna mengklik `<Link to="/produk/2">` di halaman yang sama. Apa yang tampil?',
  c:`function DetailProduk() {
  const { id } = useParams();
  const [produk, setProduk] = useState(null);

  useEffect(() => {
    fetch(\`/api/products/\${id}\`)
      .then(r => r.json())
      .then(setProduk);
  }, []);

  return <h2>{produk?.name}</h2>;
}`,
  o:['Masih produk 1, karena komponen yang sama tetap terpasang dan efek dengan `[]` tidak berjalan lagi','Produk 2, karena Link selalu memasang ulang komponen','Kosong selamanya','Error, karena `id` berubah'],a:0,
  x:'Kedua URL cocok dengan route yang sama, jadi React memakai ulang instance `DetailProduk`. Yang berubah hanya hasil `useParams`. Efek dengan `[]` hanya jalan sekali, sehingga data tidak dimuat ulang. Isi dependency array dengan `[id]`.'},

 {t:'State `keranjang` disimpan di `App` dan bernilai 3. Pengguna mengklik menu yang ditulis seperti di bawah. Berapa nilai `keranjang` setelah halaman `/produk` tampil?',
  c:`<nav>
  <a href="/produk">Produk</a>
</nav>`,
  o:['0, karena `<a href>` membuat browser memuat ulang seluruh aplikasi','3, karena state disimpan di App','3, karena React Router mencegat semua `<a>`','undefined'],a:0,
  x:'`<a href>` biasa meminta dokumen baru ke server. Seluruh JavaScript dijalankan ulang dari awal sehingga semua state kembali ke nilai awal. `<Link>` mencegah reload dan hanya mengganti komponen.'},

 {t:'Apa yang terjadi saat aplikasi ini dijalankan?',
  c:`<Route path="/dashboard" element={<DashboardLayout />}>
  <Route path="/profil" element={<Profil />} />
</Route>`,
  o:['Error: path child yang absolut harus diawali path parent-nya','`/profil` menampilkan Profil di dalam DashboardLayout','`/dashboard/profil` menampilkan Profil','Route child diabaikan tanpa pesan'],a:0,
  x:'Child route biasanya ditulis relatif (`path="profil"`). Jika diawali `/`, React Router mewajibkan path itu dimulai dengan path parent, misalnya `/dashboard/profil`. `/profil` di bawah `/dashboard` membuat router melempar error.'},

 {t:'URL `/dashboard/profil`. Apa yang tampil?',
  c:`<Route path="/dashboard" element={<DashboardLayout />}>
  <Route path="profil" element={<Profil />} />
</Route>

function DashboardLayout() {
  return (
    <div>
      <aside>Menu</aside>
    </div>
  );
}`,
  o:['Hanya "Menu"; Profil tidak muncul karena layout tidak punya `<Outlet />`','Menu dan Profil','Hanya Profil','Halaman 404'],a:0,
  x:'Route cocok, tetapi parent yang menentukan di mana child dirender. Tanpa `<Outlet />`, elemen child tidak punya tempat sehingga tidak tampil.'},

 {t:'Riwayat browser: `/` lalu `/login`. Login berhasil dan kode di bawah berjalan. Pengguna lalu menekan tombol Back. Halaman mana yang terbuka?',
  c:`navigate('/dashboard', { replace: true });`,
  o:['`/`','`/login`','`/dashboard`','Back tidak bisa dipakai'],a:0,
  x:'`replace: true` mengganti entri `/login` dengan `/dashboard`, sehingga riwayat menjadi `/` lalu `/dashboard`. Back membawa ke `/`, dan pengguna tidak kembali ke form login.'},

 {t:'Kode ini memberi peringatan di konsol dan pindah halamannya tidak bisa diandalkan. Perbaikan yang tepat adalah…',
  c:`function Admin({ user }) {
  const navigate = useNavigate();
  if (!user) navigate('/login');
  return <h1>Panel admin</h1>;
}`,
  o:['Kembalikan `<Navigate to="/login" replace />` saat `user` kosong','Panggil `navigate` dua kali','Ganti dengan `window.location.href` di badan komponen','Pindahkan `useNavigate` ke dalam `if`'],a:0,
  x:'`navigate` adalah efek samping dan tidak boleh dipanggil saat render. Untuk mengalihkan sebagai hasil render, kembalikan komponen `<Navigate />`. Untuk mengalihkan setelah aksi, panggil `navigate` di event handler atau `useEffect`. Hook juga tidak boleh dipanggil di dalam `if`.'},

 {t:'URL `/produk?hal=2`. Apa yang tampil?',
  c:`const [params] = useSearchParams();
const hal = params.get('hal');
return <p>Berikutnya: {hal + 1}</p>;`,
  o:['Berikutnya: 21','Berikutnya: 3','Berikutnya: NaN','Berikutnya: null1'],a:0,
  x:'`params.get` mengembalikan string, jadi `"2" + 1` adalah penyambungan teks. Ubah dulu: `Number(hal) + 1`.'},

 {t:'URL sekarang `/produk?cari=bu&urut=harga`. Kode di bawah dijalankan. URL-nya menjadi…',
  c:`const [params, setParams] = useSearchParams();
setParams({ cari: 'pen' });`,
  o:['`/produk?cari=pen`','`/produk?cari=pen&urut=harga`','`/produk?cari=bu&urut=harga&cari=pen`','`/pen`'],a:0,
  x:'`setParams` mengganti seluruh query string, bukan menggabungkan. Untuk mempertahankan `urut`, ubah salinannya: `setParams(p => { p.set("cari", "pen"); return p; })`.'},

 {t:'URL `/produk/3`. Menu mana yang mendapat kelas `active`?',
  c:`<NavLink to="/produk">Semua</NavLink>
<NavLink to="/produk" end>Daftar</NavLink>`,
  o:['Hanya "Semua"','Hanya "Daftar"','Keduanya','Tidak ada'],a:0,
  x:'Tanpa `end`, NavLink aktif jika URL sama dengan `to` atau berada di bawahnya. Dengan `end`, URL harus berakhir tepat di `/produk`.'},

 {t:'Route bintang ditulis paling atas. Pengguna membuka `/produk`. Apa yang tampil?',
  c:`<Routes>
  <Route path="*" element={<TidakDitemukan />} />
  <Route path="/" element={<Beranda />} />
  <Route path="/produk" element={<DaftarProduk />} />
</Routes>`,
  o:['DaftarProduk','TidakDitemukan, karena ditulis pertama','TidakDitemukan dan DaftarProduk','Beranda'],a:0,
  x:'Peringkat route tidak bergantung urutan. `*` memiliki skor paling rendah sehingga hanya dipakai jika tidak ada route lain yang cocok.'},

 {t:'Komponen ini dirender oleh route `/produk/:id` di URL `/produk/5`. Link mengarah ke…',
  c:`<Link to="ulasan">Lihat ulasan</Link>`,
  o:['`/produk/5/ulasan`','`/ulasan`','`/produk/ulasan`','`/produk/5ulasan`'],a:0,
  x:'`to` tanpa garis miring di depan bersifat relatif terhadap route yang sedang dirender. Dengan `/` di depan, alamatnya absolut dari akar.'},

 {t:'Komponen `Navbar` berisi `<Link>`, tetapi muncul error "useHref() may be used only in the context of a <Router> component". Penyebabnya…',
  c:`createRoot(document.getElementById('root')).render(
  <>
    <Navbar />
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </>
);`,
  o:['Navbar dirender di luar `<BrowserRouter>`','Navbar seharusnya memakai `<a>`','BrowserRouter harus ditulis di index.html','Link hanya boleh di dalam `<Routes>`'],a:0,
  x:'Link dan hook router membaca konteks dari router terdekat di atasnya. Semua komponen yang memakainya harus berada di dalam `<BrowserRouter>`.'},

 {t:'Aplikasi dibangun dengan `npm run build` lalu diunggah ke hosting file statis tanpa pengaturan tambahan. Pengguna membuka langsung `https://situs.com/produk/2`. Yang terjadi…',
  o:['Server membalas 404, karena tidak ada file `/produk/2` dan permintaan tidak diarahkan ke `index.html`','Halaman detail tampil normal','React Router mengalihkan ke `/`','Browser menampilkan error CORS'],a:0,
  x:'Server hanya melihat path yang diminta. Untuk SPA, semua path yang tidak dikenal harus dilayani dengan `index.html` (rewrite atau fallback) agar router di browser bisa membaca URL-nya. Di development, Vite sudah melakukannya.'},

 {t:'URL `/dashboard/profil`. Apa yang tampil?',
  c:`<Route path="/dashboard" element={<Layout />}>
  <Route index element={<Ringkasan />} />
  <Route path="profil" element={<Profil />} />
</Route>
// Layout menampilkan <h1>Dashboard</h1> dan <Outlet />`,
  o:['Dashboard dan Profil','Dashboard, Ringkasan, dan Profil','Dashboard dan Ringkasan','Hanya Profil'],a:0,
  x:'Route index hanya dipakai saat URL tepat sama dengan path parent (`/dashboard`). Di `/dashboard/profil`, Outlet diisi Profil saja, dan Layout tetap dirender sebagai parent.'},

 {t:'URL `/kelas/pw-a/tugas/7`. Nilai `useParams()`…',
  c:`<Route path="/kelas/:kelasId/tugas/:tugasId" element={<Tugas />} />`,
  o:['`{ kelasId: "pw-a", tugasId: "7" }`','`{ kelasId: "pw-a", tugasId: 7 }`','`{ id: "7" }`','`["pw-a", "7"]`'],a:0,
  x:'Setiap segmen berawalan titik dua menjadi properti objek dengan nama yang sama, dan semua nilainya string.'},

 {t:'Pengguna yang belum login membuka `/admin` dari halaman `/`. Setelah dialihkan, ia menekan Back. Halaman mana yang terbuka?',
  c:`function WajibLogin({ user, children }) {
  return user ? children : <Navigate to="/login" replace />;
}

<Route path="/admin" element={
  <WajibLogin user={user}><Admin /></WajibLogin>
} />`,
  o:['`/`, karena entri `/admin` diganti oleh `/login`','`/admin`, lalu langsung dialihkan lagi ke `/login`','`/login`','Browser keluar dari situs'],a:0,
  x:'Dengan `replace`, entri `/admin` diganti `/login`. Riwayat menjadi `/` lalu `/login`, sehingga Back kembali ke `/` dan pengguna tidak terjebak bolak-balik dialihkan.'},

 {t:'Apa arti kode berikut di dalam event handler?',
  c:`const navigate = useNavigate();
<button onClick={() => navigate(-1)}>Kembali</button>`,
  o:['Mundur satu entri riwayat, seperti tombol Back browser','Pindah ke `/-1`','Memuat ulang halaman','Menghapus entri terakhir tanpa berpindah'],a:0,
  x:'`navigate` menerima angka untuk bergerak di riwayat: `-1` mundur, `1` maju. Karena bergantung riwayat, hasilnya bisa keluar dari aplikasi jika pengguna datang langsung dari situs lain.'},

 {t:'Form tambah produk berhasil disimpan, lalu kode ini dijalankan. Apa yang terjadi pada daftar di `/produk`?',
  c:`async function simpan(e) {
  e.preventDefault();
  await fetch('/api/products', { method: 'POST', /* ... */ });
  navigate('/produk');
}

function DaftarProduk() {
  const [list, setList] = useState([]);
  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then(setList);
  }, []);
  /* ... */
}`,
  o:['Produk baru ikut tampil, karena `DaftarProduk` baru dipasang dan efeknya memuat data terbaru','Produk baru tidak tampil sampai halaman di-refresh','Daftar kosong karena state hilang','Error, karena `navigate` tidak boleh setelah `await`'],a:0,
  x:'Form ada di route lain, jadi `DaftarProduk` belum terpasang. Saat dibuka lewat `navigate`, komponen dipasang baru dan efek `[]` berjalan sekali, memuat data yang sudah berisi produk baru.'}
];
