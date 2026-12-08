/* soal-express.js — bank soal ujian akhir, bagian Express (66 soal).
   Format: { t: pertanyaan, c: kode (opsional), o: [4 pilihan], a: indeks benar (mulai 0), x: penjelasan }
   Teks di antara `backtick` tampil sebagai kode. Urutan pilihan diacak saat ujian,
   jadi pilihan tidak boleh merujuk pilihan lain ("A dan B"). Asumsi: Express 4. */
const SOAL_EXPRESS=[
 {t:'Client mengirim `POST /products` dengan header `Content-Type: application/json` dan body `{"name":"Kopi","price":15000}`. Apa yang diterima client?',
  c:`const app = express();

app.post('/products', (req, res) => {
  const { name, price } = req.body;
  res.status(201).json({ name, price });
});

app.use(express.json());`,
  o:['201 dengan `{"name":"Kopi","price":15000}`','201 dengan body `{}`','500, karena `req.body` masih `undefined` saat di-destructure','400, karena Express menolak body yang belum di-parse'],a:2,
  x:'Middleware berjalan sesuai urutan pendaftaran. Saat route POST berjalan, `express.json()` belum pernah dipanggil, jadi `req.body` bernilai `undefined` dan destructuring melempar TypeError. Express menangkapnya dan membalas 500. Pasang `app.use(express.json())` sebelum route.'},

 {t:'Request `GET /products/search?q=kopi`. Response-nya adalah…',
  c:`router.get('/products/:id', (req, res) => {
  res.json({ handler: 'detail', id: req.params.id });
});

router.get('/products/search', (req, res) => {
  res.json({ handler: 'search', q: req.query.q });
});`,
  o:['`{"handler":"search","q":"kopi"}`','`{"handler":"detail","id":"search"}`','`{"handler":"detail","id":"search?q=kopi"}`','404, karena dua route bertabrakan'],a:1,
  x:'Route dicocokkan dari atas ke bawah. `/products/:id` sudah cocok dengan `/products/search` (id = "search"), dan query string tidak termasuk path. Letakkan route statis seperti `/search` sebelum route berparameter.'},

 {t:'Request `GET /users/1`. Apa yang terjadi?',
  c:`const users = [{ id: 1, nama: 'Sari' }];

app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) res.status(404).json({ message: 'Tidak ada' });
  res.json(user);
});`,
  o:['Client menerima 200 dengan data Sari','Client menerima 404, lalu server mencatat error "Cannot set headers after they are sent"','Client menerima 404 dan tidak ada error lain','Client menerima 200 dengan body kosong'],a:1,
  x:'`req.params.id` selalu string ("1"), sedangkan `u.id` angka, jadi `===` gagal dan `user` bernilai undefined. Response 404 terkirim, tetapi tanpa `return` kode lanjut ke `res.json(user)` dan mencoba mengirim response kedua. Perbaiki dengan `Number(req.params.id)` dan `return res.status(404)…`.'},

 {t:'Satu request masuk. Apa urutan yang tercetak di terminal?',
  c:`app.use((req, res, next) => {
  console.log('A');
  next();
  console.log('D');
});

app.use((req, res, next) => {
  console.log('B');
  res.send('ok');
  console.log('C');
});`,
  o:['A B','A B C','A D B C','A B C D'],a:3,
  x:'`next()` hanyalah pemanggilan fungsi: middleware berikutnya berjalan, lalu kendali kembali ke baris setelah `next()`. `res.send()` mengirim response tetapi tidak menghentikan fungsi, jadi C tetap tercetak. Pakai `return` jika ingin berhenti.'},

 {t:'Request `GET /profil` dikirim dengan header `Authorization: Bearer abc`. Hasilnya…',
  c:`app.use((req, res, next) => {
  if (!req.headers.authorization) {
    return res.status(401).json({ message: 'Login dulu' });
  }
  console.log('lolos');
});

app.get('/profil', (req, res) => res.json({ nama: 'Sari' }));`,
  o:['200 dengan `{"nama":"Sari"}`','401 dengan pesan "Login dulu"','"lolos" tercetak, lalu request menggantung sampai timeout','500, karena middleware tidak memanggil `next()`'],a:2,
  x:'Middleware yang tidak mengirim response dan tidak memanggil `next()` membuat request berhenti di tengah jalan. Express tidak memberi error; client menunggu sampai timeout. Tambahkan `next()` setelah `console.log`.'},

 {t:'Bandingkan `GET /products?page=2` dengan `GET /products`. Body response keduanya berturut-turut…',
  c:`app.get('/products', (req, res) => {
  const page = req.query.page || 1;
  res.json({ next: page + 1 });
});`,
  o:['`{"next":3}` lalu `{"next":2}`','`{"next":"21"}` lalu `{"next":2}`','`{"next":"21"}` lalu `{"next":"11"}`','`{"next":3}` lalu `{"next":"11"}`'],a:1,
  x:'Nilai di `req.query` selalu string. "2" + 1 menjadi "21" (penggabungan teks). Saat `page` tidak dikirim, yang dipakai angka 1, sehingga hasilnya 2. Ubah dulu menjadi angka: `Number(req.query.page) || 1`.'},

 {t:'Di Express 4, database sedang mati sehingga `findMany()` melempar error. Apa yang terjadi?',
  c:`// Express 4
app.get('/products', async (req, res) => {
  const data = await prisma.product.findMany(); // melempar error
  res.json(data);
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});`,
  o:['Error handler dipanggil dan client menerima 500','Error handler tidak dipanggil; terjadi unhandled promise rejection dan client tidak mendapat response (di Node 15+ proses server bahkan ikut berhenti)','Express otomatis membalas 503 Service Unavailable','Server gagal start karena Express 4 tidak menerima handler async'],a:1,
  x:'Express 4 hanya menangkap error yang dilempar secara sinkron. Promise yang gagal di handler async tidak diteruskan ke error handler, jadi bungkus dengan try/catch lalu panggil `next(err)`. Express 5 sudah meneruskan promise yang gagal ke `next(err)` secara otomatis.'},

 {t:'Client memanggil `DELETE /products/3` lalu membaca body response. Apa isinya?',
  c:`app.delete('/products/:id', (req, res) => {
  // ...produk dihapus...
  res.status(204).json({ message: 'Terhapus' });
});`,
  o:['`{"message":"Terhapus"}`','Body kosong, karena status 204 berarti tidak ada konten','Error di server, karena 204 tidak boleh memakai `.json()`','`{"message":"Terhapus"}` dan status otomatis diubah menjadi 200'],a:1,
  x:'Status 204 No Content memang tidak membawa body. Express membuang body yang dikirim bersama 204, jadi pesan itu tidak pernah sampai. Pakai 200 jika ingin mengirim pesan.'},

 {t:'Di Express 4, request `GET /cari` dikirim tanpa `q`. Apa yang diterima client?',
  c:`app.get('/cari', (req, res) => {
  if (!req.query.q) return res.send(404);
  res.json(cari(req.query.q));
});`,
  o:['Status 200 dengan body `404`','Status 404 dengan body "Not Found"','Status 500, karena `res.send` tidak menerima angka','Request menggantung'],a:1,
  x:'Di Express 4, `res.send(angka)` dianggap sebagai status code (cara lama yang memunculkan peringatan deprecated): status menjadi 404 dan body diisi teks status "Not Found". Tulis yang jelas: `res.status(404).json({...})`.'},

 {t:'User belum login. Apa yang terjadi di client?',
  c:`// server
app.get('/api/profil', (req, res) => {
  if (!req.user) return res.redirect('/login'); // /login mengirim halaman HTML
  res.json(req.user);
});

// client
const res = await fetch('/api/profil');
const data = await res.json();`,
  o:['`res.status` bernilai 302 dan `data` bernilai null','fetch mengikuti redirect otomatis, lalu `res.json()` gagal (SyntaxError) karena isinya HTML halaman login','fetch melempar error karena ada redirect','`data` berisi `{ redirect: "/login" }`'],a:1,
  x:'fetch mengikuti redirect secara otomatis, jadi yang diterima adalah halaman HTML `/login` dengan status 200. Mem-parse HTML sebagai JSON gagal. Untuk API, balas 401 dengan JSON dan biarkan frontend yang memutuskan pindah halaman.'},

 {t:'Dengan pengaturan bawaan Express, request mana yang ikut ditangani route ini?',
  c:`app.get('/products', (req, res) => res.json({ ok: true }));`,
  o:['Hanya `GET /products`','`GET /products` dan `GET /products/`','`GET /products`, `GET /products/`, dan `GET /products/1`','Semua path yang diawali /products'],a:1,
  x:'Secara bawaan routing Express tidak "strict", jadi garis miring di akhir diabaikan: `/products/` ikut cocok. Tetapi `/products/1` punya segmen tambahan, sehingga tidak cocok dengan route ini.'},

 {t:'Request `GET /PRODUCTS` (huruf besar). Hasilnya…',
  c:`app.get('/products', (req, res) => res.json(products));`,
  o:['404, karena path peka huruf besar-kecil','Ditangani route ini, karena pencocokan path bawaan tidak peka huruf besar-kecil','301 redirect ke huruf kecil','400 Bad Request'],a:1,
  x:'Secara bawaan Express mencocokkan path tanpa memedulikan huruf besar-kecil (opsi `case sensitive routing` mati). Nilai parameter tetap dikirim apa adanya.'},

 {t:'Request `GET /api/users?aktif=1`. Apa yang tercetak?',
  c:`const router = express.Router();

router.get('/users', (req, res) => {
  console.log(req.url, req.baseUrl, req.originalUrl);
  res.end();
});

app.use('/api', router);`,
  o:['`/api/users?aktif=1 /api /api/users?aktif=1`','`/users?aktif=1 /api /api/users?aktif=1`','`/users /api /api/users`','`/api/users /api/users /api/users?aktif=1`'],a:1,
  x:'Di dalam router yang dipasang dengan `app.use("/api", ...)`, Express memotong awalan: `req.url` menjadi relatif terhadap router (query tetap ikut), `req.baseUrl` berisi awalan, dan `req.originalUrl` tetap URL lengkap.'},

 {t:'Ada tiga request: `GET /admin`, `GET /admin/users`, dan `GET /administrator`. Mana yang mencetak "cek admin"?',
  c:`app.use('/admin', (req, res, next) => {
  console.log('cek admin');
  next();
});`,
  o:['Hanya `/admin`','`/admin` dan `/admin/users`','Ketiganya','Hanya `/admin/users`'],a:1,
  x:'`app.use` mencocokkan awalan per segmen path: `/admin` dan semua yang diawali `/admin/`. `/administrator` bukan segmen `/admin`, jadi tidak cocok. Berbeda dengan `app.get("/admin")` yang hanya cocok persis.'},

 {t:'Request `GET /x`. Apa yang diterima client?',
  c:`app.get('/x', (req, res) => {
  throw new Error('rusak');
});

app.use((err, req, res) => {
  res.status(500).json({ error: err.message });
});`,
  o:['500 dengan `{"error":"rusak"}`','500 berupa halaman HTML dari error handler bawaan Express','200 dengan body kosong','Request menggantung'],a:1,
  x:'Express mengenali error handler dari jumlah parameternya: harus tepat empat, `(err, req, res, next)`. Fungsi dengan tiga parameter dianggap middleware biasa dan dilewati saat ada error, sehingga handler bawaan Express yang membalas 500 dalam bentuk HTML.'},

 {t:'Request `GET /x`. Apa yang diterima client?',
  c:`app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

app.get('/x', (req, res) => {
  throw new Error('rusak');
});`,
  o:['500 dengan `{"error":"rusak"}`','500 berupa halaman HTML dari handler bawaan Express','404 Not Found','Server berhenti'],a:1,
  x:'Error hanya diteruskan ke error handler yang didaftarkan SETELAH tempat error terjadi. Handler di atas route tidak pernah dijangkau, jadi handler bawaan Express yang menjawab. Error handler selalu diletakkan paling akhir.'},

 {t:'Request `GET /`. Apa yang tercetak?',
  c:`app.use((req, res, next) => { console.log('1'); next(new Error('stop')); });
app.use((req, res, next) => { console.log('2'); next(); });
app.get('/', (req, res) => { console.log('3'); res.send('ok'); });
app.use((err, req, res, next) => { console.log('4'); res.status(500).send(err.message); });`,
  o:['1 2 3','1 4','1 2 3 4','1 2 4'],a:1,
  x:'Memanggil `next(err)` dengan argumen membuat Express melompati semua middleware dan route biasa, langsung ke error handler berikutnya (yang punya empat parameter).'},

 {t:'Apa yang terjadi saat `GET /nanti` dipanggil?',
  c:`app.get('/nanti', (req, res) => {
  setTimeout(() => {
    throw new Error('gagal');
  }, 100);
});`,
  o:['Error handler Express membalas 500','Error tidak tertangkap Express; proses Node berhenti (crash) dan semua user terputus','Error diabaikan dan client menerima 200','Express mencoba ulang setelah 100 ms'],a:1,
  x:'Express hanya menangkap error yang dilempar saat handler sedang berjalan. Callback `setTimeout` berjalan belakangan, di luar jangkauan Express, sehingga menjadi uncaught exception yang menghentikan proses. Di callback seperti ini, tangkap sendiri lalu panggil `next(err)`.'},

 {t:'Form HTML biasa dikirim dengan nama "Sari". Di Express 4, apa yang tercetak?',
  c:`app.use(express.json());

app.post('/daftar', (req, res) => {
  console.log(req.body);
  res.send('ok');
});

// form: <form method="POST" action="/daftar"><input name="nama">...</form>`,
  o:['`{ nama: "Sari" }`','`{}`','`undefined`','`"nama=Sari"`'],a:1,
  x:'Form HTML mengirim `application/x-www-form-urlencoded`. `express.json()` hanya mem-parse body JSON; untuk tipe lain ia melewatinya, tetapi di Express 4 tetap menyiapkan `req.body` sebagai objek kosong. Tambahkan `app.use(express.urlencoded({ extended: true }))`.'},

 {t:'Server memakai `app.use(express.json())` dan mencetak `req.body` di route. Apa yang tercetak?',
  c:`// React
fetch('/api/products', {
  method: 'POST',
  body: JSON.stringify({ name: 'Kopi', price: 15000 }),
});`,
  o:['`{ name: "Kopi", price: 15000 }`','`{}`','String JSON mentah','Error 415 Unsupported Media Type'],a:1,
  x:'Tanpa header, fetch mengirim body string sebagai `text/plain;charset=UTF-8`. `express.json()` hanya mem-parse `application/json`, jadi body dilewati dan `req.body` tetap objek kosong. Tambahkan `headers: { "Content-Type": "application/json" }`.'},

 {t:'Client mengirim body di bawah dengan header `Content-Type: application/json`. Apa yang diterima client?',
  c:`// body yang dikirim (ada koma di akhir):
{"name": "Kopi",}

// server
app.use(express.json());
app.post('/products', handler);`,
  o:['Handler berjalan dengan `req.body` = `{}`','400 Bad Request dari `express.json()`; handler tidak dijalankan','500 dari handler','201, karena koma di akhir diabaikan'],a:1,
  x:'JSON dengan koma di akhir tidak valid. `express.json()` gagal mem-parse dan meneruskan error berstatus 400 ke error handler, sehingga route tidak pernah berjalan.'},

 {t:'Request `GET /users/5/posts`. Hasilnya…',
  c:`app.get('/users/:id', (req, res) => res.json({ id: req.params.id }));`,
  o:['`{"id":"5"}`','`{"id":"5/posts"}`','404, karena parameter hanya mewakili satu segmen path','`{"id":"posts"}`'],a:2,
  x:'Parameter `:id` hanya cocok dengan satu segmen (sampai garis miring berikutnya). `/users/5/posts` punya segmen tambahan, jadi tidak ada route yang cocok dan Express membalas 404 "Cannot GET".'},

 {t:'Di Express 4, request `GET /products`. Hasilnya…',
  c:`app.get('/products/:id?', (req, res) => {
  res.json({ id: req.params.id ?? 'semua' });
});`,
  o:['404, karena `:id` wajib','`{"id":"semua"}`','`{"id":""}`','`{"id":null}`'],a:1,
  x:'Tanda `?` membuat parameter opsional di Express 4. Tanpa segmen id, `req.params.id` bernilai undefined, lalu `??` memakai "semua". Express 5 memakai sintaks berbeda: `/products{/:id}`.'},

 {t:'Request `GET /products?tag=Kopi&tag=Teh`. Apa yang terjadi?',
  c:`app.get('/products', (req, res) => {
  const tag = req.query.tag.toLowerCase();
  res.json({ tag });
});`,
  o:['`{"tag":"kopi"}`','`{"tag":"teh"}`','500, karena `req.query.tag` berupa array dan tidak punya `toLowerCase`','`{"tag":"kopi,teh"}`'],a:2,
  x:'Jika nama query muncul lebih dari sekali, Express menjadikannya array `["Kopi", "Teh"]`. Array tidak punya `toLowerCase`, sehingga terjadi TypeError dan 500. Jangan anggap nilai query selalu string tunggal; validasi dulu.'},

 {t:'Request `GET /products?aktif=false`. Produk apa yang dikirim?',
  c:`app.get('/products', (req, res) => {
  let hasil = products;
  if (req.query.aktif) hasil = hasil.filter(p => p.aktif);
  res.json(hasil);
});`,
  o:['Semua produk','Hanya produk yang aktif','Hanya produk yang tidak aktif','Array kosong'],a:1,
  x:'`req.query.aktif` berisi string "false", dan string yang tidak kosong selalu truthy. Filter tetap dijalankan, sehingga hanya produk aktif yang dikirim. Bandingkan sebagai teks: `req.query.aktif === "true"`.'},

 {t:'User sudah login dengan token yang valid, tetapi role-nya "user", dan ia memanggil `DELETE /admin/users/5` yang hanya boleh untuk admin. Status yang paling tepat adalah…',
  o:['400 Bad Request','401 Unauthorized','403 Forbidden','404 Not Found'],a:2,
  x:'401 dipakai saat identitas belum diketahui (belum login atau token tidak valid). Di sini server tahu siapa user-nya, tetapi ia tidak punya izin, jadi 403 Forbidden.'},

 {t:'Karena jaringan lambat, client mengirim request yang sama tiga kali. Request mana yang hasil akhirnya tetap sama seperti dikirim sekali (idempoten)?',
  o:['`POST /orders` dengan body pesanan','`PUT /orders/5` dengan body `{"status":"paid"}`','`PATCH /products/1` yang menambah stok sebanyak 1','`POST /products/1/like`'],a:1,
  x:'PUT mengganti data dengan nilai yang sama, jadi diulang berapa kali pun hasilnya sama. POST membuat data baru tiap kali, dan operasi "tambah 1" berubah hasilnya setiap kali diulang.'},

 {t:'Request apa yang pertama kali sampai ke server Express?',
  c:`// React di http://localhost:5173
fetch('http://localhost:3000/api/products/1', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ price: 20000 }),
});`,
  o:['`PUT /api/products/1`','`OPTIONS /api/products/1` (preflight)','`GET /api/products/1`','`HEAD /api/products/1`'],a:1,
  x:'Request lintas origin dengan method PUT atau header `Content-Type: application/json` bukan "simple request", jadi browser lebih dulu mengirim preflight OPTIONS untuk meminta izin. PUT baru dikirim jika jawaban preflight mengizinkan. Middleware `cors()` menangani OPTIONS ini.'},

 {t:'React di origin lain memanggil `GET /api/products`. Apa yang terjadi?',
  c:`app.get('/api/products', (req, res) => res.json(products));
app.use(cors());`,
  o:['Berhasil, karena `cors()` sudah dipasang','Diblokir browser, karena route sudah membalas sebelum `cors()` sempat menambah header','Express menolak dengan 403','Berhasil hanya di Chrome'],a:1,
  x:'Route mengirim response dan rantai berhenti di situ, jadi `cors()` di bawahnya tidak pernah berjalan dan header `Access-Control-Allow-Origin` tidak ada. Pasang `cors()` sebelum semua route.'},

 {t:'File `public/index.html` ada. Browser membuka `http://localhost:3000/`. Apa yang tampil?',
  c:`app.use(express.static('public'));
app.get('/', (req, res) => res.send('Halo dari route'));`,
  o:['"Halo dari route"','Isi `public/index.html`','Keduanya digabung','404'],a:1,
  x:'`express.static` didaftarkan lebih dulu dan menemukan `index.html` untuk path `/`, jadi ia langsung mengirim file itu. Route `/` di bawahnya tidak pernah dicapai.'},

 {t:'Struktur folder: `proyek/src/app.js` dan `proyek/src/public/logo.png`. Server dijalankan dari folder `proyek` dengan `node src/app.js`. Request `GET /logo.png` menghasilkan…',
  c:`// src/app.js
app.use(express.static('public'));`,
  o:['Gambar terkirim','404, karena "public" dicari relatif terhadap folder tempat perintah dijalankan, yaitu `proyek/public`','500','Gambar terkirim, karena Express mencari relatif terhadap lokasi app.js'],a:1,
  x:'Path relatif di `express.static` diselesaikan dari `process.cwd()`, bukan dari lokasi file. Pakai `path.join(__dirname, "public")` agar tidak bergantung pada folder tempat server dijalankan.'},

 {t:'Di dalam handler milik `apiRouter`, `req.user` bernilai…',
  c:`app.use('/api', apiRouter);
app.use(auth); // mengisi req.user dari token`,
  o:['Data user dari token','`undefined`, karena `auth` baru berjalan setelah router menjawab','Error saat server start','`null` yang diisi Express'],a:1,
  x:'Router di `/api` menjawab request lebih dulu, jadi middleware `auth` di bawahnya tidak pernah berjalan untuk request itu. Middleware yang dibutuhkan route harus didaftarkan sebelum route-nya.'},

 {t:'User biasa (bukan admin) memanggil `GET /products`. Hasilnya…',
  c:`const adminRouter = express.Router();
adminRouter.use(wajibAdmin);              // tolak jika bukan admin
adminRouter.get('/admin/stats', statsHandler);

app.use('/', adminRouter);
app.use('/', publicRouter);               // berisi GET /products`,
  o:['200, karena `/products` ada di publicRouter','Ditolak oleh `wajibAdmin`, karena request lebih dulu masuk ke adminRouter yang dipasang di "/"','404','500'],a:1,
  x:'`adminRouter.use(wajibAdmin)` berjalan untuk SEMUA request yang masuk ke adminRouter, bukan hanya `/admin/stats`. Karena dipasang di "/", setiap request melewatinya. Pasang di path khusus (`app.use("/admin", adminRouter)`) atau taruh middleware di route-nya saja.'},

 {t:'`cariUser` adalah fungsi async yang mengambil user dari database. Apa body response yang diterima client?',
  c:`app.get('/users/:id', async (req, res) => {
  const user = cariUser(Number(req.params.id));
  res.json(user);
});`,
  o:['Data user','`{}`','`null`','Error 500, karena Promise tidak bisa dikirim'],a:1,
  x:'Tanpa `await`, `user` adalah Promise. `JSON.stringify` pada Promise menghasilkan `{}` karena Promise tidak punya properti yang bisa diserialisasi, sehingga client menerima objek kosong. Tambahkan `await`.'},

 {t:'Kapan response `{"selesai":true}` dikirim?',
  c:`app.post('/import', async (req, res) => {
  req.body.items.forEach(async (item) => {
    await simpan(item); // fungsi async ke database
  });
  res.json({ selesai: true });
});`,
  o:['Setelah semua item tersimpan','Langsung, sebelum item selesai disimpan; jika ada yang gagal, error-nya tidak tertangkap','Setelah item pertama tersimpan','Tidak pernah, karena forEach menunggu terus'],a:1,
  x:'`forEach` tidak menunggu Promise yang dikembalikan callback async. Response dikirim seketika, dan kegagalan `simpan` menjadi unhandled rejection. Pakai `for...of` dengan `await`, atau `await Promise.all(items.map(simpan))`.'},

 {t:'`simpan` adalah fungsi async, dan kali ini ia gagal. Apa yang diterima client?',
  c:`app.post('/products', async (req, res) => {
  try {
    simpan(req.body);
    res.status(201).json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: 'Gagal menyimpan' });
  }
});`,
  o:['500 dengan pesan "Gagal menyimpan"','201 `{"ok":true}`, lalu terjadi unhandled promise rejection','400','Request menggantung'],a:1,
  x:'try/catch hanya menangkap Promise yang di-`await`. Tanpa `await`, kode langsung lanjut ke 201, dan kegagalan `simpan` terjadi belakangan di luar try. Tulis `await simpan(req.body)`.'},

 {t:'Body `{"name":"Sampel gratis","price":0}`. Hasilnya…',
  c:`app.post('/products', (req, res) => {
  const { name, price } = req.body;
  if (!name || !price) {
    return res.status(400).json({ error: 'name dan price wajib' });
  }
  // simpan...
});`,
  o:['Tersimpan dengan price 0','400, karena 0 dianggap falsy','500','Tersimpan dengan price null'],a:1,
  x:'`!0` bernilai true, sehingga harga 0 yang sah ikut ditolak. Untuk angka, periksa jenis dan rentangnya: `typeof price !== "number" || price < 0`.'},

 {t:'Request `GET /products/12abc`, dan produk id 12 ada. Hasilnya…',
  c:`app.get('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: 'id harus angka' });
  res.json(products.find(p => p.id === id));
});`,
  o:['400 "id harus angka"','Data produk 12','404','500'],a:1,
  x:'`parseInt` membaca angka di depan lalu berhenti, jadi "12abc" menjadi 12 dan lolos validasi. `Number("12abc")` menghasilkan NaN sehingga lebih ketat; untuk validasi id, `Number` atau pola `/^[0-9]+$/` lebih tepat.'},

 {t:'Request `GET /products`. Hasilnya…',
  c:`app.use((req, res) => res.status(404).json({ error: 'Tidak ditemukan' }));
app.get('/products', (req, res) => res.json(products));`,
  o:['Daftar produk','404 "Tidak ditemukan"','Keduanya terkirim','500'],a:1,
  x:'Middleware tanpa path berjalan untuk semua request dan langsung membalas, jadi route di bawahnya tidak pernah dicapai. Handler 404 harus diletakkan setelah semua route.'},

 {t:'Apa yang diterima client?',
  c:`app.get('/rusak', (req, res) => {
  res.status(500);
  console.log('status sudah diset');
});`,
  o:['500 dengan body kosong','Tidak ada; request menggantung karena `res.status()` hanya mengatur kode tanpa mengirim response','200','Express otomatis mengirim 500'],a:1,
  x:'`res.status()` hanya mengisi kode status lalu mengembalikan `res` agar bisa dirangkai. Response baru terkirim saat dipanggil `.json()`, `.send()`, `.end()`, atau `res.sendStatus(500)`.'},

 {t:'Client mengirim header `Authorization: Bearer abc`. Hasilnya…',
  c:`function auth(req, res, next) {
  const token = req.headers['Authorization'];
  if (!token) return res.status(401).json({ error: 'Butuh token' });
  next();
}`,
  o:['Lolos ke route berikutnya','Selalu 401, karena Node menyimpan nama header dalam huruf kecil','400','Lolos hanya jika dikirim dari Postman'],a:1,
  x:'Node menyimpan semua nama header di `req.headers` dalam huruf kecil, jadi kuncinya `authorization`. Pakai `req.headers.authorization` atau `req.get("Authorization")` yang tidak peka huruf besar-kecil.'},

 {t:'Request dikirim TANPA header Authorization. Hasilnya…',
  c:`function auth(req, res, next) {
  const token = req.headers.authorization.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Butuh token' });
  next();
}`,
  o:['401 "Butuh token"','500, karena `.split` dipanggil pada undefined sebelum pengecekan','Lolos ke route','400'],a:1,
  x:'Tanpa header, `req.headers.authorization` bernilai undefined, dan memanggil `.split` padanya melempar TypeError sebelum `if` sempat berjalan. Periksa dulu: `const h = req.headers.authorization; if (!h) return res.status(401)...`.'},

 {t:'Browser mengirim cookie `sesi=abc`. Tidak ada `app.use(cookieParser())`. Hasilnya…',
  c:`app.get('/me', (req, res) => {
  const sesi = req.cookies.sesi;
  res.json({ sesi });
});`,
  o:['`{"sesi":"abc"}`','`{}`','500, karena `req.cookies` undefined tanpa middleware cookie-parser','401'],a:2,
  x:'Express tidak mem-parse cookie sendiri; `req.cookies` baru ada setelah `app.use(cookieParser())`. Tanpanya, membaca `req.cookies.sesi` melempar TypeError. Cookie mentah tetap ada di `req.headers.cookie`.'},

 {t:'Apa yang terjadi?',
  c:`// server
app.use(cors({ origin: '*', credentials: true }));

// React di origin lain
fetch('http://localhost:3000/api/me', { credentials: 'include' });`,
  o:['Berhasil, cookie ikut terkirim','Diblokir browser: request berkredensial tidak boleh dijawab dengan `Access-Control-Allow-Origin: *`','Express menolak saat start','Berhasil, tetapi tanpa cookie'],a:1,
  x:'Untuk request yang membawa kredensial, browser menolak header origin berupa wildcard `*`. Server harus menyebut origin yang persis, misalnya `cors({ origin: "http://localhost:5173", credentials: true })`.'},

 {t:'User A membuka `/berat`. Satu detik kemudian user B membuka `/ringan`. Kapan B mendapat response?',
  c:`app.get('/berat', (req, res) => {
  const mulai = Date.now();
  while (Date.now() - mulai < 5000) {} // sibuk 5 detik
  res.send('selesai');
});

app.get('/ringan', (req, res) => res.send('cepat'));`,
  o:['Langsung, karena tiap request punya thread sendiri','Sekitar 4 detik kemudian, setelah `/berat` selesai','Tidak pernah','Langsung, karena route-nya berbeda'],a:1,
  x:'Node menjalankan JavaScript di satu thread. Loop sinkron memblokir event loop, sehingga request lain antre sampai loop selesai. Pekerjaan berat harus dibuat asinkron atau dipindah ke worker.'},

 {t:'Sari dan Budi memanggil `/profil` hampir bersamaan. Apa risikonya?',
  c:`let userSekarang = null;

app.use(async (req, res, next) => {
  userSekarang = await cariUserDariToken(req.headers.authorization);
  next();
});

app.get('/profil', async (req, res) => {
  await jeda(100); // misalnya query lain
  res.json(userSekarang);
});`,
  o:['Tidak ada; tiap request punya salinan variabel sendiri','Sari bisa menerima data Budi, karena variabel modul dipakai bersama oleh semua request','Request kedua ditolak','Server crash'],a:1,
  x:'Variabel di level modul hanya ada satu untuk seluruh server. Selama `jeda`, request Budi menimpa `userSekarang`, lalu response Sari membaca nilai milik Budi. Simpan data per request di `req` (misalnya `req.user`) atau `res.locals`.'},

 {t:'`products` berisi id 1, 2, dan 3. Request `DELETE /products/99`. Apa yang terjadi?',
  c:`app.delete('/products/:id', (req, res) => {
  const idx = products.findIndex(p => p.id === Number(req.params.id));
  products.splice(idx, 1);
  res.status(204).end();
});`,
  o:['Tidak ada yang terhapus, client menerima 204','Produk id 3 (elemen terakhir) terhapus','Produk id 1 terhapus','500'],a:1,
  x:'`findIndex` mengembalikan -1 jika tidak ketemu, dan `splice(-1, 1)` menghapus elemen terakhir. Periksa dulu: `if (idx === -1) return res.status(404)...`.'},

 {t:'Request `DELETE /products/2`, lalu `GET /products`. Bagaimana nasib produk id 2?',
  c:`app.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  products.filter(p => p.id !== id);
  res.json({ message: 'Terhapus' });
});`,
  o:['Terhapus','Masih ada, karena `filter` membuat array baru yang tidak disimpan','Semua produk ikut terhapus','Error, karena callback filter tidak memakai return'],a:1,
  x:'`filter` tidak mengubah array aslinya; ia mengembalikan array baru. Hasilnya dibuang, jadi produk 2 masih ada. Tulis `products = products.filter(...)` (dengan `let`) atau pakai `splice`.'},

 {t:'Produk id 1 ada. Client mengirim `PUT /products/1` dengan body `{"id": 2, "price": 5000}`. Akibatnya…',
  c:`app.put('/products/:id', (req, res) => {
  const p = products.find(x => x.id === Number(req.params.id));
  Object.assign(p, req.body);
  res.json(p);
});`,
  o:['Hanya harga yang berubah','id produk 1 ikut berubah menjadi 2, sehingga bisa bentrok dengan produk lain','400','Body diabaikan'],a:1,
  x:'`Object.assign` menyalin semua properti dari body, termasuk `id`. Client bisa mengubah field yang seharusnya tidak boleh diubah. Ambil hanya field yang diizinkan: `const { name, price } = req.body`.'},

 {t:'Produk id 2 dihapus, lalu satu produk baru ditambahkan. id produk baru adalah…',
  c:`let products = [{ id: 1 }, { id: 2 }, { id: 3 }];

app.post('/products', (req, res) => {
  const baru = { id: products.length + 1, ...req.body };
  products.push(baru);
  res.status(201).json(baru);
});`,
  o:['4','3, sehingga ada dua produk ber-id 3','2','undefined'],a:1,
  x:'Setelah satu dihapus, panjang array 2, jadi id baru 3 dan bentrok dengan produk yang sudah ada. Simpan penghitung id terpisah atau pakai id terbesar + 1. Database dengan autoincrement mengatasi ini.'},

 {t:'Seseorang memanggil `GET /products?sort=price`. Lalu user lain memanggil `GET /products` tanpa parameter. Urutan yang diterima user kedua…',
  c:`app.get('/products', (req, res) => {
  if (req.query.sort === 'price') {
    return res.json(products.sort((a, b) => a.price - b.price));
  }
  res.json(products);
});`,
  o:['Urutan asli','Sudah terurut berdasarkan harga, karena `sort` mengubah array aslinya','Terbalik','Acak'],a:1,
  x:'`sort` mengurutkan di tempat (mengubah array asli) lalu mengembalikan array yang sama. Urutan itu bertahan untuk request berikutnya. Salin dulu: `[...products].sort(...)` atau `products.toSorted(...)`.'},

 {t:'Ada 20 produk. Request `GET /products?page=2&limit=5`. Produk mana yang dikirim?',
  c:`app.get('/products', (req, res) => {
  const { page = 1, limit = 5 } = req.query;
  const awal = (page - 1) * limit;
  res.json(products.slice(awal, page * limit));
});`,
  o:['Produk ke-6 sampai ke-10','Array kosong, karena page dan limit berupa string','Produk ke-1 sampai ke-5','Error 500'],a:0,
  x:'Kali ini kodenya benar: operator `-` dan `*` mengubah string menjadi angka, sehingga hasilnya `slice(5, 10)`. Yang berbahaya adalah `+`, yang justru menggabungkan teks. Tetap lebih aman mengubahnya dengan `Number()` sejak awal.'},

 {t:'Apa yang terjadi di client?',
  c:`// server
res.json({ dibuat: new Date() });

// client
const data = await res.json();
console.log(data.dibuat.getFullYear());`,
  o:['Mencetak tahun','TypeError, karena `dibuat` sampai di client sebagai string','Mencetak NaN','Mencetak undefined'],a:1,
  x:'JSON tidak punya tipe tanggal. `Date` dikirim sebagai string ISO seperti "2026-12-08T07:00:00.000Z". Ubah kembali: `new Date(data.dibuat).getFullYear()`.'},

 {t:'Body yang diterima client adalah…',
  c:`res.json({ nama: 'Sari', telepon: undefined, alamat: null });`,
  o:['`{"nama":"Sari","telepon":undefined,"alamat":null}`','`{"nama":"Sari","alamat":null}`','`{"nama":"Sari","telepon":null,"alamat":null}`','`{"nama":"Sari"}`'],a:1,
  x:'JSON tidak mengenal undefined, jadi `JSON.stringify` menghapus properti yang bernilai undefined. null tetap dikirim.'},

 {t:'Client mengirim JSON berukuran 2 MB (misalnya gambar base64). Apa yang terjadi?',
  c:`app.use(express.json());`,
  o:['Diterima normal','413 Payload Too Large, karena batas bawaan `express.json()` 100 kb','400 Bad Request','Body dipotong menjadi 100 kb'],a:1,
  x:'Batas bawaan body JSON adalah 100kb. Body yang lebih besar ditolak dengan 413. Naikkan seperlunya, misalnya `express.json({ limit: "5mb" })`, atau unggah file dengan multipart.'},

 {t:'Kamu mengetik `http://localhost:3000/login` di address bar browser. Apa yang tampil?',
  c:`app.post('/login', loginHandler);`,
  o:['Halaman hasil login','"Cannot GET /login" dengan status 404','405 Method Not Allowed','Form login otomatis'],a:1,
  x:'Address bar selalu mengirim GET. Tidak ada route GET `/login`, jadi Express membalas 404 "Cannot GET /login". Express tidak otomatis membalas 405.'},

 {t:'Form ini dikirim. Request apa yang sampai ke server?',
  c:`<form method="PUT" action="/products/1">
  <input name="price" value="20000">
  <button>Simpan</button>
</form>`,
  o:['`PUT /products/1` dengan body price','`GET /products/1?price=20000`','`POST /products/1`','Tidak ada; browser menolak'],a:1,
  x:'Form HTML hanya mendukung GET dan POST. Nilai method lain dianggap tidak valid dan kembali ke bawaan GET, sehingga data ikut di query string. Untuk PUT dan DELETE, kirim lewat `fetch`.'},

 {t:'Request `GET /?debug=1`. Apa yang terjadi?',
  c:`app.use((req, res, next) => {
  if (req.query.debug) {
    console.log('debug aktif');
    next();
  }
  next();
});

app.get('/', (req, res) => res.json({ ok: true }));`,
  o:['200 normal','200, lalu server mencatat error "Cannot set headers after they are sent"','400','Request menggantung'],a:1,
  x:'`next()` dipanggil dua kali, sehingga route berjalan dua kali dan mencoba mengirim response kedua. Gunakan `return next()` atau `else`.'},

 {t:'Apa yang terjadi saat server dijalankan?',
  c:`// routes/products.js
const router = express.Router();
router.get('/', handler);
exports = router;

// app.js
app.use('/products', require('./routes/products'));`,
  o:['Berjalan normal','Error saat start: `app.use()` menerima objek kosong, bukan fungsi middleware','Route `/products` selalu 404','Router terpasang dua kali'],a:1,
  x:'`exports = router` hanya mengganti variabel lokal `exports`; yang diekspor tetap `module.exports`, yaitu objek kosong. Express menolak dengan error "requires a middleware function but got a Object". Tulis `module.exports = router`.'},

 {t:'File `.env` berisi DATABASE_URL yang benar. Nilai yang dibaca oleh `db.js` adalah…',
  c:`// app.js (CommonJS)
const db = require('./db'); // db.js membaca process.env.DATABASE_URL saat dimuat
require('dotenv').config();`,
  o:['URL yang benar','`undefined`, karena `.env` baru dimuat setelah `db.js` selesai dijalankan','String kosong','Error sintaks'],a:1,
  x:'`require` menjalankan file saat itu juga. `db.js` membaca `process.env` sebelum `dotenv.config()` mengisinya. Panggil `require("dotenv").config()` di baris paling awal.'},

 {t:'Apa yang terjadi?',
  c:`fetch('/api/products/cari', {
  method: 'GET',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ q: 'kopi' }),
});`,
  o:['Server menerima body di `req.body`','fetch langsung melempar TypeError: request GET tidak boleh punya body','Body diubah otomatis menjadi query string','Server membalas 400'],a:1,
  x:'fetch menolak body pada GET dan HEAD, dan melempar error sebelum request dikirim. Untuk pencarian, kirim lewat query: `/api/products/cari?q=kopi`.'},

 {t:'Sebelumnya ada 3 produk. Body response-nya…',
  c:`app.post('/products', (req, res) => {
  const baru = products.push({ id: Date.now(), ...req.body });
  res.status(201).json(baru);
});`,
  o:['Objek produk baru','`4`','Array semua produk','`undefined`'],a:1,
  x:'`push` mengembalikan panjang array yang baru, bukan elemen yang ditambahkan. Simpan objeknya dulu di variabel, push, lalu kirim variabel itu.'},

 {t:'Body `{"price": 9000, "stok": 5}`. Setelahnya, apa yang berubah di array `products`?',
  c:`app.patch('/products/:id', (req, res) => {
  const p = products.find(x => x.id === Number(req.params.id));
  const salinan = { ...p, price: req.body.price };
  p.stok = req.body.stok;
  res.json(salinan);
});`,
  o:['price dan stok','Hanya stok, karena `p` merujuk ke objek yang sama di array, sedangkan `salinan` objek baru','Hanya price','Tidak ada'],a:1,
  x:'`find` mengembalikan referensi ke objek di dalam array, jadi mengubah `p.stok` mengubah data aslinya. Spread `{ ...p }` membuat objek baru, sehingga harga baru hanya ada di `salinan` yang tidak disimpan.'},

 {t:'Body `{"qty": null}`. Response-nya…',
  c:`app.post('/keranjang', (req, res) => {
  const { qty = 1 } = req.body;
  res.json({ total: qty * 10000 });
});`,
  o:['`{"total":10000}`','`{"total":0}`','`{"total":null}`','500'],a:1,
  x:'Nilai default destructuring hanya dipakai jika nilainya undefined, bukan null. `qty` bernilai null, dan `null * 10000` = 0.'},

 {t:'Request ke route yang tidak ada (`GET /xyz`) dibalas 404. Apa yang dicetak logger ini?',
  c:`app.use((req, res, next) => {
  console.log(req.method, req.url, res.statusCode);
  next();
});`,
  o:['`GET /xyz 404`','`GET /xyz 200`','`GET /xyz undefined`','Tidak mencetak apa-apa'],a:1,
  x:'Logger berjalan sebelum response dibuat; saat itu `res.statusCode` masih bawaan 200. Untuk mencatat status akhir, dengarkan event selesai: `res.on("finish", () => console.log(res.statusCode))`.'},

 {t:'Request `GET /products`. Apa yang terjadi?',
  c:`app.get('/products', (req, res, next) => {
  res.json(products);
  next();
});

app.use((req, res) => res.status(404).json({ error: 'Tidak ditemukan' }));`,
  o:['Client menerima produk dan tidak ada masalah','Client menerima produk, lalu handler 404 mencoba mengirim lagi dan server mencatat error "Cannot set headers after they are sent"','Client menerima 404','Client menerima keduanya'],a:1,
  x:'Setelah mengirim response, `next()` meneruskan request ke handler berikutnya, yaitu handler 404, yang mencoba membalas lagi. Jangan panggil `next()` setelah response dikirim.'}
];
