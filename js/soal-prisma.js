/* soal-prisma.js — bank soal ujian akhir, bagian Prisma & PostgreSQL (67 soal).
   Format sama dengan soal-express.js. Soal tanpa schema sendiri memakai schema
   bersama yang ditampilkan di index.html (User, Profile, Post, Tag, Account). */
const SOAL_PRISMA=[
 {t:'Dengan schema bersama, kode ini…',
  c:`await prisma.user.findUnique({ where: { name: 'Sari' } });`,
  o:['Mengembalikan user pertama yang bernama Sari','Mengembalikan null jika tidak ada','Gagal validasi: `findUnique` hanya menerima field `@id` atau `@unique`','Mengembalikan array semua user bernama Sari'],a:2,
  x:'`name` tidak unik, jadi tidak boleh dipakai di `findUnique`. Gunakan `findFirst({ where: { name: "Sari" } })` untuk satu hasil, atau `findMany` untuk semuanya.'},

 {t:'Tidak ada user dengan id 999. Apa isi `hasil`?',
  c:`const hasil = await prisma.user.update({
  where: { id: 999 },
  data:  { name: 'Budi' },
});`,
  o:['`hasil` bernilai null','`hasil` bernilai `{ count: 0 }`','Tidak ada isi: Prisma melempar error P2025 (record tidak ditemukan)','User baru dengan id 999 dibuat'],a:2,
  x:'`update` mewajibkan record-nya ada; kalau tidak, Prisma melempar P2025. Controller sebaiknya menangkapnya dan membalas 404. Yang mengembalikan `{ count: 0 }` adalah `updateMany`, dan yang membuat data baru adalah `upsert`.'},

 {t:'Email itu sudah dipakai user lain. Kode error Prisma yang muncul dan status HTTP yang paling tepat untuk dibalas adalah…',
  c:`try {
  const user = await prisma.user.create({
    data: { email: 'sari@mail.com', name: 'Sari' }, // email sudah terdaftar
  });
  res.status(201).json(user);
} catch (e) {
  // ?
}`,
  o:['P2025, lalu 404 Not Found','P2002, lalu 409 Conflict','P2003, lalu 400 Bad Request','Tidak ada error; user kedua tetap tersimpan'],a:1,
  x:'P2002 berarti unique constraint dilanggar (`@unique` pada email). Data yang bentrok dengan data yang sudah ada paling pas dibalas 409 Conflict. Periksa dengan `e.code === "P2002"`.'},

 {t:'Ada 100 user. Berapa query yang dikirim ke database, dan bagaimana versi yang lebih baik?',
  c:`const users = await prisma.user.findMany();
for (const u of users) {
  u.posts = await prisma.post.findMany({ where: { authorId: u.id } });
}
res.json(users);`,
  o:['1 query; Prisma menggabungkannya otomatis','2 query; kodenya sudah optimal','101 query; ganti dengan `findMany({ include: { posts: true } })`','100 query; ganti dengan `findUnique` di dalam loop'],a:2,
  x:'1 query untuk user ditambah 100 query di dalam loop, total 101. Ini disebut masalah N+1. Dengan `include`, Prisma mengambil relasinya dengan jumlah query tetap, tidak bertambah seiring banyaknya user.'},

 {t:'Akun 2 ternyata tidak ada. Bagaimana kondisi database setelah kode ini dijalankan?',
  c:`// transfer 100 dari akun 1 ke akun 2
await prisma.account.update({ where: { id: 1 }, data: { saldo: { decrement: 100 } } });
await prisma.account.update({ where: { id: 2 }, data: { saldo: { increment: 100 } } });`,
  o:['Tidak berubah, karena Prisma membatalkan keduanya otomatis','Saldo akun 1 sudah berkurang 100, dan uangnya hilang','Akun 2 dibuat otomatis dengan saldo 100','Kedua update gagal karena dijalankan berurutan'],a:1,
  x:'Dua `await` terpisah adalah dua operasi yang berdiri sendiri. Yang pertama sudah tersimpan saat yang kedua gagal (P2025). Bungkus dengan `prisma.$transaction([...])` agar keduanya berhasil bersama atau batal bersama.'},

 {t:'User 1 punya 3 post. Dengan schema bersama, apa yang terjadi?',
  c:`await prisma.user.delete({ where: { id: 1 } });`,
  o:['User dan 3 post-nya ikut terhapus','User terhapus, `authorId` pada post menjadi null','Gagal, karena masih ada post yang merujuk ke user itu','User terhapus, post tetap ada dengan `authorId` = 1'],a:2,
  x:'Relasi wajib tanpa `onDelete` memakai aturan Restrict: database menolak menghapus baris yang masih dirujuk foreign key. Tambahkan `onDelete: Cascade` pada `@relation` jika post memang harus ikut terhapus, atau hapus post-nya lebih dulu.'},

 {t:'Tabel User sudah berisi 50 baris. Field `phone` ditambahkan seperti di bawah, lalu `npx prisma migrate dev` dijalankan. Apa yang terjadi?',
  c:`model User {
  // ...field lain tetap sama
  phone String   // baru ditambahkan
}`,
  o:['Kolom phone ditambahkan dan diisi string kosong','Kolom phone ditambahkan dan diisi null','Migration tidak bisa diterapkan: kolom wajib tanpa nilai default tidak bisa ditambahkan ke tabel yang sudah berisi data','Prisma menghapus 50 baris itu, lalu menambah kolom'],a:2,
  x:'Baris lama tidak punya nilai phone, padahal kolomnya NOT NULL. Prisma memperingatkan bahwa langkah ini tidak bisa dijalankan. Solusinya: jadikan opsional (`String?`) atau beri nilai bawaan, misalnya `@default("")`.'},

 {t:'Belum ada satu pun post yang published. Apa yang diterima client?',
  c:`const posts = await prisma.post.findMany({ where: { published: true } });
if (!posts) return res.status(404).json({ error: 'Belum ada post' });
res.json(posts);`,
  o:['404 "Belum ada post"','200 dengan `[]`','200 dengan `null`','500'],a:1,
  x:'`findMany` selalu mengembalikan array; jika tidak ada hasil, array kosong. Array kosong bernilai truthy, jadi `!posts` false. Periksa `posts.length === 0` jika memang perlu.'},

 {t:'Request `?email=tidakada@mail.com`, dan tidak ada user dengan email itu. Apa yang terjadi?',
  c:`const user = await prisma.user.findFirst({ where: { email: req.query.email } });
res.json({ nama: user.name });`,
  o:['`{"nama":null}`','500, karena `findFirst` mengembalikan null dan membaca `.name` dari null melempar TypeError','404 otomatis dari Prisma','Prisma melempar P2025'],a:1,
  x:'`findFirst` dan `findUnique` mengembalikan null jika tidak ketemu, bukan melempar error. Membaca properti dari null menjadi TypeError. Periksa `if (!user) return res.status(404)...`, atau pakai `findFirstOrThrow`.'},

 {t:'Kamu ingin Prisma melempar error P2025 secara otomatis jika user dengan id tertentu tidak ada, supaya bisa ditangkap di satu tempat. Method yang tepat adalah…',
  o:['`findUnique`','`findUniqueOrThrow`','`findMany` dengan `take: 1`','`findFirst` dengan `orderBy`'],a:1,
  x:'`findUniqueOrThrow` (dan `findFirstOrThrow`) melempar error berkode P2025 saat data tidak ada. `findUnique` biasa hanya mengembalikan null.'},

 {t:'Apa hasilnya?',
  c:`await prisma.user.findMany({
  select: { name: true },
  include: { posts: true },
});`,
  o:['User dengan name dan posts','Error validasi: `select` dan `include` tidak boleh dipakai bersamaan di level yang sama','Hanya name; include diabaikan','Semua field user plus posts'],a:1,
  x:'Prisma menolak `select` dan `include` di level yang sama. Untuk mengambil name beserta posts, masukkan relasi ke dalam select: `select: { name: true, posts: true }`.'},

 {t:'User 1 bernama Sari. Apa yang tercetak?',
  c:`const u = await prisma.user.findUnique({
  where: { id: 1 },
  select: { name: true },
});
console.log(u);`,
  o:['`{ id: 1, name: "Sari" }`','`{ name: "Sari" }`','`"Sari"`','Seluruh field user'],a:1,
  x:'`select` hanya mengambil field yang disebut. id tidak otomatis ikut; tambahkan `id: true` jika perlu.'},

 {t:'Ada 10 user; hanya 3 yang punya post published. Berapa user yang dikembalikan?',
  c:`const users = await prisma.user.findMany({
  include: { posts: { where: { published: true } } },
});`,
  o:['3','10; user tanpa post published tetap ada dengan `posts: []`','0','Error, karena include tidak menerima where'],a:1,
  x:'`where` di dalam `include` hanya menyaring post yang ikut dimuat, bukan menyaring user. Untuk mengambil user yang punya post published, pakai filter relasi: `where: { posts: { some: { published: true } } }`.'},

 {t:'User mana saja yang ikut terambil?',
  c:`const users = await prisma.user.findMany({
  where: { posts: { every: { published: true } } },
});`,
  o:['Hanya user yang semua post-nya published','User yang semua post-nya published, ditambah user yang belum punya post sama sekali','Hanya user yang punya minimal satu post published','Semua user'],a:1,
  x:'`every` bernilai benar jika tidak ada post yang melanggar syarat, dan user tanpa post tidak punya post yang melanggar. Tambahkan syarat `some: {}` jika user harus punya minimal satu post.'},

 {t:'Di PostgreSQL ada user bernama "Sari Dewi". Apakah ia ikut terambil?',
  c:`await prisma.user.findMany({ where: { name: { contains: 'sari' } } });`,
  o:['Ya, karena contains tidak peka huruf besar-kecil','Tidak, karena di PostgreSQL `contains` peka huruf besar-kecil; tambahkan `mode: "insensitive"`','Ya, tetapi hanya jika di awal kata','Error, karena contains hanya untuk angka'],a:1,
  x:'Di PostgreSQL, `contains` diterjemahkan menjadi LIKE yang peka huruf besar-kecil. Tulis `{ contains: "sari", mode: "insensitive" }` agar memakai ILIKE.'},

 {t:'Ada post dengan id 1 sampai 20. Request `?page=1`. Post mana yang dikembalikan?',
  c:`const page = Number(req.query.page) || 1;
const limit = 5;
const posts = await prisma.post.findMany({
  orderBy: { id: 'asc' },
  skip: page * limit,
  take: limit,
});`,
  o:['id 1 sampai 5','id 6 sampai 10','id 1 sampai 6','id 16 sampai 20'],a:1,
  x:'`skip: 5` melewati lima data pertama, sehingga halaman 1 langsung menampilkan data ke-6 sampai ke-10, dan data 1 sampai 5 tidak pernah muncul. Rumus yang benar: `skip: (page - 1) * limit`.'},

 {t:'User 7 belum punya post. Apa yang tercetak?',
  c:`const r = await prisma.post.aggregate({
  where: { authorId: 7 },
  _sum: { views: true },
});
console.log(r._sum.views);`,
  o:['0','null','undefined','Error P2025'],a:1,
  x:'Fungsi agregat SQL seperti SUM menghasilkan NULL jika tidak ada baris, dan Prisma meneruskannya sebagai null. Pakai `r._sum.views ?? 0` saat menampilkan.'},

 {t:'views awalnya 10. Dua pengunjung membuka post 1 bersamaan, dan kedua request sempat membaca views sebelum ada yang menyimpan. Nilai akhir views…',
  c:`const post = await prisma.post.findUnique({ where: { id: 1 } });
await prisma.post.update({
  where: { id: 1 },
  data: { views: post.views + 1 },
});`,
  o:['12','11, karena satu penambahan tertimpa','10','Error konflik dari Prisma'],a:1,
  x:'Keduanya membaca 10, lalu keduanya menyimpan 11 (lost update). Biarkan database yang menambah secara atomik: `data: { views: { increment: 1 } }`.'},

 {t:'User 1 punya 3 post. Apa yang tercetak?',
  c:`const hasil = await prisma.post.updateMany({
  where: { authorId: 1 },
  data: { published: true },
});
console.log(hasil.title);`,
  o:['Judul post pertama','undefined, karena `updateMany` hanya mengembalikan `{ count: 3 }`','Array judul','Error'],a:1,
  x:'`updateMany`, `deleteMany`, dan `createMany` mengembalikan jumlah baris yang terpengaruh, bukan datanya. Jika butuh datanya, ambil ulang dengan `findMany`.'},

 {t:'Request `DELETE /posts` dikirim TANPA parameter author. Apa yang terjadi?',
  c:`app.delete('/posts', async (req, res) => {
  const authorId = req.query.author ? Number(req.query.author) : undefined;
  const r = await prisma.post.deleteMany({ where: { authorId } });
  res.json(r);
});`,
  o:['Tidak ada yang terhapus','SEMUA post terhapus, karena filter bernilai undefined diabaikan Prisma','Error validasi','Hanya post tanpa author yang terhapus'],a:1,
  x:'Bagi Prisma, nilai undefined berarti "jangan pakai filter ini". `where: { authorId: undefined }` sama dengan `where: {}`, sehingga semua baris cocok. Tolak request tanpa author sebelum memanggil `deleteMany`.'},

 {t:'Request `GET /posts/3`. Apa yang terjadi?',
  c:`const post = await prisma.post.findUnique({ where: { id: req.params.id } });`,
  o:['Post 3 dikembalikan','PrismaClientValidationError, karena id bertipe Int tetapi diberi string "3"','null','Prisma mengubah "3" menjadi angka otomatis'],a:1,
  x:'Prisma memeriksa tipe dengan ketat dan tidak mengubah string menjadi angka. Ubah dulu: `where: { id: Number(req.params.id) }`, dan tolak jika hasilnya NaN.'},

 {t:'Apa hasilnya?',
  c:`await prisma.post.create({
  data: {
    title: 'Halo',
    authorId: 1,
    author: { connect: { id: 1 } },
  },
});`,
  o:['Post dibuat dengan author 1','Error validasi: field scalar `authorId` tidak boleh dicampur dengan relasi `author` di data yang sama','Post dibuat dua kali','authorId diabaikan'],a:1,
  x:'Prisma punya dua bentuk input: "unchecked" (memakai `authorId` langsung) dan "checked" (memakai `author: { connect }`). Keduanya tidak bisa dicampur. Pilih salah satu.'},

 {t:'Tag "js" sudah ada di tabel Tag. Apa hasilnya?',
  c:`await prisma.post.create({
  data: {
    title: 'Belajar JS',
    authorId: 1,
    tags: {
      connectOrCreate: {
        where: { name: 'js' },
        create: { name: 'js' },
      },
    },
  },
});`,
  o:['Error P2002 karena tag "js" sudah ada','Post dibuat dan dihubungkan ke tag "js" yang sudah ada; tidak ada tag baru','Tag "js" kedua dibuat','Post dibuat tanpa tag'],a:1,
  x:'`connectOrCreate` mencari dulu dengan `where` (harus field unik). Jika ketemu, ia menghubungkan; hanya jika tidak ketemu ia membuat data baru.'},

 {t:'Post 1 punya tag js dan css. Tag react sudah ada. Setelah kode ini, tag post 1 adalah…',
  c:`await prisma.post.update({
  where: { id: 1 },
  data: { tags: { connect: [{ name: 'react' }] } },
});`,
  o:['react saja','js, css, dan react','js dan css','Error, karena post sudah punya tag'],a:1,
  x:'`connect` menambahkan hubungan tanpa menghapus yang lama. Untuk mengganti seluruh tag, pakai `set: [{ name: "react" }]`.'},

 {t:'Apa yang tercetak?',
  c:`const user = await prisma.user.create({
  data: {
    email: 'budi@mail.com',
    name: 'Budi',
    posts: { create: [{ title: 'Post pertama' }] },
  },
});
console.log(user.posts);`,
  o:['Array berisi post pertama','undefined, karena tanpa `include` hasil create hanya berisi field milik User','Error, karena nested create tidak didukung','`[]`'],a:1,
  x:'Post tetap dibuat, tetapi seperti query lain, hasil `create` hanya berisi field scalar milik model itu. Tambahkan `include: { posts: true }` untuk ikut mengembalikan relasinya.'},

 {t:'User dengan email sari@mail.com sudah ada dengan nama "Sari Lama". Setelah kode ini, namanya…',
  c:`await prisma.user.upsert({
  where: { email: 'sari@mail.com' },
  update: { name: 'Sari Baru' },
  create: { email: 'sari@mail.com', name: 'Sari' },
});`,
  o:['"Sari"','"Sari Baru"','"Sari Lama"','Error P2002'],a:1,
  x:'`upsert` menjalankan bagian `update` jika data yang cocok dengan `where` ditemukan, dan bagian `create` jika tidak. Di sini data ada, jadi nama diperbarui.'},

 {t:'Tabel Tag masih kosong. Apa yang tercetak?',
  c:`const hasil = await prisma.tag.createMany({
  data: [{ name: 'js' }, { name: 'css' }, { name: 'js' }],
  skipDuplicates: true,
});
console.log(hasil);`,
  o:['Array tiga tag','`{ count: 2 }`','`{ count: 3 }`','Error P2002'],a:1,
  x:'Dengan `skipDuplicates`, baris yang melanggar unique ("js" kedua) dilewati. `createMany` hanya mengembalikan jumlah baris yang dibuat, bukan datanya.'},

 {t:'Di akhir transaksi sengaja dilempar error. Bagaimana kondisi saldo setelahnya?',
  c:`await prisma.$transaction(async (tx) => {
  await tx.account.update({ where: { id: 1 }, data: { saldo: { decrement: 100 } } });
  await prisma.account.update({ where: { id: 2 }, data: { saldo: { increment: 100 } } });
  throw new Error('batal');
});`,
  o:['Keduanya kembali seperti semula','Akun 1 kembali seperti semula, tetapi akun 2 tetap bertambah 100','Keduanya berubah','Akun 1 berkurang, akun 2 tetap'],a:1,
  x:'Hanya query yang memakai `tx` yang ikut transaksi. Query lewat `prisma` berjalan di koneksi terpisah dan langsung tersimpan, jadi tidak ikut dibatalkan. Di dalam transaksi interaktif, selalu pakai `tx`.'},

 {t:'User 999 tidak ada. Kode error yang dilempar Prisma adalah…',
  c:`await prisma.post.create({
  data: { title: 'Halo', authorId: 999 },
});`,
  o:['P2002 (unique constraint)','P2003 (foreign key constraint)','P2025 (record tidak ditemukan)','Tidak ada error; post dibuat tanpa author'],a:1,
  x:'Dengan field scalar `authorId`, Prisma langsung mengirim INSERT, dan database menolaknya karena foreign key merujuk user yang tidak ada: P2003. Jika memakai `author: { connect: { id: 999 } }`, Prisma memeriksa lebih dulu dan error-nya P2025.'},

 {t:'Isi `where` yang benar untuk mencari like milik user 1 di post 2 adalah…',
  c:`model Like {
  userId Int
  postId Int
  @@id([userId, postId])
}

await prisma.like.findUnique({ where: /* ? */ });`,
  o:['`{ userId: 1, postId: 2 }`','`{ userId_postId: { userId: 1, postId: 2 } }`','`{ id: [1, 2] }`','`{ AND: [{ userId: 1 }, { postId: 2 }] }`'],a:1,
  x:'Untuk kunci gabungan, Prisma membuat field unik bernama gabungan nama field-nya dengan garis bawah. `findUnique` harus memakai bentuk itu; bentuk lain hanya bisa dipakai di `findFirst`.'},

 {t:'User 1 sudah punya profile. Apa yang terjadi?',
  c:`await prisma.profile.create({ data: { bio: 'Halo lagi', userId: 1 } });`,
  o:['Profile kedua dibuat','Error P2002, karena `userId` di Profile bersifat `@unique`','Profile lama tertimpa','Error P2003'],a:1,
  x:'Relasi satu-ke-satu dijaga oleh `userId Int @unique`. Membuat profile kedua untuk user yang sama melanggar unique constraint. Pakai `update` atau `upsert`.'},

 {t:'Apa yang terjadi?',
  c:`await prisma.user.create({
  data: { email: 'a@mail.com', name: 'A', role: null },
});`,
  o:['User dibuat dengan role "user"','User dibuat dengan role null','Error validasi, karena `role` tidak boleh null','Error P2002'],a:2,
  x:'`@default("user")` hanya dipakai jika field tidak dikirim (undefined). null adalah nilai eksplisit, dan `role` bertipe `String` (bukan `String?`), jadi Prisma menolaknya.'},

 {t:'User dibuat pukul 14.00 WIB (UTC+7). Apa yang tercetak?',
  c:`const u = await prisma.user.create({ data: { email: 'b@mail.com', name: 'B' } });
console.log(u.createdAt.toISOString());`,
  o:['`...T14:00:00.000Z`','`...T07:00:00.000Z`','`...T21:00:00.000Z`','`14:00 WIB`'],a:1,
  x:'Prisma menyimpan dan mengembalikan DateTime dalam UTC. Huruf Z berarti UTC, sehingga 14.00 WIB tertulis 07.00Z. Ubah ke zona lokal saat ditampilkan, misalnya dengan `toLocaleString("id-ID")`.'},

 {t:'Model Product punya field `price Decimal`, dan price produk 1 adalah 15000. Apa yang tercetak di client?',
  c:`// server
const p = await prisma.product.findUnique({ where: { id: 1 } });
res.json(p);

// client
const data = await res.json();
console.log(data.price + 1000);`,
  o:['16000','"150001000"','NaN','Error'],a:1,
  x:'Prisma mengembalikan Decimal sebagai objek Decimal, yang diserialisasi ke JSON sebagai string "15000". Di client, string + angka menjadi penggabungan teks. Ubah dengan `Number(data.price)`, atau pakai Int untuk rupiah.'},

 {t:'Aplikasi ramai dikunjungi. Masalah apa yang paling mungkin muncul?',
  c:`app.get('/posts', async (req, res) => {
  const prisma = new PrismaClient();
  res.json(await prisma.post.findMany());
});`,
  o:['Tidak ada; PrismaClient ringan','Koneksi database habis ("too many connections"), karena tiap request membuat pool koneksi baru yang tidak ditutup','Data yang dikirim tidak terbaru','Query otomatis di-cache'],a:1,
  x:'Setiap `PrismaClient` membuka pool koneksinya sendiri. Membuatnya per request menumpuk koneksi sampai database menolak. Buat satu instance di file terpisah dan pakai ulang.'},

 {t:'Temanmu menambah field `phone` dan sudah membuat migration. Kamu `git pull`, menjalankan `npx prisma migrate deploy`, lalu kodenya memakai `data: { phone: "08..." }`. Muncul error "Unknown argument phone". Penyebabnya…',
  o:['Migration belum diterapkan','Prisma Client belum dibuat ulang; jalankan `npx prisma generate`','Kolom phone harus diisi manual di database','Field phone salah tipe'],a:1,
  x:'`migrate deploy` hanya menerapkan migration ke database; ia tidak membuat ulang Prisma Client. `migrate dev` melakukannya otomatis, tetapi setelah `deploy` kamu perlu `npx prisma generate`.'},

 {t:'Perintah apa yang tepat untuk menerapkan migration ke database production?',
  o:['`npx prisma migrate dev`','`npx prisma migrate deploy`','`npx prisma migrate reset`','`npx prisma db push --force-reset`'],a:1,
  x:'`migrate deploy` hanya menerapkan migration yang belum dijalankan, tanpa membuat migration baru dan tanpa reset. `migrate dev` dirancang untuk development: bisa membuat migration dan meminta reset database jika ada perbedaan.'},

 {t:'Kamu mengubah isi file `migration.sql` yang SUDAH diterapkan, lalu menjalankan `npx prisma migrate dev`. Apa yang terjadi?',
  o:['Perubahan diterapkan ulang','Prisma mendeteksi migration yang sudah berubah dan meminta reset database development (data hilang)','Perubahan diabaikan tanpa pesan','Prisma membuat migration baru berisi perubahan itu'],a:1,
  x:'Prisma menyimpan checksum setiap migration yang diterapkan. Jika isinya berubah, riwayat dianggap tidak cocok dan `migrate dev` menawarkan reset. Perubahan berikutnya selalu dibuat sebagai migration baru.'},

 {t:'Field `name` diganti nama menjadi `fullName`, lalu `npx prisma migrate dev` dijalankan pada tabel yang sudah berisi data. SQL yang dibuat Prisma adalah…',
  c:`model User {
  // sebelumnya: name String
  fullName String
}`,
  o:['`ALTER TABLE ... RENAME COLUMN name TO fullName`','Menghapus kolom name lalu menambah kolom fullName, sehingga isi nama hilang','Tidak ada perubahan','Menyalin data name ke fullName'],a:1,
  x:'Prisma tidak bisa menebak bahwa ini penggantian nama; ia melihat satu field hilang dan satu field baru. Pakai `migrate dev --create-only`, ubah SQL-nya menjadi RENAME COLUMN, lalu terapkan. Atau pertahankan nama kolom dengan `fullName String @map("name")`.'},

 {t:'Tabel dibuat oleh Prisma dari model `Post`. Apa hasil query ini di PostgreSQL?',
  c:`const rows = await prisma.$queryRaw\`SELECT * FROM Post\`;`,
  o:['Semua baris post','Error: relation "post" does not exist','Array kosong','Hanya kolom id'],a:1,
  x:'PostgreSQL mengubah nama tanpa tanda kutip menjadi huruf kecil, sehingga yang dicari tabel `post`. Prisma membuat tabel bernama persis "Post". Tulis `SELECT * FROM "Post"`.'},

 {t:'`email` berasal dari input user. Mana yang aman dari SQL injection?',
  c:`// A
await prisma.$queryRaw\`SELECT * FROM "User" WHERE email = \${email}\`;

// B
const sql = 'SELECT * FROM "User" WHERE email = ' + "'" + email + "'";
await prisma.$queryRawUnsafe(sql);`,
  o:['Hanya A, karena nilai di template `$queryRaw` dikirim sebagai parameter','Hanya B','Keduanya aman, karena Prisma selalu menyaring input','Keduanya tidak aman'],a:0,
  x:'`$queryRaw` sebagai tagged template mengubah setiap nilai yang disisipkan menjadi parameter terpisah, sehingga input tidak pernah menjadi bagian dari teks SQL. B memasukkan input mentah ke SQL; input yang berisi tanda kutip bisa mengubah perintahnya.'},

 {t:'Apa yang terjadi?',
  c:`const r = await prisma.$queryRaw\`SELECT COUNT(*) AS total FROM "Post"\`;
res.json(r);`,
  o:['Client menerima `[{"total":20}]`','TypeError "Do not know how to serialize a BigInt", karena COUNT di PostgreSQL dikembalikan sebagai BigInt','Client menerima `[{"total":"20"}]`','Error sintaks SQL'],a:1,
  x:'COUNT di PostgreSQL bertipe bigint, dan Prisma mengembalikannya sebagai BigInt JavaScript. `JSON.stringify` tidak bisa menyerialisasi BigInt. Ubah dulu dengan `Number(...)`, atau pakai `prisma.post.count()`.'},

 {t:'User mana yang terambil?',
  c:`await prisma.user.findMany({
  where: {
    role: 'admin',
    OR: [
      { name: { contains: 'an' } },
      { email: { contains: 'an' } },
    ],
  },
});`,
  o:['Semua admin, ditambah semua user yang name atau email-nya mengandung "an"','Admin yang name atau email-nya mengandung "an"','Admin yang name DAN email-nya mengandung "an"','Error, karena OR tidak boleh dicampur dengan field lain'],a:1,
  x:'Semua kondisi di level yang sama digabung dengan AND. Jadi hasilnya: role admin DAN (name ATAU email mengandung "an").'},

 {t:'User 1 bernama Sari dan punya dua post. Bentuk hasilnya…',
  c:`const u = await prisma.user.findUnique({
  where: { id: 1 },
  select: { name: true, posts: { select: { title: true } } },
});`,
  o:['`{ name: "Sari", posts: [{ title: "..." }, { title: "..." }] }`','`{ name: "Sari", posts: ["...", "..."] }`','`{ id: 1, name: "Sari", posts: [...] }`','`[{ name: "Sari", title: "..." }, ...]`'],a:0,
  x:'select bersarang mempertahankan bentuk relasi: `posts` tetap array objek, masing-masing hanya berisi field yang dipilih. Prisma tidak meratakan hasil seperti JOIN di SQL.'},

 {t:'Cara membaca jumlah post user 1 dari hasil ini adalah…',
  c:`const u = await prisma.user.findUnique({
  where: { id: 1 },
  include: { _count: { select: { posts: true } } },
});`,
  o:['`u.posts.length`','`u._count.posts`','`u.count`','`u.posts._count`'],a:1,
  x:'`_count` menghitung relasi tanpa memuat datanya. Hasilnya ditempel di `u._count.posts`, sementara `u.posts` tidak ikut dimuat.'},

 {t:'Dua orang mendaftar dengan email yang sama pada milidetik yang sama. Apa yang paling mungkin terjadi?',
  c:`const ada = await prisma.user.findUnique({ where: { email } });
if (ada) return res.status(409).json({ error: 'Email sudah dipakai' });
const user = await prisma.user.create({ data: { email, name } });`,
  o:['Keduanya mendapat 409','Keduanya lolos pengecekan; satu tersimpan, yang lain gagal dengan P2002 (menjadi 500 jika tidak ditangkap)','Keduanya tersimpan','Prisma mengantrekan keduanya otomatis'],a:1,
  x:'Pengecekan dan penyimpanan adalah dua langkah terpisah, jadi keduanya bisa lolos pengecekan. Yang benar-benar menjaga keunikan adalah `@unique` di database. Tetap tangkap P2002 dan balas 409.'},

 {t:'Apa yang dilakukan `npx prisma migrate reset`?',
  o:['Membatalkan migration terakhir saja','Menghapus seluruh isi database, membuatnya ulang, menjalankan semua migration, lalu seed','Menghapus folder migrations','Mereset Prisma Client'],a:1,
  x:'reset menghapus seluruh isi database lalu menerapkan semua migration dari awal (dan menjalankan seed jika ada). Jangan pernah menjalankannya ke database production.'},

 {t:'Ada 10 profile; 4 di antaranya bio-nya NULL. Berapa jumlah `a` dan `b`?',
  c:`const a = await prisma.profile.findMany({ where: { bio: null } });
const b = await prisma.profile.findMany({ where: { bio: undefined } });`,
  o:['4 dan 4','4 dan 10','0 dan 10','10 dan 4'],a:1,
  x:'null berarti "cari yang bernilai NULL", sedangkan undefined berarti "abaikan filter ini". Jadi `a` berisi 4 profile tanpa bio, dan `b` berisi semuanya.'},

 {t:'Client mengirim body `{}` (tanpa bio). Apa yang terjadi pada bio profile 1?',
  c:`await prisma.profile.update({
  where: { id: 1 },
  data: { bio: req.body.bio },
});`,
  o:['Menjadi null','Tidak berubah, karena undefined berarti field itu tidak diperbarui','Menjadi string kosong','Error validasi'],a:1,
  x:'`req.body.bio` bernilai undefined, dan Prisma melewati field yang undefined. Untuk mengosongkan, client harus mengirim `"bio": null` secara eksplisit.'},

 {t:'User 2 ada, tetapi belum punya profile. Apa yang terjadi?',
  c:`const u = await prisma.user.findUnique({
  where: { id: 2 },
  include: { profile: true },
});
res.json({ bio: u.profile.bio });`,
  o:['`{"bio":null}`','500, karena `u.profile` bernilai null','`{}`','Prisma membuat profile kosong otomatis'],a:1,
  x:'Relasi opsional (`Profile?`) yang tidak ada dimuat sebagai null. Membaca `.bio` dari null melempar TypeError. Tulis `u.profile?.bio ?? null`.'},

 {t:'Kamu ingin menampilkan user, diurutkan dari yang post-nya paling banyak. Isi `orderBy` yang tepat adalah…',
  o:['`{ posts: "desc" }`','`{ posts: { _count: "desc" } }`','`{ _count: "desc" }`','Tidak bisa; harus diurutkan di JavaScript'],a:1,
  x:'Prisma bisa mengurutkan berdasarkan jumlah relasi dengan `orderBy: { posts: { _count: "desc" } }`. Database yang menghitung dan mengurutkan, jadi tidak perlu memuat semua post.'},

 {t:'Apa yang terjadi saat `npx prisma migrate dev` dijalankan?',
  c:`model Post {
  id       Int  @id @default(autoincrement())
  author   User @relation(fields: [authorId], references: [id], onDelete: SetNull)
  authorId Int
}`,
  o:['Berjalan; post menjadi tanpa author saat user dihapus','Error validasi schema: SetNull tidak bisa dipakai karena `authorId` wajib (tidak boleh null)','Prisma mengubahnya otomatis menjadi Cascade','Berjalan, tetapi aturannya diabaikan'],a:1,
  x:'SetNull mengisi foreign key dengan NULL saat data induk dihapus, padahal `authorId Int` tidak boleh null. Jadikan opsional (`authorId Int?` dan `author User?`) atau pakai Cascade.'},

 {t:'Penyerang mengirim body `{"email":"x@mail.com","name":"X","role":"admin"}`. Apa yang terjadi?',
  c:`app.post('/register', async (req, res) => {
  const user = await prisma.user.create({ data: req.body });
  res.status(201).json(user);
});`,
  o:['role diabaikan dan user dibuat sebagai "user"','User dibuat dengan role "admin"','Error validasi','400'],a:1,
  x:'`data: req.body` meneruskan semua field yang dikirim client, termasuk role. Ambil hanya field yang boleh diisi: `data: { email, name }`.'},

 {t:'Model User punya field `password String` berisi hash. Apa yang dikirim ke client?',
  c:`app.get('/users/:id', async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: Number(req.params.id) } });
  res.json(user);
});`,
  o:['Hanya field publik','Seluruh field, termasuk hash password','Prisma otomatis menyembunyikan password','Error'],a:1,
  x:'Tanpa `select`, Prisma mengembalikan semua field scalar; Prisma tidak tahu mana yang rahasia. Pilih field yang dikirim dengan `select`, atau buang password sebelum `res.json`.'},

 {t:'Tabel Post berisi 1 juta baris. Perbandingan yang benar…',
  c:`// A
const total = (await prisma.post.findMany()).length;

// B
const total = await prisma.post.count();`,
  o:['Sama cepat','B jauh lebih efisien, karena A memuat semua baris ke memori hanya untuk dihitung','A lebih cepat karena tidak ada SQL tambahan','B tidak akurat'],a:1,
  x:'A mengambil sejuta baris dari database ke Node lalu menghitung panjang array. B menjalankan `SELECT COUNT(*)`, sehingga database hanya mengirim satu angka.'},

 {t:'`ids` berisi [1, 2, 3], dan post 2 ternyata tidak ada. Bagaimana kondisi post 1 dan 3 setelahnya?',
  c:`await Promise.all(
  ids.map(id => prisma.post.delete({ where: { id } }))
);`,
  o:['Tidak ada yang terhapus','Bisa sudah terhapus, karena tiap delete berdiri sendiri; Promise.all hanya melaporkan kegagalannya','Hanya post 1 yang terhapus','Promise.all membatalkan semuanya'],a:1,
  x:'Tiga delete berjalan sebagai operasi terpisah. Kegagalan satu tidak membatalkan yang lain. Pakai `prisma.$transaction([...])` agar semuanya batal bersama, atau `deleteMany({ where: { id: { in: ids } } })`.'},

 {t:'Model Order punya field `emailed Boolean`. Apa yang terjadi?',
  c:`await prisma.$transaction(async (tx) => {
  const order = await tx.order.create({ data: dataOrder });
  await kirimEmail(order); // butuh sekitar 8 detik
  await tx.order.update({ where: { id: order.id }, data: { emailed: true } });
});`,
  o:['Berjalan normal, hanya lambat','Gagal: transaksi interaktif punya batas waktu bawaan 5 detik, sehingga transaksi sudah ditutup saat update dijalankan dan order ikut dibatalkan','Email terkirim dua kali','Order tersimpan, tetapi emailed tetap false'],a:1,
  x:'Transaksi interaktif menahan koneksi dan kunci database, jadi Prisma membatasinya (timeout bawaan 5000 ms). Jangan memanggil layanan luar di dalam transaksi; kirim email setelah transaksi selesai.'},

 {t:'Dengan schema bersama, kolom apa saja yang ada di tabel `Post` di database?',
  o:['id, title, published, views, author, authorId, tags','id, title, published, views, authorId','id, title, published, views, author','id, title, authorId, tags'],a:1,
  x:'Field relasi seperti `author` dan `tags` hanya ada di Prisma Client untuk memudahkan query; yang menjadi kolom adalah foreign key `authorId`. Hubungan banyak-ke-banyak dengan Tag disimpan di tabel penghubung terpisah.'},

 {t:'Relasi `Post.tags` dan `Tag.posts` di schema bersama tidak memakai model penghubung. Bagaimana PostgreSQL menyimpannya?',
  o:['Kolom array `tags` di tabel Post','Tabel penghubung bernama `_PostToTag` yang berisi pasangan id','Kolom `postId` di tabel Tag','Tidak disimpan; dihitung saat query'],a:1,
  x:'Relasi banyak-ke-banyak implisit dibuat Prisma sebagai tabel penghubung `_PostToTag` dengan kolom A dan B. Jika butuh data tambahan pada hubungannya (misalnya tanggal), buat model penghubung sendiri.'},

 {t:'Tabel User berisi id 1, 2, 3. User id 3 dihapus, lalu user baru dibuat. id user baru adalah…',
  o:['3','4','2','Acak'],a:1,
  x:'`autoincrement()` memakai sequence PostgreSQL yang hanya maju. Nomor yang pernah terpakai tidak dipakai ulang, sehingga id tidak bentrok seperti saat memakai `length + 1` pada array.'},

 {t:'Tabel User masih kosong. Apa yang terjadi pada create kedua?',
  c:`await prisma.user.create({ data: { id: 1, email: 'a@mail.com', name: 'A' } });
await prisma.user.create({ data: { email: 'b@mail.com', name: 'B' } });`,
  o:['Dibuat dengan id 2','Gagal P2002, karena sequence masih memberi id 1 yang sudah dipakai','Dibuat dengan id 0','Dibuat dengan id acak'],a:1,
  x:'Mengisi id secara manual tidak menggeser sequence PostgreSQL. Insert berikutnya meminta nilai sequence 1 dan bentrok dengan primary key. Biarkan database yang mengisi id, atau sesuaikan sequence setelah impor data.'},

 {t:'Dengan model Account di schema bersama, apa yang terjadi?',
  c:`await prisma.account.create({ data: { saldo: 50000 } });`,
  o:['Akun dibuat dengan id otomatis','Error validasi: `id` wajib diisi karena `@id` tanpa `@default`','Akun dibuat dengan id 0','Akun dibuat dengan id null'],a:1,
  x:'`id Int @id` tanpa `@default(autoincrement())` berarti id harus diisi sendiri. Prisma menolak create tanpa id sebelum query dikirim.'},

 {t:'Apa yang tercetak?',
  c:`const terbaru = await prisma.post.findMany({ orderBy: { id: 'desc' }, take: 1 });
console.log(terbaru.title);`,
  o:['Judul post terbaru','undefined, karena `findMany` tetap mengembalikan array','Error','null'],a:1,
  x:'`take: 1` membatasi jumlah, tetapi hasil `findMany` selalu array. Pakai `terbaru[0]?.title`, atau `findFirst` dengan `orderBy` yang sama.'},

 {t:'Status apa yang diterima client?',
  c:`try {
  await prisma.post.create({ data: { authorId: 1 } }); // title lupa diisi
} catch (e) {
  if (e.code === 'P2002') return res.status(409).json({ error: 'Duplikat' });
  if (e.code === 'P2025') return res.status(404).json({ error: 'Tidak ada' });
  return res.status(500).json({ error: 'Server error' });
}`,
  o:['400','500, karena error validasi Prisma tidak punya `e.code`','409','404'],a:1,
  x:'Data yang tidak lengkap memicu `PrismaClientValidationError`, yang dilempar sebelum query dikirim dan tidak punya kode P. Validasi input sendiri sebelum memanggil Prisma, lalu balas 400.'},

 {t:'Kolom `views Int` di PostgreSQL. Apa yang terjadi jika views mencoba melewati 2.147.483.647?',
  o:['Otomatis menjadi BigInt','Error: nilai di luar jangkauan tipe integer 32-bit','Kembali ke 0','Disimpan sebagai string'],a:1,
  x:'`Int` di Prisma dipetakan ke `integer` PostgreSQL (32-bit). Nilai yang melewati batas ditolak database. Pakai `BigInt` untuk penghitung yang bisa sangat besar.'},

 {t:'Di PostgreSQL, field `String` tanpa atribut tambahan dibuat sebagai kolom bertipe…',
  o:['`varchar(191)`','`text`','`char(255)`','`varchar(255)`'],a:1,
  x:'Prisma memetakan String ke `text` di PostgreSQL, yang tidak punya batas panjang praktis. Untuk membatasi panjang di database, pakai `@db.VarChar(100)`. varchar(191) adalah bawaan untuk MySQL.'},

 {t:'Request `GET /posts?published=true`. Apa yang terjadi?',
  c:`const posts = await prisma.post.findMany({
  where: { published: req.query.published },
});`,
  o:['Mengembalikan post yang published','PrismaClientValidationError, karena "true" adalah string, bukan boolean','Mengembalikan semua post','Mengembalikan array kosong'],a:1,
  x:'Nilai query selalu string, dan Prisma tidak mengubah "true" menjadi boolean. Ubah dulu: `published: req.query.published === "true"`.'}
];
