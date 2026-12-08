/* kuis.js — semua soal kuis.
   Format tiap soal: [pertanyaan, [pilihan...], indeks jawaban benar (mulai 0), penjelasan]
   Kuis mini (tanpa nomor dan huruf) didaftarkan di MINI beserta id kotaknya:
   Q.jsx = "valid atau salah" Modul 3, Q.rt = route mana yang cocok (Modul 5),
   Q.tw = apa yang terjadi (Modul 6). */

/* ---------- quizzes ---------- */
const Q={
 express:[
  ['Method apa yang dipakai untuk menambah data baru?',['GET','POST','PUT','DELETE'],1,'POST untuk membuat data. PUT mengganti data yang sudah ada.'],
  ['Server mengalami error saat memproses request. Status code-nya masuk kategori…',['2xx','3xx','4xx','5xx'],3,'5xx berarti server gagal, misalnya 500 Internal Server Error.'],
  ['Client meminta GET /alamat-lain, tapi tidak ada route yang menanganinya. Hasilnya…',['200 OK','400 Bad Request','404 Not Found','500 Internal Server Error'],2,'Tidak ada route yang cocok, jadi 404.'],
  ['Middleware meneruskan request ke handler berikutnya dengan memanggil…',['res.json()','next()','app.listen()','router.get()'],1,'next() melanjutkan rantai; res.json() justru mengakhirinya dengan response.'],
  ['Bagian response yang berisi { "message": "Halo, World!" } adalah…',['Status code','Header','Body','URL'],2,'Body membawa data yang dipakai frontend.'],
  ["Kode app.use('/hello', helloRouter) sebaiknya diletakkan di…",['index.ts','app.ts','controllers/','middleware/'],1,'app.ts menyusun middleware dan memasang router.']
 ],
 prisma:[
  ['Produk ditambah lewat POST ke array, lalu Express di-restart. Apa yang terjadi?',['Produk tetap ada','Produk hilang karena array kembali ke nilai awal','Produk pindah ke PostgreSQL','Express menolak restart'],1,'Array hidup di memori proses; restart mengulang dari nilai awal.'],
  ['Perintah Prisma yang setara dengan SELECT … WHERE id = 1 adalah…',['findMany()','findUnique({ where: { id: 1 } })','create()','Hanya bisa dengan $queryRaw'],1,'findUnique mencari satu record berdasarkan field unik.'],
  ['Arti String? pada model Prisma…',['Wajib diisi','Harus unik','Boleh bernilai null','Bertipe angka'],2,'Tanda ? menandai field opsional (nullable).'],
  ['Setelah menambah phone String? di schema dan menyimpan file, kolom phone…',['Langsung ada di database','Belum ada; perlu npx prisma migrate dev','Ada setelah restart Express','Ada setelah membuka Prisma Studio'],1,'Perubahan struktur diterapkan lewat migration.'],
  ['Untuk laporan jumlah lamaran per posisi (COUNT + GROUP BY), pilihan yang wajar adalah…',['findUnique()','Raw SQL dengan $queryRaw','connect','Prisma Studio'],1,'Raw SQL dipakai saat perlu kendali atas SQL; ORM untuk operasi rutin.'],
  ['Membuat post dengan author: { connect: { id: 1 } }, tapi user id 1 tidak ada. Hasilnya…',['User otomatis dibuat','Post dibuat tanpa author','Operasi gagal','authorId diisi null'],2,'connect hanya menghubungkan ke record yang sudah ada.'],
  ['Kolom phone dihapus lewat migration rollback. Bagaimana nilai phone yang sudah tersimpan?',['Tetap aman','Ikut terhapus; rollback struktur tidak memulihkan data','Dipindah ke kolom lain','Disimpan di file migration'],1,'Itu sebabnya data tetap perlu backup.']
 ],
 react:[
  ['React adalah…',['Bahasa pemrograman baru','Pustaka JavaScript untuk membuat antarmuka dari komponen','Database untuk frontend','Pengganti CSS'],1,'React memakai JavaScript; CSS dan DOM browser tetap dipakai.'],
  ['Atribut untuk kelas CSS di JSX adalah…',['class','className','cssClass','style'],1,'class adalah kata kunci di JavaScript, jadi JSX memakai className.'],
  ['Berkas yang memasang aplikasi React ke <div id="root"> adalah…',['index.html','src/main.jsx','src/App.jsx','package.json'],1,'main.jsx membuat root dan memanggil render(<App />).'],
  ['Apa arti {harga * jumlah} di JSX?',['Teks literal "harga * jumlah"','Menjalankan ekspresi JavaScript dan menampilkan hasilnya','Komentar','Error sintaks'],1,'Kurung kurawal menyisipkan nilai atau ekspresi JavaScript.'],
  ['Desain komponen BeritaCard diubah. Apa yang terjadi pada 20 kartu berita di halaman?',['Hanya kartu pertama berubah','Semua kartu ikut berubah','Harus diubah satu per satu','Tidak berubah sampai server di-restart'],1,'Perubahan terpusat: semua pemakai komponen ikut berubah.'],
  ['Siapa yang mengubah JSX menjadi JavaScript yang bisa dijalankan browser?',['Browser langsung','Alat seperti Vite','PostgreSQL','Express'],1,'Browser tidak memahami JSX; alat build mengubahnya.']
 ],
 jsx:[
  ['return <h1>Judul</h1><p>Isi</p>;',['Valid','Salah'],1,'Dua elemen bersebelahan perlu satu pembungkus: <>…</> atau <div>.'],
  ['<img src="logo.png">',['Valid','Salah'],1,'Tag harus ditutup: <img src="logo.png" />.'],
  ['<div class="kartu">…</div>',['Valid','Salah'],1,'Gunakan className="kartu".'],
  ['<p>Total: {harga * jumlah}</p>',['Valid','Salah'],0,'Ekspresi di dalam {} dihitung lalu ditampilkan.'],
  ['<><h1>{judul}</h1><p>Isi</p></>',['Valid','Salah'],0,'Fragment membungkus beberapa elemen tanpa menambah div.'],
  ['<h1>judul</h1>   (maksudnya menampilkan variabel judul)',['Valid','Salah'],1,'Tanpa {} yang tampil adalah teks "judul". Tulis <h1>{judul}</h1>.']
 ],
 api:[
  ['React di localhost:5173 memanggil Express di localhost:3000. Konsol browser menampilkan "blocked by CORS policy". Perbaikannya di…',['Kode fetch di React','Express: izinkan origin frontend, misalnya app.use(cors())','PostgreSQL','File index.html'],1,'Yang memutuskan boleh atau tidak adalah header dari server. Browser hanya menegakkan aturannya.'],
  ['Server membalas 404. Apa yang terjadi pada await fetch(url)?',['Melempar error dan masuk catch','Berhasil; res.ok bernilai false','Mengembalikan null','Mengulang request otomatis'],1,'fetch hanya gagal untuk masalah jaringan. Status 4xx dan 5xx harus diperiksa lewat res.ok atau res.status.'],
  ['useEffect(() => { muat(); }, []) menjalankan muat…',['Setiap render','Sekali setelah render pertama','Sebelum render pertama','Hanya saat tombol diklik'],1,'Dependency array kosong berarti tidak ada nilai yang ditunggu berubah, jadi efek berjalan sekali setelah mount.'],
  ['Efek memanggil fetch lalu setProducts, tapi ditulis tanpa dependency array. Akibatnya…',['Data dimuat sekali','Loop: setiap render memicu fetch, setiap fetch memicu render','React menolak menjalankan efek','Data tidak pernah tampil'],1,'Tanpa array, efek berjalan setelah setiap render, termasuk render akibat setProducts.'],
  ['Form disubmit dan seluruh halaman reload sehingga state hilang. Yang lupa ditulis adalah…',['e.stopPropagation()','e.preventDefault()','useEffect','res.json()'],1,'Perilaku bawaan form adalah mengirim lalu memuat halaman. preventDefault membatalkannya.'],
  ['Cara menambah produk baru ke state products yang benar adalah…',['products.push(baru)','setProducts([...products, baru])','products = [...products, baru]','setProducts(products.push(baru))'],1,'State harus diganti dengan array baru. push mengubah array lama dan mengembalikan angka panjang array.'],
  ['fetch POST dikirim dengan body: JSON.stringify(data) tetapi tanpa header Content-Type. Di Express, req.body…',['Terisi normal','Kosong ({} atau undefined) karena express.json() tidak membacanya','Berisi string JSON','Menyebabkan 500 otomatis'],1,'express.json() hanya mem-parse request dengan Content-Type application/json.']
 ],
 router:[
  ['Apa beda utama <Link to="/produk"> dengan <a href="/produk"> di aplikasi React?',['Tidak ada','Link mengganti komponen tanpa memuat ulang halaman, jadi state tetap ada','a lebih cepat','Link hanya untuk alamat luar'],1,'a href membuat browser meminta halaman baru dan menjalankan ulang aplikasi dari awal.'],
  ['Route path="/produk/:id", URL /produk/7. Nilai useParams().id adalah…',['7 (number)','"7" (string)','"/produk/7"','undefined'],1,'Parameter URL selalu string. Ubah dengan Number(id) sebelum dibandingkan dengan id angka.'],
  ['Route yang dipakai untuk halaman 404 di frontend adalah…',['path="/404"','path="*"','path=""','path="/error"'],1,'Bintang menangkap semua alamat yang tidak cocok dengan route lain.'],
  ['Child route di dalam layout dashboard tidak muncul, padahal URL-nya benar. Yang kemungkinan lupa ditulis di layout adalah…',['<Routes>','<Outlet />','<BrowserRouter>','useParams()'],1,'Outlet adalah tempat child route dirender di dalam elemen parent.'],
  ['Setelah form login berhasil, aplikasi perlu pindah ke /dashboard dari dalam fungsi. Alat yang tepat…',['<Link>','useNavigate()','window.location.reload()','useParams()'],1,'navigate("/dashboard") berpindah halaman dari kode. Link adalah elemen yang harus diklik pengguna.'],
  ['URL /produk?cari=buku. Cara membaca nilai "buku" adalah…',['useParams().cari','const [params] = useSearchParams(); params.get("cari")','props.cari','useNavigate("cari")'],1,'Query string dibaca dengan useSearchParams, bukan useParams.'],
  ['Menu memakai NavLink. Apa yang dilakukan NavLink saat URL cocok dengan to-nya?',['Menonaktifkan link','Menambahkan kelas active','Memuat ulang halaman','Menghapus dirinya'],1,'Kelas active memudahkan memberi gaya pada menu yang sedang dibuka.']
 ],
 tailwind:[
  ['Kelas p-4 di Tailwind menghasilkan…',['padding: 4px','padding: 1rem (16px)','padding: 4rem','margin: 1rem'],1,'Skala spasi berkelipatan 0,25rem, jadi 4 × 0,25rem = 1rem.'],
  ['Elemen dengan className="flex-col md:flex-row" dilihat di layar 500px. Arah flex-nya…',['row','column','Tidak berlaku keduanya','Tergantung browser'],1,'Mobile-first: md: baru berlaku mulai 768px. Di 500px yang berlaku flex-col.'],
  ['Di Tailwind v4 dengan Vite, baris yang ditulis di file CSS utama adalah…',['@tailwind base;','@import "tailwindcss";','<link tailwind>','import tailwind from "tailwind"'],1,'Tiga direktif @tailwind adalah cara versi 3.'],
  ['Kode className={`text-${warna}-600`} dengan warna = "red" tidak memberi warna. Penyebabnya…',['Tailwind tidak punya warna merah','Tailwind hanya membuat kelas yang tertulis utuh di file sumber','Template string dilarang di JSX','Harus memakai class, bukan className'],1,'Tailwind memindai teks file. text-red-600 tidak pernah tertulis utuh, jadi CSS-nya tidak dibuat.'],
  ['Kelas untuk mengubah warna latar saat kursor berada di atas tombol…',['bg-sky-700:hover','hover:bg-sky-700','on-hover-bg-sky-700','bg-hover-sky-700'],1,'Awalan keadaan ditulis di depan kelas: hover:, focus:, disabled:.'],
  ['Kumpulan kelas yang menaruh isi di tengah secara horizontal dan vertikal adalah…',['flex items-center justify-center','text-center','block mx-auto','grid gap-4'],0,'items-center untuk sumbu silang, justify-center untuk sumbu utama.'],
  ['Kelas yang sama panjang dipakai berulang di banyak tombol. Pendekatan yang dianjurkan…',['Salin di setiap tempat','Buat komponen React Tombol yang memuat className itu','Pindah kembali ke inline style','Hapus Tailwind'],1,'Komponen membuat perubahan terpusat, sama seperti pelajaran di Modul 3.']
 ],
 proyek:[
  ['Di proyek Catatan Tugas, pengguna mengirim judul kosong. Siapa yang menolaknya sebelum database disentuh?',['Middleware validasiTugas di backend, sekaligus pemeriksaan di FormTugas','PostgreSQL','Prisma Client','React Router'],0,'Frontend mencegah request yang jelas salah, backend tetap memvalidasi karena request bisa dikirim tanpa frontend, misalnya lewat Postman.'],
  ['Mengapa fungsi controller dibungkus tangkap(...) di routes/tugas.ts?',['Supaya error dari fungsi async diteruskan ke error handler lewat next(err)','Supaya route lebih cepat','Karena Prisma mewajibkannya','Supaya CORS aktif'],0,'Express 4 tidak menangkap Promise yang ditolak. Tanpa pembungkus, request menggantung saat query gagal.'],
  ['Pengguna memilih filter Selesai. Apa yang berubah lebih dulu?',['URL menjadi /?status=selesai, lalu efek dengan [status] memuat ulang data','State daftar dikosongkan oleh Express','Halaman dimuat ulang oleh browser','Prisma membuat tabel baru'],0,'Filter disimpan di URL lewat setParams. Perubahan status memicu useEffect yang bergantung padanya.'],
  ['Kategori "Kuliah" belum ada di database dan pengguna menambah tugas dengan kategori itu. Hasilnya…',['Kategori dibuat lalu dihubungkan, karena controller memakai connectOrCreate','Request ditolak 404','Tugas tersimpan tanpa kategori','Error P2025'],0,'connectOrCreate menghubungkan ke kategori yang ada, atau membuatnya jika belum ada. Ini mungkin karena nama kategori @unique.'],
  ['Mengapa api.js memeriksa res.ok dan melempar Error?',['Karena fetch tidak menganggap 404 atau 500 sebagai error, sehingga komponen cukup memakai try/catch','Karena Express tidak mengirim status code','Supaya request dikirim ulang','Karena JSON.parse selalu gagal'],0,'Satu pemeriksaan di api.js membuat semua komponen menangani kegagalan dengan cara yang sama.'],
  ['Kelas warna kategori disimpan di array WARNA_KATEGORI, bukan dirakit dengan `bg-${warna}-100`. Alasannya…',['Tailwind hanya membuat kelas yang namanya tertulis utuh di file sumber','Array lebih cepat dari template string','React melarang template string di className','Agar bisa disimpan di database'],0,'Tailwind memindai teks file saat build. Nama kelas hasil rakitan saat runtime tidak pernah dibuat CSS-nya.']
 ],
 rt:[
  ['/produk/abc',['/produk/:id, lalu komponen menampilkan "tidak ditemukan"','path="*"','/produk'],0,':id menerima teks apa pun. Route cocok, komponen yang memeriksa datanya.'],
  ['/dashboard',['DashboardLayout saja, Outlet kosong','DashboardLayout dengan Ringkasan (route index)','path="*"'],1,'Route index dirender di Outlet saat URL tepat sama dengan path parent.'],
  ['/produk?cari=pen',['/produk/:id dengan id "?cari=pen"','/produk; cari dibaca lewat useSearchParams','path="*"'],1,'Query string tidak ikut dicocokkan dengan path.'],
  ['/dashboard/pengaturan',['DashboardLayout dengan Profil','path="*"','/dashboard (index)'],1,'Tidak ada child "pengaturan", jadi route bintang yang cocok.']
 ],
 tw:[
  ['<div className="hidden md:block">…</div> di layar ponsel 390px',['Tampil','Tersembunyi'],1,'hidden berlaku di semua ukuran; md:block baru menimpanya mulai 768px.'],
  ['<p className="text-sm md:text-lg"> di layar laptop 1280px',['text-sm','text-lg'],1,'1280 ≥ 768, jadi md:text-lg ikut berlaku dan menimpa text-sm.'],
  ['<div className="p-4 p-8"> menghasilkan padding…',['Selalu 2rem','Tidak bisa dipastikan dari urutan di className'],1,'Urutan di className tidak menentukan pemenang; urutan di file CSS yang menentukan. Jangan pakai dua kelas yang saling bertentangan.'],
  ['className={aktif ? "bg-green-500" : "bg-slate-300"}',['Bekerja','Tidak bekerja'],0,'Kedua nama kelas tertulis utuh di file, jadi Tailwind membuat keduanya.']
 ]
};
const MINI={jsx:'jsxq',rt:'rtq',tw:'twq'};
/* urutan pilihan diacak tetap (seed dari id + nomor soal) supaya jawaban tidak selalu di posisi yang sama.
   data-j tetap indeks asli, jadi progres yang tersimpan tidak berubah. Pilihan dua (Valid/Salah) tidak diacak. */
