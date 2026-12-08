/* kuis.js — semua soal kuis.
   Format tiap soal: [pertanyaan, [pilihan...], indeks jawaban benar (mulai 0), penjelasan]
   Q.jsx dipakai untuk latihan "valid atau salah" di Modul 3. */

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
 ]
};
function renderQuiz(id){
 const mini=id==='jsx',box=$('#'+(mini?'jsxq':'quiz-'+id)),ans=saved.quiz[id]||{};
 box.innerHTML=Q[id].map((q,i)=>{const a=ans[i];const done=a!==undefined;return `<div class="q ${mini?'mini':''}"><p class="qt">${mini?'':(i+1)+'. '}${esc(q[0])}</p><div class="opts">${q[1].map((o,j)=>`<button data-q="${id}" data-i="${i}" data-j="${j}" ${done?'disabled':''} class="${done&&j===q[2]?'right':done&&j===a?'wrong':''}">${mini?'':`<i>${'ABCD'[j]}</i>`}${esc(o)}</button>`).join('')}</div>${done?`<p class="fb ${a===q[2]?'ok':'no'}">${a===q[2]?'Benar. ':'Belum tepat. '}${esc(q[3])}</p>`:''}</div>`}).join('');
 if(!mini){const n=Object.keys(ans).length,ok=Q[id].filter((q,i)=>ans[i]===q[2]).length;$('#score-'+id).textContent=n?`Skor ${ok} dari ${Q[id].length}`:'';$('#nav-'+id).textContent=n?`${ok}/${Q[id].length}`:''}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-q]');
 if(b){const id=b.dataset.q;saved.quiz[id]=saved.quiz[id]||{};saved.quiz[id][b.dataset.i]=+b.dataset.j;save();renderQuiz(id);return}
 const r=e.target.closest('[data-reset]');
 if(r){delete saved.quiz[r.dataset.reset];save();renderQuiz(r.dataset.reset)}
});
['express','prisma','react','jsx'].forEach(renderQuiz);
