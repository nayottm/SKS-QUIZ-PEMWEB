/* modul-api.js — latihan Modul 4 (Integrasi API):
   - aplikasi React mini yang memanggil server simulator lewat handle() dari simulator.js,
     jadi datanya sama dengan tabel di bagian atas halaman
   - kondisi jaringan: normal, lambat, server error 500, offline
   - tiga "pengaman" di kode bisa dimatikan untuk melihat akibatnya
   - urutan langkah submit form (pola sama dengan latihan migration di modul-prisma.js) */

const NET=[
 {k:'normal',t:'Normal',ms:450},
 {k:'lambat',t:'Lambat (2 detik)',ms:2000},
 {k:'500',t:'Server error 500',ms:450},
 {k:'offline',t:'Offline',ms:300}
];
const A={net:'normal',products:[],loading:false,error:null,crash:null,nama:'',harga:'',busy:false,req:0,gen:0,log:[]};

function aLog(t,c){A.log.push({t,c});if(A.log.length>14)A.log.shift();renderApiLog()}
function renderApiLog(){$('#apiLog').innerHTML=A.log.map(l=>`<li class="${l.c||''}">${esc(l.t)}</li>`).join('')}
function renderApiState(){
 const j=v=>JSON.stringify(v);
 const prod=A.products.length?'[\n'+A.products.map(p=>'    '+j(p)).join(',\n')+'\n  ]':'[]';
 const txt=`{\n  loading: ${A.loading},\n  error: ${j(A.error)},\n  busy: ${A.busy},\n  nama: ${j(A.nama)},\n  products: ${prod}\n}`;
 $('#apiState').innerHTML='<code>'+esc(txt)+'</code>';
 $('#apiReq').textContent=A.req+' request';
}
function renderApiApp(){
 const box=$('#apiApp');
 let isi;
 if(A.crash)isi=`<div class="hp-crash"><b>Uncaught TypeError</b><br>${esc(A.crash)}<br><br>Seluruh komponen berhenti dirender, layar menjadi kosong.</div>`;
 else if(A.loading&&!A.products.length)isi='<div class="hp-load"><i></i>Memuat produk…</div>';
 else if(A.error)isi=`<div class="hp-err"><b>Gagal memuat:</b> ${esc(A.error)}<br><button data-api="muat">Coba lagi</button></div>`;
 else isi=`<ul class="hp-list">${A.products.length?A.products.map(p=>`<li class="${typeof p.name!=='string'?'aneh':''}"><span>${esc(p.name)} <span class="muted">${typeof p.price==='number'?rp(p.price):esc(p.price)}</span></span><button data-api="hapus" data-id="${esc(p.id)}" ${A.busy&&$('#apiPrev').checked?'disabled':''}>Hapus</button></li>`).join(''):'<li class="muted">Belum ada produk.</li>'}</ul>${A.loading?'<div class="hp-load"><i></i>Memuat ulang…</div>':''}`;
 const dis=A.busy&&$('#apiPrev').checked?'disabled':'';
 box.innerHTML=`<div class="hp-head"><h4>Toko Kita</h4><button class="btn" data-api="muat" ${A.loading&&$('#apiPrev').checked?'disabled':''} style="min-height:36px;padding:4px 12px;font-size:14px">Muat ulang</button></div>${isi}
 ${A.crash?'':`<form id="apiForm"><label class="sr" for="apiNama">Nama produk</label><input id="apiNama" placeholder="Nama produk" value="${esc(A.nama)}" autocomplete="off"><label class="sr" for="apiHarga">Harga</label><input id="apiHarga" placeholder="Harga" inputmode="numeric" value="${esc(A.harga)}" autocomplete="off"><button class="btn go" ${dis}>${A.busy?'Menyimpan…':'Simpan'}</button></form>`}`;
 renderApiState();
}

/* panggil server simulator seperti fetch(): menunggu sesuai kondisi jaringan,
   lalu mengembalikan {ok,status,body}, atau melempar TypeError saat offline */
