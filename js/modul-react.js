/* modul-react.js — latihan Modul 3:
   - playground BeritaCard (data di objek R)
   - alur boot aplikasi React (array flow) */

/* ---------- react playground ---------- */
const R={berita:[{judul:'Mahasiswa TI juara lomba web nasional',label:'Prestasi'},{judul:'Jadwal UAS semester gasal dirilis',label:'Akademik'},{judul:'Workshop React untuk mahasiswa baru',label:'Acara'}],cari:'',v:'kartu',lb:true};
// warna gambar kartu: mengikuti tema (Default / Cute)
const huesDefault=['#0a95b4','#e8590c','#2450d8','#1a8f4e','#b8336a'],huesCute=['#ff6fa5','#b07fe8','#ff8f6b','#ec4f92','#f2a93b'];
const hues=()=>document.documentElement.classList.contains('cute')?huesCute:huesDefault;
function renderEd(){
 $('#edList').innerHTML=R.berita.map((b,i)=>`<div class="ed"><input data-i="${i}" data-f="judul" value="${esc(b.judul)}" aria-label="Judul berita ${i+1}"><input data-i="${i}" data-f="label" value="${esc(b.label)}" aria-label="Label berita ${i+1}"><button data-del="${i}" aria-label="Hapus berita ${i+1}">✕</button></div>`).join('')||'<p class="muted">Belum ada berita. Tekan Tambah berita.</p>';
}
function renderNews(){
 const q=R.cari.toLowerCase(),hasil=R.berita.filter(b=>b.judul.toLowerCase().includes(q));
 const n=$('#news');n.className='news'+(R.v==='baris'?' baris':'');
 n.innerHTML=hasil.length?hasil.map(b=>{const i=R.berita.indexOf(b);return `<article class="kartu"><div class="gb" style="background:${hues()[i%hues().length]}">${esc((b.judul.trim()[0]||'?').toUpperCase())}</div><div class="tx"><h4>${esc(b.judul)}</h4>${R.lb?`<span class="lb">${esc(b.label)}</span>`:''}</div></article>`}).join(''):'<p class="muted">Tidak ada berita yang cocok. Kosongkan kolom pencarian untuk melihat semuanya.</p>';
 $('#cnt').textContent=`<BeritaCard /> × ${hasil.length}`;
 $('#jsx').innerHTML='<code>'+esc(`function BeritaCard({ judul, label }) {
  return (
    <article className="${R.v}">
      <div className="gambar" />
      <h4>{judul}</h4>${R.lb?'\n      <span className="label">{label}</span>':''}
    </article>
  );
}

function App() {
  const [berita, setBerita] = useState([ /* ${R.berita.length} item */ ]);
  const [cari, setCari] = useState(${JSON.stringify(R.cari)});
  const hasil = berita.filter(b =>
    b.judul.toLowerCase().includes(cari.toLowerCase()));
  return (
    <main>
      {hasil.map((b, i) => <BeritaCard key={i} {...b} />)}
    </main>
  );
}`)+'</code>';
}
$('#edList').addEventListener('input',e=>{const t=e.target;if(t.dataset.f){R.berita[t.dataset.i][t.dataset.f]=t.value;renderNews()}});
$('#edList').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(b){R.berita.splice(+b.dataset.del,1);renderEd();renderNews()}});
$('#addNews').addEventListener('click',()=>{R.berita.push({judul:'Berita baru '+(R.berita.length+1),label:'Umum'});renderEd();renderNews()});
$('#cari').addEventListener('input',e=>{R.cari=e.target.value;renderNews()});
$('#vK').addEventListener('click',()=>{R.v='kartu';$('#vK').classList.add('on');$('#vB').classList.remove('on');renderNews()});
$('#vB').addEventListener('click',()=>{R.v='baris';$('#vB').classList.add('on');$('#vK').classList.remove('on');renderNews()});
$('#showLb').addEventListener('change',e=>{R.lb=e.target.checked;renderNews()});
renderEd();renderNews();

/* ---------- boot flow ---------- */
const flow=[
 ['index.html','Wadah root','<!-- index.html -->\n<body>\n  <div id="root"></div>\n  <script type="module" src="/src/main.jsx"><\/script>\n</body>','Browser membuka index.html. Halaman ini hanya menyediakan wadah kosong <div id="root">.'],
 ['main.jsx','Membuat root',"// src/main.jsx\nimport { createRoot } from 'react-dom/client';\nimport App from './App.jsx';\nimport './index.css';\n\ncreateRoot(document.getElementById('root'))\n  .render(<App />);",'Titik masuk JavaScript: menghubungkan React dengan wadah root lalu merender komponen App.'],
 ['<App />','Halaman utama',"// src/App.jsx\nexport default function App() {\n  return (\n    <>\n      <Header />\n      <DaftarBerita />\n    </>\n  );\n}",'Komponen utama yang menyusun isi aplikasi dari komponen-komponen yang lebih kecil.'],
 ['Komponen anak','Bagian halaman',"function Header() {\n  return <h1>Berita Kampus</h1>;\n}",'Header dan daftar berita bisa dikerjakan sebagai bagian terpisah, bahkan di berkas terpisah.'],
 ['DOM browser','Hasil akhir','<div id="root">\n  <h1>Berita Kampus</h1>\n  <article class="kartu">…</article>\n</div>','React menjalankan komponen untuk menghitung tampilan, lalu React DOM menerapkannya ke DOM browser. Di DOM, className kembali menjadi atribut class.']
];
let fI=0;
function renderFlow(){
 $('#flow').innerHTML=flow.map((f,i)=>`<button class="st ${i<=fI?'on':''}" data-fl="${i}" style="--c:var(--cy)" aria-pressed="${i===fI}"><i class="dot"></i><b>${esc(f[0])}</b><span>${esc(f[1])}</span></button>`).join('');
 $('#flowCode').innerHTML=`<code>${esc(flow[fI][2])}</code>`;$('#flowTx').textContent=flow[fI][3];
}
$('#flow').addEventListener('click',e=>{const b=e.target.closest('[data-fl]');if(b){fI=+b.dataset.fl;renderFlow()}});
renderFlow();
