/* istilah.js — kamus istilah + keterangan (tooltip) di dalam teks.
   - ISTILAH: daftar istilah. Tambah istilah baru dengan menambah objek:
       { g: 'Grup', t: 'Nama istilah', re: 'regex pencari di teks', cs: 1 (opsional, peka huruf besar),
         d: 'arti singkat', a: 'perumpamaan restoran' }
     Field g cukup ditulis di istilah pertama tiap grup; istilah berikutnya ikut grup itu.
   - Istilah pertama yang muncul di tiap subbab (.stop) otomatis diberi garis titik-titik;
     arahkan kursor atau sentuh untuk melihat artinya.
   Dimuat TERAKHIR di index.html. */

const ISTILAH=[
 {g:'Dasar web',t:'Client / Frontend',re:'\\b(client|frontend|front-end)\\b',d:'Bagian yang dilihat dan dipakai pengguna: browser, halaman web, atau aplikasi React.',a:'Pembeli di restoran.'},
 {t:'Server / Backend',re:'\\b(server|backend|back-end)\\b',d:'Program di komputer lain yang menerima permintaan, mengolah data, lalu membalas.',a:'Dapur restoran.'},
 {t:'Request',re:'\\brequest\\b',d:'Pesan dari client ke server berisi apa yang diminta: method, alamat (URL), header, dan kadang body.',a:'Pesanan yang kamu sampaikan ke pelayan.'},
 {t:'Response',re:'\\bresponse\\b',d:'Balasan server untuk sebuah request: status code, header, dan body (biasanya JSON).',a:'Makanan yang diantar ke mejamu.'},
 {t:'HTTP',re:'\\bHTTP\\b',cs:1,d:'Aturan komunikasi yang dipakai browser dan server untuk saling mengirim request dan response.',a:'Bahasa yang dipakai pelayan dan dapur.'},
 {t:'API',re:'\\bAPI\\b',cs:1,d:'Kumpulan alamat dan aturan yang disediakan server agar aplikasi lain bisa memakai layanannya.',a:'Daftar menu restoran.'},
 {t:'Endpoint',re:'\\bendpoint\\b',d:'Satu alamat tertentu di API, yaitu gabungan method + path, misalnya GET /products.',a:'Satu baris di daftar menu.'},
 {t:'URL / Path',re:'\\b(URL|path)\\b',d:'Alamat tujuan request. Path adalah bagian setelah nama domain, misalnya /products/2.',a:'Nomor menu yang dipesan.'},
 {t:'JSON',re:'\\bJSON\\b',cs:1,d:'Format teks untuk mengirim data, mirip objek JavaScript: { "name": "Buku", "price": 15000 }.',a:'Kemasan standar agar makanan mudah dibawa.'},
 {t:'Port / localhost',re:'\\b(port|localhost)\\b',d:'localhost = komputer kita sendiri. Port = nomor "pintu" tempat server menunggu request, misalnya localhost:3000.',a:'Alamat restoran dan nomor pintu dapurnya.'},

 {g:'Method & status',t:'Method',re:'\\bmethod\\b',d:'Jenis permintaan dalam request: GET, POST, PUT, atau DELETE.',a:'Jenis pesanan: lihat, tambah, ubah, batal.'},
 {t:'GET',re:'\\bGET\\b',cs:1,d:'Method untuk mengambil atau membaca data. Tidak mengubah apa pun.',a:'"Tolong tunjukkan menunya."'},
 {t:'POST',re:'\\bPOST\\b',cs:1,d:'Method untuk menambah data baru. Datanya dikirim di body.',a:'"Saya pesan satu porsi baru."'},
 {t:'PUT',re:'\\bPUT\\b',cs:1,d:'Method untuk mengganti atau mengubah data yang sudah ada.',a:'"Ganti pesanan saya jadi yang pedas."'},
 {t:'DELETE',re:'\\bDELETE\\b',cs:1,d:'Method untuk menghapus data.',a:'"Batalkan pesanan nomor 2."'},
 {t:'CRUD',re:'\\bCRUD\\b',cs:1,d:'Create, Read, Update, Delete: empat operasi dasar data. Pasangannya POST, GET, PUT, DELETE.',a:'Tambah, lihat, ubah, hapus pesanan.'},
 {t:'Header',re:'\\bheader\\b',d:'Informasi tambahan dalam request atau response, misalnya jenis data (Content-Type) atau token login.',a:'Catatan di nota: meja nomor berapa, bayar pakai apa.'},
 {t:'Body',re:'\\bbody\\b',d:'Isi utama request atau response: data yang dikirim atau dikembalikan.',a:'Isi pesanannya, atau makanannya.'},
 {t:'Status code',re:'\\bstatus code\\b',d:'Angka tiga digit hasil request. 2xx berhasil, 4xx ada yang salah di permintaan, 5xx server bermasalah.',a:'Jawaban singkat dapur: "siap", "menu tidak ada", "kompor rusak".'},

 {g:'Express',t:'Node.js',re:'\\bNode\\.js\\b',d:'Program yang menjalankan JavaScript di luar browser, sehingga JavaScript bisa dipakai untuk membuat server.',a:'Gedung dan listrik tempat dapur beroperasi.'},
 {t:'Express',re:'\\bExpress\\b',cs:1,d:'Framework di atas Node.js untuk membuat server dan API dengan mudah: mengatur route dan middleware.',a:'Tata letak dan aturan kerja dapur.'},
 {t:'Framework',re:'\\bframework\\b',d:'Kerangka kode siap pakai. Struktur dan fungsi umum sudah tersedia, kita tinggal mengisi bagian khusus.',a:'Dapur yang peralatannya sudah lengkap.'},
 {t:'Route / Routing',re:'\\b(route|routing|router)\\b',d:'Aturan yang memasangkan method + path ke fungsi yang menanganinya.',a:'Kasir yang meneruskan pesanan ke koki yang tepat.'},
 {t:'Middleware',re:'\\bmiddleware\\b',d:'Fungsi yang berjalan sebelum controller: mencatat, memeriksa login, atau memvalidasi data. Lanjut dengan next().',a:'Satpam yang memeriksa pesanan di pintu dapur.'},
 {t:'next()',re:'\\bnext\\(\\)',d:'Fungsi yang dipanggil middleware agar request diteruskan ke tahap berikutnya.',a:'Satpam berkata "silakan masuk".'},
 {t:'Controller / Handler',re:'\\b(controller|handler)\\b',d:'Fungsi yang benar-benar mengolah request lalu mengirim response.',a:'Koki yang memasak pesanan.'},
 {t:'Validasi',re:'\\bvalidasi\\b',d:'Pemeriksaan apakah data yang dikirim sudah benar, misalnya nama tidak kosong dan harga berupa angka.',a:'Mengecek pesanan sudah lengkap sebelum dimasak.'},

 {g:'Database & Prisma',t:'Database',re:'\\bdatabase\\b',d:'Tempat menyimpan data secara permanen, di luar program. Data tetap ada walau server dimatikan.',a:'Gudang bahan.'},
 {t:'Array (di memori)',re:'\\barray\\b',d:'Daftar data di dalam program. Hanya hidup selama program berjalan; hilang saat server restart.',a:'Bahan di meja dapur: hilang saat dapur dibereskan.'},
 {t:'PostgreSQL',re:'\\bPostgreSQL\\b',d:'Database relasional open source: data disimpan dalam tabel berisi baris dan kolom.',a:'Gudang yang raknya tersusun rapi.'},
 {t:'SQL',re:'\\bSQL\\b',cs:1,d:'Bahasa untuk meminta atau mengubah data di database: SELECT, INSERT, UPDATE, DELETE.',a:'Bahasa untuk bicara dengan penjaga gudang.'},
 {t:'Tabel, baris, kolom',re:'\\btabel\\b',d:'Tabel = kumpulan data sejenis. Baris = satu data (satu produk). Kolom = satu jenis isian (nama, harga).',a:'Rak, satu kotak di rak, dan label pada kotak.'},
 {t:'Query',re:'\\bquery\\b',d:'Perintah untuk meminta atau mengubah data di database.',a:'Permintaan ke penjaga gudang.'},
 {t:'ORM',re:'\\bORM\\b',cs:1,d:'Object-Relational Mapping: library untuk mengakses tabel lewat objek JavaScript, tanpa menulis SQL sendiri.',a:'Asisten koki yang mengambilkan bahan dari gudang.'},
 {t:'Prisma',re:'\\bPrisma\\b',d:'ORM yang dipakai di kelas ini. Terdiri dari Client (query), Migrate (ubah struktur), dan Studio (lihat data).',a:'Nama asisten kokinya.'},
 {t:'Schema / Model',re:'\\b(schema|model)\\b',d:'Schema (schema.prisma) mendeskripsikan bentuk data. Model = satu tabel di schema beserta field-nya.',a:'Denah gudang: rak apa saja dan isinya apa.'},
 {t:'Field',re:'\\bfield\\b',d:'Satu isian dalam model, sama dengan kolom di tabel. Contoh: name, email, price.',a:'Label pada kotak di rak.'},
 {t:'Relasi',re:'\\brelasi\\b',d:'Hubungan antar tabel, misalnya satu user memiliki banyak post.',a:'Satu pelanggan bisa punya banyak nota.'},
 {t:'Migration',re:'\\bmigration\\b',d:'Catatan perubahan struktur database (tambah tabel atau kolom) dalam bentuk file SQL, agar seluruh tim bisa menerapkannya.',a:'Catatan renovasi gudang yang bisa diikuti cabang lain.'},
 {t:'Restart',re:'\\b(restart|dimulai ulang)\\b',d:'Mematikan lalu menyalakan lagi server. Data di memori (array) hilang; data di database tetap.',a:'Dapur tutup lalu buka lagi.'},

 {g:'React',t:'React',re:'\\bReact\\b',d:'Library JavaScript untuk membangun tampilan web dari komponen.',a:'Cetakan untuk menata meja dengan cepat.'},
 {t:'Library / Pustaka',re:'\\b(library|pustaka)\\b',d:'Kumpulan kode siap pakai untuk satu keperluan. Kita yang memanggilnya saat butuh.',a:'Alat masak yang dipinjam saat perlu.'},
 {t:'Komponen',re:'\\bkomponen\\b',d:'Potongan tampilan yang bisa dipakai ulang, misalnya satu kartu berita. Ditulis sebagai fungsi yang mengembalikan JSX.',a:'Satu cetakan piring untuk banyak hidangan.'},
 {t:'JSX',re:'\\bJSX\\b',cs:1,d:'Cara menulis tampilan mirip HTML di dalam JavaScript, misalnya <h1>{judul}</h1>.',a:'Resep yang ditulis dalam bahasa campuran.'},
 {t:'State',re:'\\bstate\\b',d:'Data milik komponen yang bisa berubah. Saat state berubah, React memperbarui tampilannya.',a:'Isi meja saat ini; berubah setiap pesanan datang.'},
 {t:'DOM',re:'\\bDOM\\b',cs:1,d:'Struktur halaman di dalam browser (semua elemen HTML) yang bisa diubah oleh JavaScript.',a:'Meja yang sudah benar-benar tertata di depan pembeli.'},
 {t:'Vite',re:'\\bVite\\b',d:'Alat bantu untuk menjalankan proyek React selama dikembangkan dan mengubah JSX menjadi JavaScript biasa.',a:'Peralatan dapur modern yang mempercepat persiapan.'},
 {t:'Props',re:'\\bprops\\b',d:'Data yang dikirim dari komponen induk ke komponen anak, seperti atribut pada tag: <BeritaCard judul="…" />. Anak hanya membaca props, tidak mengubahnya.',a:'Kartu pesanan yang ditempel ke piring: isinya ditentukan pelayan, koki tinggal mengikuti.'},
 {t:'Hook',re:'\\bhook\\b',d:'Fungsi khusus React berawalan use, misalnya useState dan useEffect. Dipanggil di bagian atas komponen, tidak di dalam if atau loop.',a:'Colokan khusus di meja dapur untuk alat tertentu.'},
 {t:'Render',re:'\\b(render|dirender|merender)\\b',d:'Proses React memanggil komponen untuk menghasilkan tampilan. Terjadi pertama kali saat komponen dipasang dan setiap kali state atau props berubah.',a:'Menata ulang meja setiap pesanan berubah.'},

 {g:'Integrasi API',t:'fetch',re:'\\bfetch\\b',d:'Fungsi bawaan browser untuk mengirim request HTTP. Mengembalikan Promise berisi response; hanya gagal (reject) jika jaringan bermasalah, bukan karena status 404 atau 500.',a:'Pelayan yang membawa pesanan ke dapur dan kembali membawa apa pun jawabannya.'},
 {t:'res.ok',re:'\\bres\\.ok\\b',d:'Bernilai true jika status response 200 sampai 299. Wajib diperiksa karena fetch tidak menganggap 404 atau 500 sebagai error.',a:'Mengecek apakah piring yang datang benar-benar berisi makanan, bukan nota "habis".'},
 {t:'CORS',re:'\\bCORS\\b',cs:1,d:'Cross-Origin Resource Sharing: aturan browser yang memblokir response dari origin lain kecuali server mengizinkannya lewat header Access-Control-Allow-Origin.',a:'Dapur hanya melayani pesanan dari meja yang terdaftar.'},
 {t:'Origin',re:'\\borigin\\b',d:'Gabungan protokol, domain, dan port. http://localhost:5173 dan http://localhost:3000 adalah dua origin berbeda.',a:'Alamat lengkap meja pemesan.'},
 {t:'Event',re:'\\bevent\\b',d:'Aksi pengguna atau browser yang bisa ditanggapi kode: klik, ketik, kirim form. Di JSX dipasang lewat onClick, onChange, onSubmit.',a:'Pembeli mengangkat tangan memanggil pelayan.'},
 {t:'Event handler',re:'\\b(onClick|onChange|onSubmit)\\b',cs:1,d:'Fungsi yang dijalankan saat event terjadi. Tulis onClick={hapus}, bukan onClick={hapus()} yang langsung berjalan saat render.',a:'Pelayan yang ditugaskan menanggapi panggilan itu.'},
 {t:'preventDefault',re:'\\bpreventDefault\\b',d:'Membatalkan perilaku bawaan browser, misalnya form yang memuat ulang halaman saat disubmit.',a:'"Jangan bereskan meja dulu, saya belum selesai."'},
 {t:'Controlled input',re:'\\bcontrolled input\\b',d:'Input yang nilainya diambil dari state (value={nama}) dan setiap perubahan disimpan lewat onChange. State menjadi satu-satunya sumber kebenaran.',a:'Catatan pesanan yang selalu disalin ke papan dapur.'},
 {t:'useState',re:'\\buseState\\b',d:'Hook untuk membuat state: const [nilai, setNilai] = useState(awal). Memanggil setNilai memicu render ulang.',a:'Papan tulis kecil di meja yang isinya bisa dihapus dan ditulis ulang.'},
 {t:'useEffect',re:'\\buseEffect\\b',d:'Hook untuk menjalankan efek samping setelah render, misalnya mengambil data dari API. Waktu berjalannya diatur dependency array.',a:'Tugas yang dikerjakan setelah meja selesai ditata, misalnya memesan bahan.'},
 {t:'Dependency array',re:'\\bdependency array\\b',d:'Argumen kedua useEffect. [] = sekali setelah render pertama; [id] = setiap id berubah; tidak ditulis = setiap render.',a:'Daftar alasan untuk memesan bahan lagi.'},
 {t:'Cleanup',re:'\\bcleanup\\b',d:'Fungsi yang dikembalikan dari useEffect. Dijalankan sebelum efek berikutnya dan saat komponen dilepas, misalnya untuk membatalkan fetch.',a:'Membereskan sisa pekerjaan sebelum tugas baru dimulai.'},
 {t:'async / await',re:'\\b(async|await)\\b',d:'Cara menulis kode yang menunggu Promise agar terbaca berurutan. await hanya boleh di dalam fungsi async.',a:'Menunggu pesanan matang sebelum mengantarnya.'},
 {t:'Promise',re:'\\bPromise\\b',d:'Objek yang mewakili hasil yang baru tersedia nanti: berhasil (resolve) atau gagal (reject).',a:'Nomor antrean: makananmu belum ada, tapi pasti dikabari.'},
 {t:'Loading state',re:'\\bloading\\b',d:'State yang menandai request sedang berjalan, dipakai untuk menampilkan "Memuat…" dan mematikan tombol agar tidak diklik dua kali.',a:'Lampu "sedang dimasak" di atas meja.'},

 {g:'React Router',t:'React Router',re:'\\bReact Router\\b',d:'Library routing untuk React: memetakan URL ke komponen tanpa memuat ulang halaman. Versi 7 diimpor dari react-router, versi 6 dari react-router-dom.',a:'Petunjuk arah di dalam satu gedung restoran.'},
 {t:'SPA',re:'\\b(SPA|single-page application|single-page)\\b',d:'Single-page application: server mengirim satu index.html, lalu JavaScript mengganti isi halaman saat pengguna berpindah menu.',a:'Satu ruang makan yang dekorasinya diganti, bukan pindah gedung.'},
 {t:'Multi-page',re:'\\bmulti-page\\b',d:'Setiap pindah halaman meminta HTML baru ke server dan memuat ulang semua JavaScript, sehingga state di memori hilang.',a:'Pindah ke gedung lain setiap ganti hidangan.'},
 {t:'BrowserRouter',re:'\\bBrowserRouter\\b',cs:1,d:'Komponen pembungkus aplikasi yang membaca URL dari address bar dan memakai History API browser.',a:'Penunjuk arah utama di pintu masuk.'},
 {t:'Link / NavLink',re:'\\b(NavLink|Link)\\b',cs:1,d:'Pengganti <a href> untuk alamat di dalam aplikasi. Berpindah halaman tanpa reload. NavLink menambah kelas active saat URL cocok.',a:'Pintu antar ruangan yang tidak menyuruhmu keluar gedung.'},
 {t:'useParams',re:'\\b(useParams|parameter)\\b',d:'Hook untuk membaca bagian dinamis URL seperti :id di /produk/:id. Nilainya selalu string.',a:'Nomor meja yang tertulis di pesanan.'},
 {t:'Query string',re:'\\b(query string|useSearchParams)\\b',d:'Bagian URL setelah tanda tanya, misalnya ?cari=buku. Dibaca dan diubah dengan useSearchParams.',a:'Catatan tambahan: "tanpa bawang".'},
 {t:'Outlet / rute bersarang',re:'\\b(Outlet|rute bersarang|nested route)\\b',d:'Route di dalam route. Layout parent menaruh <Outlet /> sebagai tempat child route dirender.',a:'Ruang VIP di dalam restoran; dekorasi luar tetap, isi ruangannya berganti.'},
 {t:'useNavigate',re:'\\buseNavigate\\b',d:'Hook yang memberi fungsi navigate untuk berpindah halaman dari kode, misalnya setelah form berhasil disimpan.',a:'Pelayan yang mengantarmu ke ruangan lain tanpa kamu cari sendiri.'},
 {t:'History API',re:'\\bHistory API\\b',d:'Fitur browser untuk mengubah URL dan riwayat (tombol Back) tanpa memuat ulang halaman. Dipakai router di belakang layar.',a:'Buku tamu yang mencatat ruangan mana saja yang sudah kamu datangi.'},

 {g:'Tailwind CSS',t:'Tailwind CSS',re:'\\bTailwind\\b',d:'Framework CSS utility-first: gaya disusun dari kelas kecil seperti p-4, flex, dan bg-sky-500 langsung di className.',a:'Rak bumbu siap pakai; tinggal ambil takaran yang perlu.'},
 {t:'Utility class',re:'\\b(utility-first|utility class|utility)\\b',d:'Kelas CSS yang mengatur satu hal saja, misalnya p-4 hanya padding. Banyak kelas digabung untuk membentuk tampilan.',a:'Satu sendok satu bumbu.'},
 {t:'Breakpoint',re:'\\bbreakpoint\\b',d:'Lebar layar tempat gaya mulai berubah. Tailwind: sm 640px, md 768px, lg 1024px, xl 1280px.',a:'Ukuran meja yang menentukan cara penyajian.'},
 {t:'Mobile-first',re:'\\bmobile-first\\b',d:'Kelas tanpa awalan berlaku di semua ukuran; awalan seperti md: menambah atau menimpa gaya mulai lebar tertentu ke atas.',a:'Siapkan porsi kecil dulu, tambah lauk untuk meja besar.'},
 {t:'Variant (hover:, md:)',re:'\\b(awalan keadaan|awalan breakpoint|variant)\\b',d:'Awalan di depan kelas yang membuatnya berlaku pada kondisi tertentu: hover:, focus:, disabled:, md:.',a:'Bumbu tambahan yang hanya dipakai kalau diminta.'}
];
{let g='';ISTILAH.forEach(x=>{g=x.g||g;x.g=g;x.rx=new RegExp(x.re,x.cs?'':'i');x.id='ist-'+x.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')})}
const istilahBy=t=>ISTILAH.find(x=>x.t===t);

/* ---------- kamus ---------- */
function renderKamus(){
 const q=$('#cariIstilah').value.trim().toLowerCase();
 const hit=ISTILAH.filter(x=>!q||(x.t+' '+x.d+' '+x.a).toLowerCase().includes(q));
 const groups=[...new Set(hit.map(x=>x.g))];
 $('#kamus').innerHTML=hit.length?groups.map(g=>`<div class="kgroup"><h3>${esc(g)}</h3><div class="klist">${hit.filter(x=>x.g===g).map(x=>`<div class="kitem" id="${x.id}"><h4>${esc(x.t)}</h4><p>${esc(x.d)}</p><p class="ib">Ibarat: ${esc(x.a)}</p></div>`).join('')}</div></div>`).join(''):`<p class="muted">Tidak ada istilah yang cocok dengan "${esc(q)}". Coba kata lain, misalnya request atau komponen.</p>`;
}
$('#cariIstilah').addEventListener('input',renderKamus);
renderKamus();

/* ---------- tandai istilah di teks ---------- */
const SKIP='code,pre,button,a,label,input,textarea,select,h1,h2,h3,h4,.ist,.edge,.mono,.pj-mock,.pj-ket,summary';
function tandai(box){
 const used=new Set(),nodes=[];
 const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest(SKIP)||!n.nodeValue.trim()?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
 while(w.nextNode())nodes.push(w.currentNode);
 for(let node of nodes){
  while(node){
   let best=null;
   for(const x of ISTILAH){if(used.has(x.t))continue;const m=x.rx.exec(node.nodeValue);if(m&&(!best||m.index<best.m.index||(m.index===best.m.index&&m[0].length>best.m[0].length)))best={x,m}}
   if(!best)break;
   used.add(best.x.t);
   const after=node.splitText(best.m.index);node=after.splitText(best.m[0].length);
   const s=document.createElement('span');s.className='ist';s.tabIndex=0;s.dataset.ist=best.x.t;s.textContent=after.nodeValue;after.replaceWith(s);
  }
 }
}
$$('.mhead p:not(.wk), .stop').forEach(tandai);
// stasiun di jalur atas juga punya keterangan
const stasiun={client:'Client / Frontend',mw:'Middleware',route:'Route / Routing',ctrl:'Controller / Handler',prisma:'Prisma',db:'PostgreSQL',res:'Response'};
$$('#pipe .st').forEach(el=>{el.dataset.ist=stasiun[el.dataset.s]});

/* ---------- tooltip ---------- */
const tip=document.createElement('div');tip.id='tip';tip.setAttribute('role','tooltip');tip.hidden=true;document.body.appendChild(tip);
function showTip(el){
 const x=istilahBy(el.dataset.ist);if(!x)return;
 tip.innerHTML=`<b>${esc(x.t)}</b>${esc(x.d)}<i>Ibarat: ${esc(x.a)}</i>`;tip.hidden=false;
 const r=el.getBoundingClientRect(),tw=tip.offsetWidth,th=tip.offsetHeight;
 const left=Math.min(Math.max(r.left,8),innerWidth-tw-8);
 const top=r.bottom+8+th>innerHeight?r.top-th-8:r.bottom+8;
 tip.style.left=left+'px';tip.style.top=top+'px';
}
const hideTip=()=>{tip.hidden=true};
document.addEventListener('mouseover',e=>{const el=e.target.closest('[data-ist]');el?showTip(el):hideTip()});
document.addEventListener('focusin',e=>{const el=e.target.closest('[data-ist]');el?showTip(el):hideTip()});
document.addEventListener('focusout',hideTip);
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTip()});
addEventListener('scroll',hideTip,{passive:true});

/* ---------- panel kamus di tepi kanan (seperti Edge Panel) ---------- */
const panel=$('#istilah'),tabKamus=$('#kamusTab'),isiKamus=$('#kamusIsi');
function setKamus(buka){
 panel.classList.toggle('open',buka);
 tabKamus.setAttribute('aria-expanded',buka);
 isiKamus.inert=!buka; // saat tertutup, isi panel tidak bisa difokus
 if(buka&&matchMedia('(pointer:fine)').matches)$('#cariIstilah').focus({preventScroll:true});
 if(!buka&&panel.contains(document.activeElement))tabKamus.focus();
}
function bukaIstilah(nama){ // buka panel dan sorot satu istilah
 const x=istilahBy(nama);if(!x)return;
 if($('#cariIstilah').value){$('#cariIstilah').value='';renderKamus()}
 setKamus(true);hideTip();
 const el=document.getElementById(x.id);if(!el)return;
 el.scrollIntoView({block:'start',behavior:'smooth'});
 el.classList.add('sorot');setTimeout(()=>el.classList.remove('sorot'),1600);
}
tabKamus.addEventListener('click',()=>setKamus(!panel.classList.contains('open')));
$('#kamusTutup').addEventListener('click',()=>setKamus(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('open'))setKamus(false)});
document.addEventListener('click',e=>{
 const nav=e.target.closest('[data-buka-kamus]');
 if(nav){e.preventDefault();setKamus(true);return}
 const ist=e.target.closest('.ist');
 if(ist){bukaIstilah(ist.dataset.ist);return}
 if(panel.classList.contains('open')&&!panel.contains(e.target))setKamus(false); // klik di luar panel = tutup
});
setKamus(false);
