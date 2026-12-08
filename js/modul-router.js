/* modul-router.js — latihan Modul 5 (React Router): browser mini.
   - RT_LINES: isi App.jsx yang ditampilkan; k = kunci route untuk disorot saat cocok
   - cocokkan(): meniru cara <Routes> memilih route dari pathname
   - Daftar produk diambil dari server simulator (S di simulator.js), jadi sama dengan tabel di atas
   - Mengetik alamat di address bar = memuat ulang seluruh halaman (state hilang),
     klik <Link> = ganti komponen saja (state tetap). Mode <a href> menunjukkan bedanya. */

const RT_LINES=[
 ['<Routes>'],
 ['  <Route path="/" element={<Beranda />} />','home'],
 ['  <Route path="/produk" element={<DaftarProduk />} />','list'],
 ['  <Route path="/produk/:id" element={<DetailProduk />} />','detail'],
 ['  <Route path="/dashboard" element={<DashboardLayout />}>','dash'],
 ['    <Route index element={<Ringkasan />} />','dashIndex'],
 ['    <Route path="profil" element={<Profil />} />','dashProfil'],
 ['  </Route>','dash'],
 ['  <Route path="*" element={<TidakDitemukan />} />','nf'],
 ['</Routes>']
];
const RT={hist:['/'],i:0,cart:0,useA:false};

function rtSplit(url){const [p,q]=url.split('?');let path=('/'+(p||'').replace(/^\/+/,'')).replace(/\/+$/,'')||'/';return{path,qs:q||'',sp:new URLSearchParams(q||'')}}
function cocokkan(path){
 if(path==='/')return{keys:['home'],route:'/',params:{}};
 if(path==='/produk')return{keys:['list'],route:'/produk',params:{}};
 let m=path.match(/^\/produk\/([^/]+)$/);
 if(m)return{keys:['detail'],route:'/produk/:id',params:{id:decodeURIComponent(m[1])}};
 if(path==='/dashboard')return{keys:['dash','dashIndex'],route:'/dashboard (index)',params:{}};
 if(path==='/dashboard/profil')return{keys:['dash','dashProfil'],route:'/dashboard/profil',params:{}};
 return{keys:['nf'],route:'*',params:{'*':path.slice(1)}};
}
const rtList=()=>S.mode==='db'?S.db:S.arr;
const rtUrl=()=>RT.hist[RT.i];

/* navigasi di dalam aplikasi: push (Link/navigate) atau replace (setParams) */
function rtGo(url,{replace=false,reload=false}={}){
 if(replace)RT.hist[RT.i]=url;
 else{RT.hist=RT.hist.slice(0,RT.i+1);RT.hist.push(url);RT.i++}
 if(reload){
  RT.cart=0;const ov=$('#rtReload');ov.hidden=false;renderRouter();
  setTimeout(()=>{ov.hidden=true},reduce?0:650);
 }else renderRouter();
}

function rtLink(to,teks,kelas=''){return `<a href="${esc(to)}" data-to="${esc(to)}" class="${kelas}">${teks}</a>`}

function rtHalaman(m,sp){
 const k=m.keys[m.keys.length-1];
 if(k==='home')return `<h4>Beranda</h4><p>Selamat datang di Toko Kita. Komponen ini dirender karena URL-nya <code>/</code>.</p><p>${rtLink('/produk','Lihat semua produk')}</p>`;
 if(k==='list'){
  const cari=sp.get('cari')??'';
  const daftar=rtList().filter(p=>p.name.toLowerCase().includes(cari.toLowerCase()));
  return `<h4>Daftar produk</h4><label class="sr" for="rtCari">Cari produk</label><input id="rtCari" placeholder="Cari nama, URL ikut berubah" value="${esc(cari)}" autocomplete="off">
  <div class="grid">${daftar.length?daftar.map(p=>`<a href="/produk/${p.id}" data-to="/produk/${p.id}"><b>${esc(p.name)}</b><span class="muted">${rp(p.price)}</span></a>`).join(''):'<p class="muted">Tidak ada produk yang cocok.</p>'}</div>`;
 }
 if(k==='detail'){
  const p=rtList().find(x=>x.id===Number(m.params.id));
  if(!p)return `<h4>Produk tidak ditemukan</h4><p>Tidak ada produk dengan id <code>${esc(m.params.id)}</code>. Route tetap cocok karena <code>:id</code> menerima nilai apa pun; komponen yang memutuskan menampilkan pesan ini.</p><p>${rtLink('/produk','Kembali ke daftar')}</p>`;
  return `<h4>${esc(p.name)}</h4><p>Harga ${rp(p.price)}. <span class="muted">useParams() memberi id = "${esc(m.params.id)}" (string).</span></p><div class="row" style="margin-top:12px"><button class="btn go" data-rt="cart">Tambah ke keranjang</button><button class="btn" data-rt="back">Kembali ke daftar</button></div>`;
 }
 if(k==='dashIndex'||k==='dashProfil'){
  const isi=k==='dashIndex'?'<b>Ringkasan</b><p>Child route <code>index</code> dirender di dalam &lt;Outlet /&gt;.</p>':'<b>Profil</b><p>Child route <code>profil</code> dirender di dalam &lt;Outlet /&gt;. Menu di kiri tetap karena milik layout.</p>';
  return `<h4>Dashboard</h4><div style="display:grid;grid-template-columns:9em minmax(0,1fr);gap:12px;margin-top:10px"><div class="explain" style="padding:10px;display:grid;gap:4px;align-content:start">${rtLink('/dashboard','Ringkasan',k==='dashIndex'?'active':'')}${rtLink('/dashboard/profil','Profil',k==='dashProfil'?'active':'')}</div><div style="border:2px dashed var(--lc);border-radius:12px;padding:10px">${isi}</div></div>`;
 }
 return `<h4>404: halaman tidak ditemukan</h4><p>Tidak ada route untuk <code>/${esc(m.params['*'])}</code>, jadi route <code>path="*"</code> yang dirender.</p><p>${rtLink('/','Ke beranda')}</p>`;
}