async function fakeFetch(method,path,body){
 A.req++;renderApiState();
 const n=NET.find(x=>x.k===A.net);
 aLog(`fetch ${method} ${path}${body?' '+body:''}`,'ef');
 await new Promise(r=>setTimeout(r,reduce?0:n.ms));
 if(A.net==='offline')throw new TypeError('Failed to fetch');
 if(A.net==='500')return{ok:false,status:500,body:{error:'Internal Server Error'}};
 const r=handle(method,path,body);
 if(typeof renderData==='function')renderData(method!=='GET');
 return{ok:r.status<300,status:r.status,body:r.body};
}

async function muat(gen){
 A.loading=true;A.error=null;A.crash=null;renderApiApp();
 aLog('setLoading(true), setError(null)');
 try{
  const res=await fakeFetch('GET','/products');
  if(gen!==A.gen)return; // komponen sudah dipasang ulang, abaikan hasil lama
  aLog(`response ${res.status}${res.ok?'':' (res.ok = false)'}`,res.ok?'ok':'no');
  if($('#apiOk').checked){
   if(!res.ok)throw new Error(`HTTP ${res.status}`);
  }else if(!res.ok){
   aLog('res.ok tidak diperiksa: setProducts({ error: … })','no');
   A.crash='products.map is not a function';aLog('render: products.map is not a function','no');
   A.loading=false;renderApiApp();return;
  }
  A.products=res.body;aLog(`setProducts(${res.body.length} produk)`,'ok');
 }catch(err){
  if(gen!==A.gen)return;
  A.error=err.message;aLog(`catch: setError("${err.message}")`,'no');
 }finally{
  if(gen===A.gen){A.loading=false;aLog('finally: setLoading(false)');renderApiApp();}
 }
}

/* useEffect tanpa []: setiap render memicu fetch lagi, setProducts memicu render lagi, dan seterusnya */
async function pasang(){
 A.gen++;const g=A.gen;
 A.products=[];A.error=null;A.crash=null;A.busy=false;A.log=[];A.req=0;
 aLog('komponen dipasang, render pertama');
 if($('#apiDep').checked){aLog('useEffect(muat, []) berjalan sekali','ef');await muat(g);return}
 for(let i=0;i<8&&g===A.gen;i++){
  aLog(i?'render ulang → useEffect tanpa [] berjalan lagi':'useEffect(muat) berjalan setelah render','ef');
  await muat(g);
  if(A.net!=='normal'&&A.net!=='lambat')break;
 }
 if(g===A.gen&&A.net!=='500'&&A.net!=='offline')aLog('… terus berulang tanpa henti. Simulasi dihentikan setelah 8 putaran.','no');
}

async function tambahProduk(){
 if(A.busy&&$('#apiPrev').checked)return;
 const nama=A.nama.trim(),harga=A.harga.trim();
 aLog('onSubmit: e.preventDefault()');
 if(!nama){aLog('validasi di frontend: nama kosong, fetch tidak dikirim','no');return}
 A.busy=true;renderApiApp();aLog('setBusy(true)');
 const body=JSON.stringify({name:nama,price:harga===''?0:Number(harga)});
 try{
  const res=await fakeFetch('POST','/products',body);
  aLog(`response ${res.status}`,res.ok?'ok':'no');
  if(!res.ok)throw new Error(res.body&&res.body.error||`HTTP ${res.status}`);
  A.products=[...A.products,res.body];A.nama='';A.harga='';A.error=null;
  aLog('setProducts(prev => [...prev, baru])','ok');
 }catch(err){A.error=err.message;aLog(`catch: setError("${err.message}")`,'no')}
 finally{A.busy=false;aLog('finally: setBusy(false)');renderApiApp()}
}

