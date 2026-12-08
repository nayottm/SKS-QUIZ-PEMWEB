/* soal-tailwind.js — bank soal ujian akhir, bagian Tailwind CSS (20 soal).
   Format sama dengan soal-express.js. Asumsi: Tailwind CSS v4 dengan plugin @tailwindcss/vite. */
const SOAL_TAILWIND=[
 {t:'Status bernilai "batal". Warna latar badge menjadi…',
  c:`const warna = status === 'batal' ? 'red' : 'green';
return <span className={\`px-2 bg-\${warna}-500\`}>{status}</span>;`,
  o:['Tidak ada warna latar, karena `bg-red-500` tidak pernah tertulis utuh di file sumber','Merah','Hijau','Error saat build'],a:0,
  x:'Tailwind memindai file sebagai teks dan hanya membuat kelas yang namanya tertulis lengkap. Hasil penyambungan string saat runtime tidak pernah terlihat. Tulis nama lengkapnya: `status === "batal" ? "bg-red-500" : "bg-green-500"`.'},

 {t:'Elemen ini dilihat di layar 1024px. Apakah tampil?',
  c:`<div className="block md:hidden">Menu ponsel</div>`,
  o:['Tidak, karena `md:hidden` berlaku mulai 768px','Ya, karena `block` ditulis lebih dulu','Ya, karena `md` hanya untuk tablet','Hanya setengah'],a:0,
  x:'Breakpoint Tailwind berlaku dari lebar itu ke atas. Di 1024px, `md:hidden` aktif dan menimpa `block`. Elemen hanya tampil di bawah 768px.'},

 {t:'Elemen ini dilihat di layar 390px. Ukuran teksnya…',
  c:`<h1 className="sm:text-sm text-3xl">Judul</h1>`,
  o:['`text-3xl`','`text-sm`','Ukuran bawaan browser','Bergantian'],a:0,
  x:'Urutan di className tidak berpengaruh. Kelas tanpa awalan berlaku di semua ukuran; `sm:text-sm` baru aktif mulai 640px. Di 390px yang berlaku `text-3xl`.'},

 {t:'Padding yang dihasilkan…',
  c:`<div className="p-4 px-2">…</div>`,
  o:['Atas-bawah 1rem, kiri-kanan 0.5rem','Semua sisi 1rem','Semua sisi 0.5rem','Tidak bisa diprediksi'],a:0,
  x:'Tailwind menyusun CSS sehingga utilitas yang mengatur lebih banyak sisi (`p-4`) diletakkan sebelum yang lebih spesifik (`px-2`). Jadi `px-2` menimpa kiri-kanan saja, apa pun urutannya di className.'},

 {t:'CSS untuk kelas `mt-[13px]` adalah…',
  o:['`margin-top: 13px`','`margin-top: 13rem`','Tidak ada, karena angka harus dari skala','`margin: 13px`'],a:0,
  x:'Kurung siku membuat arbitrary value: nilai di luar skala yang ditulis langsung. Gunakan seperlunya; nilai yang sering dipakai lebih baik ditambahkan ke tema.'},

 {t:'CSS untuk kelas `-mt-4` adalah…',
  o:['`margin-top: -1rem`','`margin-top: 4px`','`margin-top: -4px`','Kelas tidak valid'],a:0,
  x:'Tanda minus di depan menghasilkan margin negatif. Skala `4` tetap berarti 4 × 0,25rem = 1rem.'},

 {t:'Jarak antar item di daftar ini…',
  c:`<ul className="gap-4">
  <li>Satu</li>
  <li>Dua</li>
</ul>`,
  o:['Tidak ada, karena `gap` hanya bekerja pada flex atau grid','1rem','4px','0.25rem'],a:0,
  x:'Properti `gap` tidak berpengaruh pada elemen block biasa. Tambahkan `flex flex-col` atau `grid`, atau pakai `space-y-4`.'},

 {t:'Grid ini berisi 7 kartu dan dilihat di layar 1024px. Susunannya…',
  c:`<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  {/* 7 kartu */}
</div>`,
  o:['3 baris: 3, 3, lalu 1 kartu','7 baris berisi 1 kartu','1 baris berisi 7 kartu','2 baris: 4 dan 3'],a:0,
  x:'Di 1024px, `md:grid-cols-3` berlaku. Grid membuat baris baru otomatis setiap 3 kolom terisi.'},

 {t:'Di dalam `flex flex-col`, kelas `items-center` membuat anak-anaknya…',
  o:['Berada di tengah secara horizontal','Berada di tengah secara vertikal','Berjajar ke samping','Melebar penuh'],a:0,
  x:'`items-*` mengatur sumbu silang. Pada `flex-col` sumbu utamanya vertikal, sehingga sumbu silangnya horizontal. Untuk tengah vertikal di flex-col, gunakan `justify-center`.'},

 {t:'Apa beda hasil dua elemen ini?',
  c:`<div className="opacity-50 bg-black text-white">A</div>
<div className="bg-black/50 text-white">B</div>`,
  o:['A membuat teksnya ikut transparan; B hanya latarnya yang transparan','Keduanya sama persis','B membuat teks transparan, A tidak','`bg-black/50` tidak valid'],a:0,
  x:'`opacity` berlaku untuk seluruh elemen beserta anaknya. Garis miring pada warna (`/50`) hanya mengatur alpha warna latar.'},

 {t:'Variabel `aktif` bernilai false. Atribut class yang dihasilkan…',
  c:`<button className={\`px-4 \${aktif && 'bg-sky-600'}\`}>Simpan</button>`,
  o:['`px-4 false`','`px-4`','`px-4 bg-sky-600`','`px-4 undefined`'],a:0,
  x:'`aktif && "..."` menghasilkan `false`, lalu template string mengubahnya menjadi teks "false". Tidak merusak tampilan, tetapi menambah kelas aneh. Gunakan ternary: `aktif ? "bg-sky-600" : ""`.'},

 {t:'CSS utama berisi kode berikut. Kelas apa yang menjadi tersedia?',
  c:`@import "tailwindcss";
@theme {
  --color-merah-its: #c2255c;
}`,
  o:['`bg-merah-its`, `text-merah-its`, `border-merah-its`, dan utilitas warna lain','Hanya `merah-its`','Hanya `bg-merah-its`','Tidak ada; warna harus di tailwind.config.js'],a:0,
  x:'Di v4, variabel dengan awalan `--color-` di `@theme` otomatis menjadi warna untuk semua utilitas yang menerima warna.'},

 {t:'Pengembang memakai panduan Tailwind v3 di proyek v4 dan menulis tiga baris ini di CSS. Yang terjadi…',
  c:`@tailwind base;
@tailwind components;
@tailwind utilities;`,
  o:['Kelas Tailwind tidak dihasilkan dengan benar; di v4 cukup `@import "tailwindcss";`','Berjalan sama persis','Hanya warna yang hilang','Vite menolak menjalankan proyek'],a:0,
  x:'Direktif `@tailwind` adalah cara v3. Tailwind v4 dimuat dengan satu baris `@import "tailwindcss";` bersama plugin `@tailwindcss/vite`.'},

 {t:'Teks "Diskon" hanya berasal dari response API: `{ "kelas": "text-red-600" }`, lalu dipakai `className={data.kelas}`. Kelas itu tidak tertulis di file mana pun di proyek. Hasilnya…',
  o:['Tidak berwarna merah, karena Tailwind hanya memindai file proyek saat build','Merah, karena kelas dikenali saat runtime','Error, karena className tidak boleh dari API','Merah hanya di mode development'],a:0,
  x:'Tailwind bekerja saat build, bukan saat aplikasi berjalan. Kelas yang hanya datang dari server tidak pernah dibuat CSS-nya. Simpan pemetaan nama kelas di kode frontend.'},

 {t:'Di Tailwind v4, apa yang terjadi pada `hover:bg-sky-700` saat tombol disentuh di ponsel?',
  o:['Tidak diterapkan, karena v4 membungkus `hover:` dengan `@media (hover: hover)`','Warna berubah dan tertahan sampai layar disentuh di tempat lain','Tombol menjadi tidak bisa diklik','Error di konsol'],a:0,
  x:'Tailwind v4 hanya menerapkan hover pada perangkat yang benar-benar mendukung hover, untuk menghindari efek hover yang "menempel" setelah disentuh di layar sentuh.'},

 {t:'Elemen ini dilihat di layar 500px. Apakah tampil?',
  c:`<aside className="max-md:hidden">Sidebar</aside>`,
  o:['Tidak, karena `max-md:` berlaku di bawah 768px','Ya, karena `md` mulai 768px','Ya, `max-md` bukan awalan yang valid','Hanya di mode gelap'],a:0,
  x:'Awalan `max-*` adalah kebalikan breakpoint biasa: berlaku di bawah lebar itu. `max-md:hidden` menyembunyikan sidebar pada layar kurang dari 768px.'},

 {t:'Bagaimana tiga anak ini disusun?',
  c:`<nav className="flex justify-between">
  <a>Logo</a>
  <a>Menu</a>
  <a>Masuk</a>
</nav>`,
  o:['Logo di kiri, Masuk di kanan, Menu di tengah dengan jarak sama','Ketiganya rapat di kiri','Ketiganya di tengah','Bertumpuk vertikal'],a:0,
  x:'`justify-between` membagi sisa ruang di antara item: item pertama menempel di awal, terakhir di akhir, sisanya di antara dengan jarak sama.'},

 {t:'Lebar elemen dengan `w-1/2` adalah…',
  o:['`width: 50%`','`width: 0.5rem`','`width: 12px`','`width: 50vw`'],a:0,
  x:'Pecahan pada utilitas ukuran menghasilkan persentase dari induknya.'},

 {t:'Tidak ada pengaturan tambahan di CSS. Kapan `dark:bg-slate-900` aktif secara bawaan di v4?',
  o:['Saat sistem operasi pengguna memakai mode gelap (`prefers-color-scheme: dark`)','Saat ada kelas `dark` di `<html>`','Selalu aktif','Setelah jam 18.00'],a:0,
  x:'Secara bawaan, varian `dark:` mengikuti media query `prefers-color-scheme`. Jika ingin tombol pengalih manual dengan kelas `dark`, ubah varian itu dengan `@custom-variant` di CSS.'},

 {t:'Tombol yang sama dipakai di 15 tempat dengan className panjang yang identik. Cara yang paling mudah dirawat adalah…',
  c:`<button className="px-4 py-2 rounded-lg bg-sky-600 text-white font-semibold hover:bg-sky-700 disabled:opacity-50">
  Simpan
</button>`,
  o:['Membuat komponen `Tombol` yang memuat className tersebut','Menyalin className ke 15 tempat','Mengganti semuanya dengan inline style','Membuat 15 kelas CSS terpisah'],a:0,
  x:'Di React, pengulangan diatasi dengan komponen. Perubahan gaya cukup dilakukan di satu tempat, dan Tailwind tetap dipakai di dalamnya.'}
];