function renderRouter(){
 const url=rtUrl(),{path,sp}=rtSplit(url),m=cocokkan(path);
 if(document.activeElement!==$('#rtUrl'))$('#rtUrl').value=url;
 $('#rtBack').disabled=RT.i===0;$('#rtFwd').disabled=RT.i>=RT.hist.length-1;
 const aktif=to=>to==='/'?path==='/':path===to||path.startsWith(to+'/');
 const menu=[['/','Beranda'],['/produk','Produk'],['/dashboard','Dashboard']].map(([to,t])=>rtLink(to,t,!RT.useA&&aktif(to)?'active':'')).join('');
 const fokusCari=document.activeElement&&document.activeElement.id==='rtCari',pos=fokusCari?document.activeElement.selectionStart:0;
 $('#rtPage').innerHTML=`<nav class="brow-nav" data-menu>${menu}<span class="kr">Keranjang: ${RT.cart}</span></nav><div class="brow-isi">${rtHalaman(m,sp)}</div>`;
 if(fokusCari){const c=$('#rtCari');if(c){c.focus();c.setSelectionRange(pos,pos)}}
 $('#rtCode').innerHTML='<code>'+RT_LINES.map(([t,k])=>k&&m.keys.includes(k)?`<span class="hit">${esc(t)}</span>`:esc(t)).join('\n')+'</code>';
 const cari=sp.get('cari');
 const baris=[
  ['URL',url],
  ['Route yang cocok',m.route],
  ['useParams()',JSON.stringify(m.params)],
  ["params.get('cari')",cari===null?'null':JSON.stringify(cari)],
  ['state keranjang',String(RT.cart)],
  ['Menu memakai',RT.useA?'<a href> (memuat ulang halaman)':'<NavLink> (kelas active otomatis)']
 ];
 $('#rtInfo').innerHTML=baris.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('');
}

$('#rtPage').addEventListener('click',e=>{
 const a=e.target.closest('[data-to]');
 if(a){e.preventDefault();const dariMenu=!!a.closest('[data-menu]');rtGo(a.dataset.to,{reload:dariMenu&&RT.useA});return}
 const b=e.target.closest('[data-rt]');if(!b)return;
 if(b.dataset.rt==='cart'){RT.cart++;renderRouter()}
 else rtGo('/produk'); // navigate('/produk')
});
$('#rtPage').addEventListener('input',e=>{
 if(e.target.id!=='rtCari')return;
 const v=e.target.value;rtGo(v?'/produk?cari='+encodeURIComponent(v):'/produk',{replace:true});
});
$('#rtForm').addEventListener('submit',e=>{e.preventDefault();const v=$('#rtUrl').value.trim().replace(/^https?:\/\/[^/]+/,'').replace(/^localhost:5173/,'')||'/';$('#rtUrl').blur();rtGo(v.startsWith('/')?v:'/'+v,{reload:true})});
$('#rtBack').addEventListener('click',()=>{if(RT.i>0){RT.i--;renderRouter()}});
$('#rtFwd').addEventListener('click',()=>{if(RT.i<RT.hist.length-1){RT.i++;renderRouter()}});
$('#router').addEventListener('click',e=>{const c=e.target.closest('[data-go]');if(c)rtGo(c.dataset.go,{reload:true})});
$('#rtLink').addEventListener('click',()=>{RT.useA=false;$('#rtLink').classList.add('on');$('#rtA').classList.remove('on');renderRouter()});
$('#rtA').addEventListener('click',()=>{RT.useA=true;$('#rtA').classList.add('on');$('#rtLink').classList.remove('on');renderRouter()});
renderRouter();