async function hapusProduk(id){
 if(A.busy&&$('#apiPrev').checked)return;
 A.busy=true;renderApiApp();
 try{
  const res=await fakeFetch('DELETE','/products/'+id);
  aLog(`response ${res.status}`,res.ok?'ok':'no');
  if(!res.ok)throw new Error(res.body&&res.body.error||`HTTP ${res.status}`);
  A.products=A.products.filter(p=>p.id!==+id);aLog(`setProducts(prev => prev.filter(p => p.id !== ${id}))`,'ok');
 }catch(err){A.error=err.message;aLog(`catch: setError("${err.message}")`,'no')}
 finally{A.busy=false;renderApiApp()}
}

$('#apiNet').innerHTML=NET.map(n=>`<button class="chip ${n.k===A.net?'on':''}" data-net="${n.k}">${esc(n.t)}</button>`).join('');
$('#apiNet').addEventListener('click',e=>{const b=e.target.closest('[data-net]');if(!b)return;A.net=b.dataset.net;$$('#apiNet .chip').forEach(c=>c.classList.toggle('on',c===b));aLog(`kondisi diganti: ${b.textContent}`)});
$('#apiApp').addEventListener('click',e=>{const b=e.target.closest('[data-api]');if(!b||b.disabled)return;if(b.dataset.api==='muat')muat(A.gen);else hapusProduk(b.dataset.id)});
$('#apiApp').addEventListener('input',e=>{if(e.target.id==='apiNama')A.nama=e.target.value;if(e.target.id==='apiHarga')A.harga=e.target.value;renderApiState()});
$('#apiApp').addEventListener('submit',e=>{e.preventDefault();tambahProduk()});
$('#apiMount').addEventListener('click',pasang);
['#apiOk','#apiPrev'].forEach(s=>$(s).addEventListener('change',renderApiApp));
$('#apiDep').addEventListener('change',()=>aLog($('#apiDep').checked?'[] ditulis lagi. Tekan Pasang ulang komponen.':'[] dihapus. Tekan Pasang ulang komponen untuk melihat akibatnya.'));
renderApiApp();
/* muat data awal saat bagian ini pertama terlihat, agar log tidak terisi sebelum dibaca */
new IntersectionObserver((en,o)=>{if(en[0].isIntersecting){o.disconnect();pasang()}}).observe($('#apiApp'));

/* ---------- urutan submit form ---------- */
const apiSteps=['Pengguna menekan Simpan, onSubmit berjalan dan memanggil e.preventDefault()','fetch POST /products dengan header Content-Type dan body JSON.stringify(data)','Express: express.json() mengisi req.body, middleware validasi, lalu controller','Prisma menjalankan INSERT dan PostgreSQL mengembalikan baris baru','Express membalas status 201 dengan JSON produk baru','React memeriksa res.ok lalu membaca await res.json()','setProducts([...products, baru]) dan React merender ulang daftar'];
const apiShown=[3,6,0,5,2,4,1];let apiPicked=[];
function renderOrderApi(){
 $('#orderApi').innerHTML=apiShown.map(i=>`<li><button data-ast="${i}" ${apiPicked.includes(i)?'disabled':''}>${esc(apiSteps[i])}</button></li>`).join('');
 $('#chosenApi').innerHTML=apiPicked.map(i=>`<li>${esc(apiSteps[i])}</li>`).join('');
 const fb=$('#orderApiFb');
 if(apiPicked.length===apiSteps.length){const ok=apiPicked.every((v,i)=>v===i);fb.className='fb '+(ok?'ok':'no');fb.textContent=ok?'Benar: event di React, request lewat jaringan, Express dan database bekerja, lalu response kembali mengubah state.':'Belum tepat. Mulai dari event di browser, lalu request, server, database, response, dan terakhir state React.'}else{fb.textContent=''}
}
$('#orderApi').addEventListener('click',e=>{const b=e.target.closest('[data-ast]');if(b){apiPicked.push(+b.dataset.ast);renderOrderApi()}});
$('#orderApiReset').addEventListener('click',()=>{apiPicked=[];renderOrderApi()});
renderOrderApi();
