/* soal-react.js — bank soal ujian akhir, bagian React & full-stack (67 soal).
   Format sama dengan soal-express.js. Asumsi: React 18 + Vite, tanpa StrictMode
   kecuali soal menyebutnya. */
const SOAL_REACT=[
 {t:'Tombol diklik satu kali. Angka yang tampil menjadi…',
  c:`function Counter() {
  const [count, setCount] = useState(0);
  function tambah() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }
  return <button onClick={tambah}>{count}</button>;
}`,
  o:['1','3','0, karena setState tidak langsung berjalan','Error, karena setState dipanggil terlalu sering'],a:0,
  x:'Selama satu render, `count` tetap bernilai 0, jadi ketiga baris sama dengan `setCount(1)`. Untuk menambah dari nilai terbaru, pakai bentuk fungsi: `setCount(c => c + 1)`.'},

 {t:'`tambah("Makan")` dipanggil dari sebuah tombol. Apa yang terlihat di layar?',
  c:`const [items, setItems] = useState(['Belajar']);

function tambah(teks) {
  items.push(teks);
  setItems(items);
}`,
  o:['Daftar langsung bertambah menjadi 2 item','Daftar tidak berubah, karena array yang dikirim ke `setItems` adalah array yang sama','Error, karena array state tidak boleh diubah','Item baru muncul dua kali'],a:1,
  x:'React membandingkan state lama dan baru dengan `Object.is`. Array-nya masih objek yang sama (hanya isinya diubah), jadi React menganggap tidak ada perubahan dan tidak me-render ulang. Buat array baru: `setItems([...items, teks])`.'},

 {t:'Apa yang terjadi saat komponen ini tampil?',
  c:`function Produk() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(setData);
  });

  return <p>{data.length} produk</p>;
}`,
  o:['Fetch berjalan sekali saat komponen pertama tampil','Fetch berjalan terus-menerus tanpa henti','Fetch tidak pernah berjalan karena tidak ada array dependensi','Error, karena `setData` ditulis tanpa tanda kurung'],a:1,
  x:'Tanpa array dependensi, effect berjalan setelah setiap render. Setiap `setData` memberi array baru, memicu render, lalu effect berjalan lagi. Tulis `useEffect(() => {...}, [])` agar hanya berjalan sekali saat komponen dipasang.'},

 {t:'`cart` berupa array kosong. Apa yang tampil?',
  c:`function Keranjang({ cart }) {
  return (
    <div>
      {cart.length && <p>{cart.length} barang di keranjang</p>}
    </div>
  );
}`,
  o:['Tidak ada apa-apa','Angka 0','Teks "0 barang di keranjang"','Teks "false"'],a:1,
  x:'`0 && …` bernilai 0, dan React menampilkan angka 0. Hanya false, null, dan undefined yang tidak ditampilkan. Tulis `cart.length > 0 && …`.'},

 {t:'`todos` berisi ["Belajar", "Makan", "Tidur"]. User mengetik "penting" di input baris Belajar, lalu Belajar dihapus dari array. Di mana tulisan "penting" sekarang?',
  c:`function TodoRow({ todo }) {
  const [catatan, setCatatan] = useState('');
  return (
    <li>
      {todo}
      <input value={catatan} onChange={e => setCatatan(e.target.value)} />
    </li>
  );
}

// di komponen induk:
{todos.map((t, i) => <TodoRow key={i} todo={t} />)}`,
  o:['Ikut hilang bersama Belajar','Pindah ke baris Makan','Pindah ke baris Tidur','Muncul di semua baris'],a:1,
  x:'Dengan key berupa indeks, baris Makan sekarang memakai key 0, yang sebelumnya milik Belajar. React memakai ulang komponen ber-key 0 beserta state-nya, jadi "penting" muncul di baris Makan. Pakai id yang stabil sebagai key.'},

 {t:'Server membalas 404 dengan body `{ "message": "Tidak ada" }`. Apa yang terjadi?',
  c:`async function muat() {
  try {
    const res = await fetch('/api/products/999');
    const data = await res.json();
    setProduk(data);
  } catch (e) {
    setError('Produk gagal dimuat');
  }
}`,
  o:['Masuk ke catch, dan pesan "Produk gagal dimuat" tampil','`produk` berisi `{ message: "Tidak ada" }` dan catch tidak dijalankan','fetch melempar error 404 yang tidak tertangkap','`res.json()` gagal karena response 404 tidak punya body'],a:1,
  x:'fetch hanya gagal (reject) jika jaringan putus atau request diblokir. Status 404 dan 500 tetap dianggap berhasil. Periksa `if (!res.ok) throw new Error(...)` sebelum memakai datanya.'},

 {t:'React berjalan di `http://localhost:5173`, Express di port 3000 tanpa middleware `cors()`. Apa yang terjadi pada request GET ini?',
  c:`fetch('http://localhost:3000/api/products')
  .then(res => res.json())
  .then(console.log);`,
  o:['Express menolak request sehingga handler-nya tidak pernah berjalan','Handler Express tetap berjalan dan membalas, tetapi browser melarang JavaScript membaca response-nya','Berhasil, karena keduanya sama-sama localhost','fetch mengembalikan response dengan status 403'],a:1,
  x:'Beda port berarti beda origin. Untuk GET sederhana, request tetap sampai ke server dan dijalankan; browser yang menolak memberikan response ke JavaScript karena tidak ada header `Access-Control-Allow-Origin`, lalu fetch gagal dengan error CORS. Pasang `app.use(cors())` di Express.'},

 {t:'User mencoba mengetik di input ini. Apa yang terjadi?',
  c:`function Form() {
  const [nama, setNama] = useState('');
  return <input value={nama} />;
}`,
  o:['Teks muncul normal','Input tidak berubah sama sekali (read-only), dan React memberi peringatan di console','Error dan halaman kosong','Teks muncul, tetapi state tidak berubah'],a:1,
  x:'Input dengan `value` dikendalikan React: yang tampil selalu nilai state. Tanpa `onChange` yang memanggil `setNama`, state tidak pernah berubah, jadi ketikan langsung dikembalikan ke "". Tambahkan `onChange={e => setNama(e.target.value)}`.'},

 {t:'Apa yang muncul di console saat user mulai mengetik?',
  c:`const [nama, setNama] = useState();
return <input value={nama} onChange={e => setNama(e.target.value)} />;`,
  o:['Tidak ada apa-apa','Peringatan: input berubah dari uncontrolled menjadi controlled','Error: value wajib diisi','Peringatan: onChange tidak dipakai'],a:1,
  x:'Nilai awal undefined membuat React menganggap input tidak dikendalikan. Begitu user mengetik, value menjadi string dan input berganti menjadi terkendali, sehingga React memberi peringatan. Beri nilai awal: `useState("")`.'},

 {t:'Apa yang terjadi saat komponen ini pertama kali tampil?',
  c:`function Daftar() {
  const [items, setItems] = useState(['a', 'b']);
  const hapus = (i) => setItems(items.filter((_, j) => j !== i));
  return items.map((it, i) => (
    <button key={i} onClick={hapus(i)}>{it}</button>
  ));
}`,
  o:['Dua tombol tampil dan menunggu diklik','`hapus` langsung dipanggil saat render, state berubah, render lagi, dan berulang sampai error "Too many re-renders"','Tombol tampil tetapi tidak bisa diklik','Item terhapus saat diklik dua kali'],a:1,
  x:'`onClick={hapus(i)}` menjalankan `hapus` saat JSX dibuat, bukan saat diklik. Karena ia mengubah state, render terjadi lagi tanpa henti. Bungkus dengan fungsi: `onClick={() => hapus(i)}`.'},

 {t:'`hapus` adalah fungsi yang menghapus item. Apa yang terjadi saat tombol diklik?',
  c:`<button onClick={() => hapus}>Hapus</button>`,
  o:['Item terhapus','Tidak terjadi apa-apa; arrow function hanya mengembalikan fungsi `hapus` tanpa memanggilnya','Error','Item terhapus dua kali'],a:1,
  x:'`() => hapus` mengembalikan fungsi itu, bukan menjalankannya. Tulis `onClick={hapus}` atau `onClick={() => hapus()}`.'},

 {t:'User mengetik lalu menekan Enter. Apa yang terjadi?',
  c:`function Cari() {
  const [q, setQ] = useState('');
  function kirim() {
    fetch('/api/products?q=' + q).then(tampilkanHasil);
  }
  return (
    <form onSubmit={kirim}>
      <input value={q} onChange={e => setQ(e.target.value)} />
      <button>Cari</button>
    </form>
  );
}`,
  o:['Hasil pencarian tampil','Browser memuat ulang halaman, sehingga state hilang dan hasil fetch tidak sempat dipakai','Tidak terjadi apa-apa','Error'],a:1,
  x:'Submit form secara bawaan membuat browser berpindah atau memuat ulang halaman. Terima event-nya dan panggil `e.preventDefault()` di awal `kirim`.'},

 {t:'`userAktif` berubah dari "Sari" menjadi "Budi". Apa yang tampil?',
  c:`function Sapa({ nama }) {
  const [teks, setTeks] = useState('Halo, ' + nama);
  return <p>{teks}</p>;
}

// di komponen induk:
<Sapa nama={userAktif} />`,
  o:['"Halo, Budi"','Tetap "Halo, Sari", karena nilai awal useState hanya dipakai pada render pertama','Kosong','Error'],a:1,
  x:'Argumen `useState` hanya dibaca sekali saat komponen dipasang. Perubahan props tidak mengubah state. Jika teks hanya turunan dari props, hitung langsung: `const teks = "Halo, " + nama`.'},

 {t:'`count` bernilai 5. Tombol diklik. Apa yang tercetak?',
  c:`function tambah() {
  setCount(count + 1);
  console.log(count);
}`,
  o:['6','5','undefined','Tidak tercetak apa-apa'],a:1,
  x:'setState tidak mengubah variabel `count` yang sedang dipakai; ia meminta render baru. Di render ini `count` tetap 5. Nilai baru baru terlihat di render berikutnya.'},

 {t:'Setelah `gantiNama()` dipanggil, isi `user` adalah…',
  c:`const [user, setUser] = useState({ nama: 'Sari', kota: 'Surabaya' });

function gantiNama() {
  setUser({ nama: 'Budi' });
}`,
  o:['`{ nama: "Budi", kota: "Surabaya" }`','`{ nama: "Budi" }`','`{ nama: "Sari", kota: "Surabaya" }`','Error'],a:1,
  x:'Setter dari `useState` mengganti seluruh nilai, tidak menggabungkan seperti `this.setState` di class component. Salin field lain: `setUser({ ...user, nama: "Budi" })`.'},

 {t:'`count` bernilai 0. Tombol diklik sekali. Angka yang tampil menjadi…',
  c:`function tambah() {
  setCount(c => c + 1);
  setCount(count + 1);
  setCount(c => c + 1);
}`,
  o:['3','2','1','0'],a:1,
  x:'Antrian diproses berurutan: `c => c + 1` mengubah 0 menjadi 1; `setCount(count + 1)` memakai `count` dari render ini (0), jadi hasilnya kembali 1; lalu `c => c + 1` menjadi 2.'},

 {t:'Di React 18, setelah tombol diklik sekali, berapa kali "render" tercetak (tidak termasuk render pertama)?',
  c:`function Tombol() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  console.log('render');
  function klik() {
    setTimeout(() => {
      setA(1);
      setB(1);
    }, 0);
  }
  return <button onClick={klik}>{a + b}</button>;
}`,
  o:['0','1','2','3'],a:1,
  x:'React 18 menggabungkan (batching) beberapa setState menjadi satu render, termasuk di dalam setTimeout dan Promise. Di React 17 ke bawah, setState di dalam setTimeout memicu dua render.'},

 {t:'Komponen induk me-render ulang 5 kali dengan `kategori` yang sama. Berapa kali "fetch" tercetak, termasuk render pertama?',
  c:`function Daftar({ kategori }) {
  const filter = { kategori };
  useEffect(() => {
    console.log('fetch');
  }, [filter]);
  // ...
}`,
  o:['1','6','5','0'],a:1,
  x:'Objek `filter` dibuat baru di setiap render, dan React membandingkan dependensi dengan `Object.is`, sehingga selalu dianggap berubah. Pakai nilai primitif sebagai dependensi: `[kategori]`.'},

 {t:'Setelah 5 detik, angka yang tampil adalah…',
  c:`function Timer() {
  const [detik, setDetik] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setDetik(detik + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <p>{detik}</p>;
}`,
  o:['5','1','0','Bertambah tak terkendali'],a:1,
  x:'Effect hanya berjalan sekali, jadi callback interval selalu melihat `detik` dari render pertama (0) dan terus menyimpan 1. Pakai bentuk fungsi: `setDetik(d => d + 1)`.'},

 {t:'Komponen `Jam` ditampilkan, disembunyikan, ditampilkan lagi, disembunyikan, lalu ditampilkan lagi (3 kali dipasang). Berapa "tik" yang tercetak setiap detik?',
  c:`function Jam() {
  useEffect(() => {
    setInterval(() => console.log('tik'), 1000);
  }, []);
  return <p>Jam</p>;
}`,
  o:['1','3','0','2'],a:1,
  x:'Tanpa cleanup, interval tetap berjalan walaupun komponennya sudah dilepas. Setiap pemasangan menambah satu interval. Kembalikan cleanup: `const id = setInterval(...); return () => clearInterval(id);`.'},

 {t:'Komponen tampil dengan `id` 1, lalu `id` berubah menjadi 2. Urutan log seluruhnya…',
  c:`useEffect(() => {
  console.log('pasang ' + id);
  return () => console.log('lepas ' + id);
}, [id]);`,
  o:['pasang 1, pasang 2','pasang 1, lepas 1, pasang 2','pasang 1, lepas 2, pasang 2','pasang 1, pasang 2, lepas 1'],a:1,
  x:'Sebelum effect berjalan dengan nilai baru, React menjalankan cleanup dari effect sebelumnya, yang masih melihat nilai lamanya (`id` 1). Setelah itu effect baru berjalan.'},

 {t:'Apa yang terjadi saat komponen pertama kali tampil?',
  c:`function Profil() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    fetch('/api/me').then(r => r.json()).then(setUser);
  }, []);
  return <h1>{user.name}</h1>;
}`,
  o:['Nama tampil setelah fetch selesai','Error "Cannot read properties of null", karena render pertama terjadi sebelum fetch selesai','Kosong sebentar, lalu nama tampil','Fetch tidak dijalankan'],a:1,
  x:'Effect berjalan SETELAH render, jadi render pertama selalu memakai nilai awal null. Tangani keadaan memuat: `if (!user) return <p>Memuat...</p>;`.'},

 {t:'Apa masalah kode ini?',
  c:`useEffect(async () => {
  const res = await fetch('/api/products');
  setData(await res.json());
}, []);`,
  o:['Tidak ada masalah','Fungsi async selalu mengembalikan Promise, padahal React mengharapkan effect mengembalikan fungsi cleanup atau tidak sama sekali; React memberi peringatan','fetch tidak boleh dipanggil di useEffect','setData tidak boleh dipanggil di dalam effect'],a:1,
  x:'React memperlakukan nilai kembalian effect sebagai cleanup. Buat fungsi async di dalamnya lalu panggil: `useEffect(() => { async function muat() {...} muat(); }, [])`.'},

 {t:'User mengklik produk 1 lalu cepat mengklik produk 2. Response produk 1 ternyata datang lebih lambat. Apa yang tampil pada akhirnya?',
  c:`function Detail({ id }) {
  const [produk, setProduk] = useState(null);
  useEffect(() => {
    fetch('/api/products/' + id).then(r => r.json()).then(setProduk);
  }, [id]);
  return <h2>{produk?.name}</h2>;
}`,
  o:['Produk 2','Produk 1, karena response yang datang terakhir menimpa state','Keduanya bergantian terus','Kosong'],a:1,
  x:'Kedua fetch tetap berjalan, dan yang selesai terakhir memanggil `setProduk`. Abaikan response lama lewat cleanup: `let batal = false; ... .then(d => { if (!batal) setProduk(d) }); return () => { batal = true };`.'},

 {t:'Apakah React masih memberi peringatan "Each child in a list should have a unique key"?',
  c:`function Item({ teks }) {
  return <li key={teks}>{teks}</li>;
}

function Daftar({ items }) {
  return <ul>{items.map(t => <Item teks={t} />)}</ul>;
}`,
  o:['Tidak, key sudah ada di `<li>`','Ya, karena key harus dipasang pada elemen yang langsung dikembalikan `map`, yaitu `<Item key={t} ...>`','Tidak, karena teksnya sudah unik','Ya, karena `<li>` tidak boleh punya key'],a:1,
  x:'React membaca key dari elemen di dalam array. Array di sini berisi elemen `<Item>`, jadi key harus ada di situ. Key di `<li>` di dalam komponen tidak terlihat oleh daftar induk.'},

 {t:'Apa yang terjadi?',
  c:`const user = { nama: 'Sari', umur: 20 };
return <p>{user}</p>;`,
  o:['Tampil `[object Object]`','Error: Objects are not valid as a React child','Tampil "Sari 20"','Tidak tampil apa-apa'],a:1,
  x:'React tidak tahu cara menampilkan objek biasa. Tampilkan field-nya, misalnya `{user.nama}`, atau `JSON.stringify(user)` untuk debugging.'},

 {t:'Apa yang tampil?',
  c:`const tags = ['js', 'css', 'react'];
return <p>{tags}</p>;`,
  o:['`js,css,react`','`jscssreact`','Error: array tidak boleh dirender','`["js","css","react"]`'],a:1,
  x:'React merender array dengan menampilkan setiap elemennya berurutan tanpa pemisah. Untuk memberi pemisah, pakai `tags.join(", ")`.'},

 {t:'Dalam mode development (Vite), apa yang terjadi?',
  c:`function Judul(props) {
  props.teks = props.teks.toUpperCase();
  return <h1>{props.teks}</h1>;
}`,
  o:['Judul tampil huruf besar','TypeError, karena objek props dibekukan (read-only)','Judul tampil seperti semula','Peringatan saja, judul tetap huruf besar'],a:1,
  x:'React membekukan objek props di development, dan modul ES berjalan dalam strict mode, sehingga mengubahnya melempar error. Props hanya untuk dibaca; buat variabel baru: `const teks = props.teks.toUpperCase();`.'},

 {t:'Apa yang tampil?',
  c:`function Kartu({ judul }) {
  return <div className="kartu"><h3>{judul}</h3></div>;
}

<Kartu judul="Promo">
  <p>Diskon 50%</p>
</Kartu>`,
  o:['Judul "Promo" dan teks "Diskon 50%"','Hanya judul "Promo"; isi di antara tag dikirim sebagai `children` tetapi tidak dirender','Hanya "Diskon 50%"','Error'],a:1,
  x:'Isi di antara tag pembuka dan penutup menjadi prop `children`. Komponen harus menampilkannya sendiri: `function Kartu({ judul, children })` lalu `{children}`.'},

 {t:'Apa yang tampil?',
  c:`function beritaCard() {
  return <div>Berita</div>;
}

export default function App() {
  return <beritaCard />;
}`,
  o:['"Berita"','Tidak ada teks; React menganggap `<beritaCard>` sebagai tag HTML biasa dan memberi peringatan','Error sintaks','"beritaCard"'],a:1,
  x:'JSX memperlakukan nama berhuruf kecil sebagai elemen HTML. Nama komponen harus diawali huruf besar: `BeritaCard`.'},

 {t:'Di React 18, apa yang tampil saat `<Kartu />` dirender?',
  c:`const Kartu = () => {
  <div>Halo</div>;
};`,
  o:['"Halo"','Tidak tampil apa-apa, karena fungsi tidak mengembalikan JSX (tanpa return)','Error "Nothing was returned from render"','"undefined"'],a:1,
  x:'Dengan kurung kurawal, arrow function butuh `return`. Tanpa itu hasilnya undefined; sejak React 18 itu tidak lagi error, hanya tidak menampilkan apa pun. Tulis `() => <div>Halo</div>` atau tambahkan `return`.'},

 {t:'Bagaimana cara memberi key pada setiap pasangan dt dan dd ini?',
  c:`{items.map(it => (
  <>
    <dt>{it.nama}</dt>
    <dd>{it.arti}</dd>
  </>
))}`,
  o:['Tulis `<key={it.id}>`','Ganti `<>` dengan `<Fragment key={it.id}>`','Pasang key di `<dt>` saja','Fragment tidak butuh key'],a:1,
  x:'Sintaks pendek `<>` tidak bisa menerima atribut. Untuk daftar, pakai bentuk lengkap `<Fragment key={...}>` yang di-import dari "react".'},

 {t:'`login` berubah dari false menjadi true. Apa yang terjadi?',
  c:`function Profil({ login }) {
  if (!login) return <p>Silakan login</p>;
  const [nama, setNama] = useState('');
  // ...
}`,
  o:['Berjalan normal','Error: jumlah hook berbeda dari render sebelumnya ("Rendered more hooks than during the previous render")','Peringatan saja','State nama hilang'],a:1,
  x:'React mengenali hook dari urutan pemanggilannya. Return lebih awal membuat useState kadang dipanggil, kadang tidak. Panggil semua hook di bagian atas, sebelum kondisi apa pun.'},

 {t:'Apa yang terjadi saat tombol diklik?',
  c:`function Tombol() {
  function klik() {
    const [n, setN] = useState(0);
    setN(n + 1);
  }
  return <button onClick={klik}>Tambah</button>;
}`,
  o:['n bertambah','Error "Invalid hook call", karena hook hanya boleh dipanggil di level atas komponen','Tidak terjadi apa-apa','Peringatan saja'],a:1,
  x:'Hook harus dipanggil saat komponen di-render, di level paling atas fungsinya. Pindahkan `useState` keluar dari `klik`.'},

 {t:'User mengetik "kopi" di Filter. Apa yang tampil di Hasil?',
  c:`function Filter() {
  const [q, setQ] = useState('');
  return <input value={q} onChange={e => setQ(e.target.value)} />;
}

function Hasil() {
  const [q] = useState('');
  return <p>Mencari: {q}</p>;
}

function App() {
  return <><Filter /><Hasil /></>;
}`,
  o:['"Mencari: kopi"','"Mencari: " (kosong), karena tiap komponen punya state sendiri','Error','"Mencari: undefined"'],a:1,
  x:'State tidak dibagi antar komponen walaupun namanya sama. Angkat state ke induk (`App`), lalu kirim nilai dan setter-nya lewat props ke kedua komponen.'},

 {t:'Tombol diklik 3 kali. Apa yang tampil?',
  c:`function Klik() {
  const jumlah = useRef(0);
  return (
    <button onClick={() => { jumlah.current++; }}>
      Diklik {jumlah.current} kali
    </button>
  );
}`,
  o:['"Diklik 3 kali"','"Diklik 0 kali", karena mengubah ref tidak memicu render ulang','Error','"Diklik 1 kali"'],a:1,
  x:'`useRef` menyimpan nilai yang bertahan antar render, tetapi mengubahnya tidak memicu render. Nilainya memang 3, hanya tidak ditampilkan. Pakai `useState` untuk nilai yang perlu tampil.'},

 {t:'Apa yang terjadi?',
  c:`// BeritaCard.jsx
export function BeritaCard() { return <div>Berita</div>; }

// App.jsx
import BeritaCard from './BeritaCard';
export default function App() { return <BeritaCard />; }`,
  o:['Berjalan normal','Error: BeritaCard.jsx tidak punya default export','Tampil kosong','Peringatan saja'],a:1,
  x:'File itu hanya punya named export, sedangkan import tanpa kurung kurawal mencari default export. Modul gagal dimuat dengan pesan "does not provide an export named default". Tulis `import { BeritaCard } from "./BeritaCard"`.'},

 {t:'Apa yang terjadi?',
  c:`<p style="color: red">Peringatan</p>`,
  o:['Teks berwarna merah','Error: prop style harus berupa objek, bukan string','Teks biasa tanpa warna','Peringatan saja, teks tetap merah'],a:1,
  x:'Di JSX, `style` menerima objek JavaScript dengan nama properti camelCase: `style={{ color: "red" }}`.'},

 {t:'Nilai CSS yang benar-benar diterapkan adalah…',
  c:`<div style={{ marginTop: 20, lineHeight: 2, zIndex: 3 }} />`,
  o:['margin-top: 20; line-height: 2; z-index: 3 (margin diabaikan karena tanpa satuan)','margin-top: 20px; line-height: 2; z-index: 3','margin-top: 20px; line-height: 2px; z-index: 3px','Semuanya diabaikan'],a:1,
  x:'React menambahkan "px" otomatis pada angka, kecuali untuk properti tanpa satuan seperti `lineHeight`, `zIndex`, `opacity`, dan `flex`.'},

 {t:'Apa yang terjadi saat tombol diklik?',
  c:`<button onclick={simpan}>Simpan</button>`,
  o:['`simpan` dipanggil','Tidak terjadi apa-apa; React hanya mengenal `onClick` (camelCase) dan memberi peringatan','Error saat render','`simpan` dipanggil dua kali'],a:1,
  x:'Event di JSX ditulis camelCase: `onClick`, `onChange`, `onSubmit`. `onclick` dianggap properti yang tidak valid dan diabaikan.'},

 {t:'Apa yang tampil?',
  c:`function Harga({ nilai }) {
  return <p>{nilai + 1000}</p>;
}

<Harga nilai="5000" />`,
  o:['6000','50001000','NaN','Error'],a:1,
  x:'Atribut dengan tanda kutip selalu string. Untuk mengirim angka, pakai kurung kurawal: `<Harga nilai={5000} />`.'},

 {t:'Nilai `base` di browser adalah…',
  c:`// .env
API_URL=http://localhost:3000

// src/api.js
const base = import.meta.env.API_URL;`,
  o:['"http://localhost:3000"','undefined, karena Vite hanya meneruskan variabel berawalan `VITE_` ke kode client','Error saat build','String kosong'],a:1,
  x:'Agar rahasia server tidak bocor ke browser, Vite hanya mengekspos variabel yang diawali `VITE_`. Ganti menjadi `VITE_API_URL`, baca `import.meta.env.VITE_API_URL`, lalu restart dev server.'},

 {t:'Apa yang terjadi saat aplikasi dibuka?',
  c:`<!-- index.html -->
<div id="app"></div>

// src/main.jsx
createRoot(document.getElementById('root')).render(<App />);`,
  o:['App tampil di div#app','Error "Target container is not a DOM element", dan halaman kosong','App tampil langsung di body','Peringatan saja'],a:1,
  x:'`getElementById("root")` mengembalikan null karena id-nya "app". createRoot butuh elemen DOM yang benar. Samakan id di index.html dan main.jsx.'},

 {t:'React (Vite) berjalan di port 5173 dan Express di port 3000, tanpa proxy. Ke mana request ini dikirim?',
  c:`fetch('/api/products');`,
  o:['Ke Express di port 3000','Ke server Vite di port 5173, yang tidak punya route API itu','Ke kedua server','Ditolak browser karena CORS'],a:1,
  x:'URL relatif diselesaikan terhadap origin halaman, yaitu 5173. Tulis URL lengkap ke port 3000 (dengan CORS di Express), atau atur `server.proxy` di vite.config agar `/api` diteruskan ke 3000.'},

 {t:'Apa yang diterima server sebagai body?',
  c:`fetch('/api/products', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: { name: 'Kopi', price: 15000 },
});`,
  o:['`{"name":"Kopi","price":15000}`','Teks `[object Object]`, sehingga `express.json()` gagal mem-parse dan membalas 400','Body kosong','fetch melempar error sebelum mengirim'],a:1,
  x:'fetch tidak mengubah objek menjadi JSON; objek diubah menjadi string "[object Object]". Karena header-nya JSON, parser di server gagal. Tulis `body: JSON.stringify({...})`.'},

 {t:'Apa yang terjadi di baris terakhir?',
  c:`const res = await fetch('/api/products');
console.log(await res.json());
const data = await res.json();`,
  o:['`data` berisi data yang sama','TypeError: body sudah dibaca ("body stream already read")','`data` bernilai undefined','`data` berisi array kosong'],a:1,
  x:'Body response hanya bisa dibaca sekali. Simpan hasil pertama ke variabel lalu pakai ulang.'},

 {t:'Apa yang terjadi saat `muat()` dipanggil?',
  c:`async function muat() {
  const data = fetch('/api/products').json();
  setProduk(data);
}`,
  o:['Berjalan normal','TypeError: `fetch(...).json` is not a function','`produk` berisi Promise','Error CORS'],a:1,
  x:'fetch mengembalikan Promise, dan Promise tidak punya method `json`. Tunggu dulu response-nya: `const res = await fetch(...); const data = await res.json();`.'},

 {t:'User mengklik tombol "Batal". Apa yang terjadi?',
  c:`<form onSubmit={simpan}>
  <input name="judul" />
  <button onClick={() => setTerbuka(false)}>Batal</button>
  <button type="submit">Simpan</button>
</form>`,
  o:['Form ditutup saja','Form ditutup DAN ikut ter-submit, karena tombol di dalam form bawaannya bertipe submit','Tidak terjadi apa-apa','Error'],a:1,
  x:'Tombol tanpa atribut `type` di dalam form adalah tombol submit. Beri `type="button"` pada tombol yang bukan untuk mengirim form.'},

 {t:'Tombol diklik. Apa yang terjadi pada todo id 1?',
  c:`const [todos, setTodos] = useState([{ id: 1, teks: 'Belajar' }]);

function hapus(e) {
  const id = e.target.dataset.id;
  setTodos(todos.filter(t => t.id !== id));
}

<button data-id={1} onClick={hapus}>Hapus</button>`,
  o:['Terhapus','Tidak terhapus, karena `dataset.id` berupa string "1" sedangkan `t.id` angka 1','Semua todo terhapus','Error'],a:1,
  x:'Atribut DOM selalu disimpan sebagai string. "1" !== 1, jadi filter mempertahankan semuanya. Ubah dengan `Number(...)`, atau kirim id lewat closure: `onClick={() => hapus(t.id)}`.'},

 {t:'User mengubah input menjadi 3. Apa yang tampil di Total?',
  c:`const [qty, setQty] = useState(1);

<input type="number" value={qty} onChange={e => setQty(e.target.value)} />
<p>Total: {qty + 1}</p>`,
  o:['4','31','NaN','3'],a:1,
  x:'`e.target.value` selalu string, bahkan untuk input number. "3" + 1 = "31". Simpan sebagai angka: `setQty(Number(e.target.value))` atau `e.target.valueAsNumber`.'},

 {t:'Mengapa mengetik di input terasa sangat lambat?',
  c:`function Laporan() {
  const [data, setData] = useState(hitungBerat()); // butuh 200 ms
  const [q, setQ] = useState('');
  // ...input yang mengubah q di setiap ketikan
}`,
  o:['Karena useState memang lambat','Karena `hitungBerat()` tetap dijalankan di setiap render walaupun hasilnya hanya dipakai sekali','Karena input tidak boleh mengubah state','Karena React membatasi jumlah render'],a:1,
  x:'Argumen dievaluasi setiap kali fungsi komponen berjalan, walaupun React hanya memakai nilainya di render pertama. Berikan fungsinya: `useState(() => hitungBerat())` atau `useState(hitungBerat)`.'},

 {t:'Sebelumnya `todos` disimpan dengan `localStorage.setItem("todos", JSON.stringify(todos))`. Saat halaman dibuka lagi, apa yang terjadi?',
  c:`const [todos, setTodos] = useState(
  localStorage.getItem('todos') || []
);

// ...
{todos.map(t => <li key={t.id}>{t.teks}</li>)}`,
  o:['Daftar tampil seperti sebelumnya','Error "todos.map is not a function", karena `getItem` mengembalikan string','Daftar kosong','Error JSON'],a:1,
  x:'localStorage hanya menyimpan string. Ubah kembali menjadi array: `JSON.parse(localStorage.getItem("todos")) || []`.'},

 {t:'Tombol diklik 3 kali. Berapa kali "Header render" tercetak, termasuk render pertama?',
  c:`function Header() {
  console.log('Header render');
  return <h1>Toko</h1>;
}

function App() {
  const [n, setN] = useState(0);
  return <>
    <Header />
    <button onClick={() => setN(n + 1)}>{n}</button>
  </>;
}`,
  o:['1, karena Header tidak punya props','4, karena komponen anak ikut di-render ulang setiap kali induknya di-render','3','0'],a:1,
  x:'Secara bawaan, saat induk di-render ulang, semua anaknya ikut di-render ulang walaupun props-nya sama. Ini biasanya murah. Jika memang mahal, bungkus dengan `React.memo`.'},

 {t:'`Form` menyimpan isi input di useState. User mengisi input, lalu menekan Toggle dua kali (sembunyikan, lalu tampilkan). Isi inputnya…',
  c:`function App() {
  const [tampil, setTampil] = useState(true);
  return <>
    <button onClick={() => setTampil(!tampil)}>Toggle</button>
    {tampil && <Form />}
  </>;
}`,
  o:['Masih ada','Hilang, karena Form dilepas dan state-nya ikut dibuang; saat tampil lagi, Form mulai dari awal','Tergantung browser','Muncul dua kali'],a:1,
  x:'Komponen yang dilepas dari pohon kehilangan state-nya. Jika isinya harus bertahan, simpan state di induk, atau sembunyikan dengan CSS alih-alih berhenti merender.'},

 {t:'`Penghitung` menyimpan angka di useState. Di Mode A angkanya dinaikkan menjadi 5, lalu mode diganti ke B. Angka di Mode B…',
  c:`function App() {
  const [mode, setMode] = useState('a');
  return mode === 'a'
    ? <Penghitung label="Mode A" />
    : <Penghitung label="Mode B" />;
}`,
  o:['0, karena itu komponen yang berbeda','5, karena komponen bertipe sama di posisi yang sama dianggap komponen yang sama sehingga state-nya dipertahankan','Error','undefined'],a:1,
  x:'React mengenali komponen dari tipe dan posisinya di pohon, bukan dari baris kode JSX-nya. Beri key berbeda (`key="a"` dan `key="b"`) jika ingin state-nya terpisah.'},

 {t:'User mengklik tombol Hapus. Fungsi apa yang dipanggil?',
  c:`<div className="kartu" onClick={() => bukaDetail(id)}>
  <h3>{judul}</h3>
  <button onClick={() => hapus(id)}>Hapus</button>
</div>`,
  o:['Hanya `hapus`','`hapus`, lalu `bukaDetail`, karena event klik merambat ke elemen induk','Hanya `bukaDetail`','`bukaDetail`, lalu `hapus`'],a:1,
  x:'Event klik merambat (bubbling) dari tombol ke div. Hentikan dengan `e.stopPropagation()` di handler tombol.'},

 {t:'`items` berisi 3 data. Apa yang tampil?',
  c:`<ul>
  {items.map(it => {
    <li key={it.id}>{it.nama}</li>
  })}
</ul>`,
  o:['3 item','`<ul>` kosong, karena callback dengan kurung kurawal tanpa return mengembalikan undefined','Error','1 item'],a:1,
  x:'Dengan kurung kurawal, arrow function butuh `return`. Pakai kurung biasa untuk mengembalikan JSX langsung: `items.map(it => (<li ...>...</li>))`.'},

 {t:'Kode mana yang benar untuk membalik status `done` satu todo di state?',
  c:`// Versi 1
setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));

// Versi 2
setTodos(todos.map(t => { if (t.id === id) t.done = !t.done; return t; }));`,
  o:['Keduanya sama-sama benar','Versi 1; Versi 2 mengubah objek state lama secara langsung','Versi 2; Versi 1 membuat salinan yang tidak perlu','Keduanya salah'],a:1,
  x:'Versi 2 memang membuat array baru, tetapi objek todo di dalamnya adalah objek lama yang diubah langsung. Komponen yang membandingkan objek (misalnya dengan `React.memo`) tidak melihat perubahan, dan nilai lama ikut berubah. Versi 1 membuat objek baru untuk todo yang berubah.'},

 {t:'Apa yang terjadi?',
  c:`return (
  <div>
    {if (login) { <p>Halo</p> }}
  </div>
);`,
  o:['"Halo" tampil saat login','Error sintaks, karena di dalam `{}` JSX hanya boleh ekspresi, bukan pernyataan `if`','Tidak tampil apa-apa','Peringatan saja'],a:1,
  x:'Kurung kurawal di JSX menerima ekspresi yang menghasilkan nilai, sedangkan `if` adalah pernyataan. Pakai `{login && <p>Halo</p>}` atau ternary `{login ? ... : ...}`.'},

 {t:'Apa yang tampil di layar?',
  c:`const komentar = '<b>Mantap</b>';
return <p>{komentar}</p>;`,
  o:['"Mantap" dalam huruf tebal','Teks apa adanya: `<b>Mantap</b>`','Error','Kosong'],a:1,
  x:'React selalu menampilkan string sebagai teks, sehingga tag di dalamnya tidak dijalankan. Ini melindungi dari XSS. Menyisipkan HTML hanya bisa lewat `dangerouslySetInnerHTML`, dan itu berbahaya untuk input user.'},

 {t:'Dalam mode development (`npm run dev`), berapa kali "effect jalan" tercetak saat halaman dibuka?',
  c:`// main.jsx
createRoot(root).render(<StrictMode><App /></StrictMode>);

// App.jsx
useEffect(() => {
  console.log('effect jalan');
}, []);`,
  o:['1','2, karena StrictMode sengaja memasang, melepas, lalu memasang ulang komponen untuk menguji cleanup','0','Tak terbatas'],a:1,
  x:'Di development, StrictMode menjalankan effect, cleanup, lalu effect lagi untuk membantu menemukan effect yang cleanup-nya salah. Di build production, effect hanya berjalan sekali.'},

 {t:'Di proyek Vite + React, kamu menulis komponen berisi JSX di file `Kartu.js` (bukan .jsx). Apa yang terjadi?',
  o:['Berjalan normal','Error parsing, karena Vite secara bawaan hanya mengubah JSX di file .jsx atau .tsx','Peringatan saja','JSX tampil sebagai teks'],a:1,
  x:'Vite memakai ekstensi file untuk menentukan cara memproses kode. Ganti nama menjadi `Kartu.jsx`.'},

 {t:'`App` juga merender `<h3>` di luar Kartu. Judul mana yang berwarna merah?',
  c:`// Kartu.jsx
import './Kartu.css'; // berisi: h3 { color: red; }`,
  o:['Hanya h3 di dalam Kartu','Semua h3 di halaman, karena CSS yang di-import tetap berlaku global','Tidak ada','Hanya h3 di App'],a:1,
  x:'Import file CSS biasa hanya memasukkan CSS ke halaman; tidak ada pembatasan ke komponen. Pakai nama kelas yang spesifik atau CSS Modules (`Kartu.module.css`).'},

 {t:'Apa yang terjadi?',
  c:`function Hitung() {
  const [n, setN] = useState(0);
  setN(n + 1);
  return <p>{n}</p>;
}`,
  o:['Tampil 1','Error "Too many re-renders", karena setState di badan render memicu render tanpa henti','Tampil 0','Bertambah setiap detik'],a:1,
  x:'Setiap render memanggil `setN`, yang menjadwalkan render baru, dan seterusnya. Perubahan state harus terjadi di event handler atau effect.'},

 {t:'Apa yang terjadi di client?',
  c:`// server
app.post('/api/products', (req, res) => {
  products.push(req.body);
  res.status(201).end();
});

// client
const res = await fetch('/api/products', { method: 'POST', headers, body });
const data = await res.json();`,
  o:['`data` bernilai null','SyntaxError "Unexpected end of JSON input", karena body response kosong','`data` bernilai `{}`','Berhasil tanpa masalah'],a:1,
  x:'`res.json()` mencoba mem-parse body kosong sebagai JSON dan gagal. Kirim data dari server (`res.status(201).json(baru)`), atau jangan panggil `res.json()` jika body memang kosong.'},

 {t:'Tombol diklik. Apakah fallback "Terjadi kesalahan" tampil?',
  c:`<ErrorBoundary fallback={<p>Terjadi kesalahan</p>}>
  <button onClick={() => { throw new Error('gagal'); }}>Klik</button>
</ErrorBoundary>`,
  o:['Ya','Tidak; error boundary hanya menangkap error saat render, bukan di event handler','Ya, tetapi hanya di production','Halaman langsung kosong'],a:1,
  x:'Error di event handler terjadi di luar proses render, jadi tidak ditangkap error boundary. Tangani dengan try/catch di handler, lalu simpan pesan error ke state untuk ditampilkan.'},

 {t:'Komponen induk mengganti prop `nama` dari "Sari" menjadi "Budi". Apa isi input setelahnya?',
  c:`function FormNama({ nama }) {
  return <input defaultValue={nama} />;
}`,
  o:['"Budi"','Tetap "Sari", karena `defaultValue` hanya dipakai saat input pertama kali dibuat','Kosong','Error'],a:1,
  x:'Input dengan `defaultValue` tidak dikendalikan React; nilai awal hanya dipasang sekali. Pakai `value` dan `onChange`, atau beri `key={nama}` agar input dibuat ulang.'}
];