function urutanPilihan(id,i,n){
 const idx=[...Array(n).keys()];if(n<3)return idx;
 let h=2166136261;for(const c of id+'#'+i)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;
 for(let k=n-1;k>0;k--){h=Math.imul(h^(h>>>15),2246822507)>>>0;const r=h%(k+1);[idx[k],idx[r]]=[idx[r],idx[k]]}
 return idx;
}
function renderQuiz(id){
 const mini=!!MINI[id],box=$('#'+(mini?MINI[id]:'quiz-'+id)),ans=saved.quiz[id]||{};
 box.innerHTML=Q[id].map((q,i)=>{const a=ans[i];const done=a!==undefined;return `<div class="q ${mini?'mini':''}"><p class="qt">${mini?'':(i+1)+'. '}${esc(q[0])}</p><div class="opts">${urutanPilihan(id,i,q[1].length).map((j,pos)=>[q[1][j],j,pos]).map(([o,j,pos])=>`<button data-q="${id}" data-i="${i}" data-j="${j}" ${done?'disabled':''} class="${done&&j===q[2]?'right':done&&j===a?'wrong':''}">${mini?'':`<i>${'ABCD'[pos]}</i>`}${esc(o)}</button>`).join('')}</div>${done?`<p class="fb ${a===q[2]?'ok':'no'}">${a===q[2]?'Benar. ':'Belum tepat. '}${esc(q[3])}</p>`:''}</div>`}).join('');
 if(!mini){const n=Object.keys(ans).length,ok=Q[id].filter((q,i)=>ans[i]===q[2]).length;$('#score-'+id).textContent=n?`Skor ${ok} dari ${Q[id].length}`:'';$('#nav-'+id).textContent=n?`${ok}/${Q[id].length}`:''}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-q]');
 if(b){const id=b.dataset.q;saved.quiz[id]=saved.quiz[id]||{};saved.quiz[id][b.dataset.i]=+b.dataset.j;save();renderQuiz(id);return}
 const r=e.target.closest('[data-reset]');
 if(r){delete saved.quiz[r.dataset.reset];save();renderQuiz(r.dataset.reset)}
});
['express','prisma','react','api','router','tailwind','proyek',...Object.keys(MINI)].forEach(renderQuiz);
