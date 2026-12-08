/* simulator.js — simulator request di bagian atas halaman.
   - placeTrain(): memindahkan "kereta" ke stasiun tertentu
   - handle(): meniru Express (middleware -> route -> controller -> Prisma/array)
   - send(): menjalankan handle() lalu menganimasikan kereta & menampilkan response
   Ubah data awal di seed() atau contoh request di array presets. */

/* ---------- train ---------- */
const line=$('#pipe'),train=$('#train');let trainAt='client';
function placeTrain(s){
 trainAt=s;const st=$(`#pipe [data-s="${s}"] .dot`);if(!st)return;
 const l=line.getBoundingClientRect(),c=st.getBoundingClientRect(),tw=train.offsetWidth,th=train.offsetHeight;
 const vertical=matchMedia('(max-width:700px)').matches;
 train.classList.toggle('side',vertical);
 let x,y;
 if(vertical){x=l.width-tw;y=c.top-l.top+c.height/2-th/2}
 else{x=Math.min(Math.max(c.left-l.left+c.width/2-tw/2,0),l.width-tw);y=c.top-l.top-th-12}
 train.style.transform=`translate(${x}px,${y}px)`;
}
const trainRO=new ResizeObserver(()=>placeTrain(trainAt));trainRO.observe(line);
const setTrainText=()=>{train.textContent=`${$('#method').value} ${$('#path').value.trim()||'/'}`;placeTrain(trainAt)};

/* ---------- simulator ---------- */
const seed=()=>[{id:1,name:'Buku',price:15000},{id:2,name:'Pulpen',price:5000}];
const S={mode:'array',arr:seed(),arrN:3,db:seed(),dbN:3,busy:false};
const presets=[
 ['Semua produk','GET','/products',''],
 ['Produk 2','GET','/products/2',''],
 ['Produk baru','POST','/products','{ "name": "Penghapus", "price": 3000 }'],
 ['Ubah produk 1','PUT','/products/1','{ "name": "Buku Tulis", "price": 18000 }'],
 ['Hapus produk 2','DELETE','/products/2',''],
 ['/hello?nama=Anas','GET','/hello?nama=Anas',''],
 ['Tanpa nama','POST','/products','{ "price": 1000 }'],
 ['Rute salah','GET','/alamat-lain','']
];
$('#presets').innerHTML=presets.map((p,i)=>`<button class="chip" data-p="${i}"><span class="m">${p[1]}</span>${esc(p[0])}</button>`).join('');
$('#presets').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const p=presets[b.dataset.p];$('#method').value=p[1];$('#path').value=p[2];$('#body').value=p[3];syncBody();send()});
const syncBody=()=>{const m=$('#method').value;$('#body').disabled=(m==='GET'||m==='DELETE');setTrainText()};
$('#method').addEventListener('change',syncBody);
$('#path').addEventListener('input',setTrainText);
const statusText={200:'OK',201:'Created',400:'Bad Request',404:'Not Found'};

function handle(method,path,bodyText){
 const db=S.mode==='db';
 const list=db?S.db:S.arr;
 const [pn,qs]=path.split('?');const q=new URLSearchParams(qs||'');
 const r={trace:['client','mw'],bad:null,logs:[`requestLogger: ${method} ${path}`],code:'',status:200,body:null};
 const fail=(st,msg,where)=>{r.status=st;if(!r.code)r.code='// ditolak middleware validasi: next() tidak dipanggil,\n// controller dan database tidak pernah disentuh\nres.status(400).json({ error: "..." });';r.body={error:msg};if(where){r.bad=where;r.trace.push(where)}r.trace.push('res');return r};
 let body=null;
 if(method==='POST'||method==='PUT'){
  try{body=JSON.parse(bodyText||'')}catch(e){r.logs.push('validasi: body bukan JSON yang valid');r.bad='mw';return fail(400,'Body harus berupa JSON yang valid')}
  if(!body||typeof body.name!=='string'||!body.name.trim()){r.logs.push('validasi: field name wajib diisi');r.bad='mw';return fail(400,'Field "name" wajib diisi')}
  if(typeof body.price!=='number'||body.price<0){r.logs.push('validasi: price harus angka ≥ 0');r.bad='mw';return fail(400,'Field "price" harus angka ≥ 0')}
  r.logs.push('validasi: lolos → next()');
 }else r.logs.push('next()');
 if(pn==='/hello'&&method==='GET'){
  r.trace.push('route','ctrl','res');const nama=q.get('nama')||'World';
  r.logs.push('route: GET /hello → getHello');r.body={message:`Halo, ${nama}!`};
  r.code="// controller tidak mengakses data\nconst nama = req.query.nama || 'World';\nres.status(200).json({ message: `Halo, ${nama}!` });";return r;
 }
 const m=pn.match(/^\/products(?:\/(\d+))?\/?$/);
 const id=m&&m[1]?+m[1]:null;
 const op=!m?null:method==='GET'?(id?'one':'list'):method==='POST'&&!id?'create':method==='PUT'&&id?'update':method==='DELETE'&&id?'delete':null;
 if(!op){r.logs.push(`route: tidak ada route untuk ${method} ${pn}`);r.code='// tidak ada route yang cocok, Express membalas 404';return fail(404,`Cannot ${method} ${pn}`,'route')}
 const names={list:'getProducts',one:'getProduct',create:'createProduct',update:'updateProduct',delete:'deleteProduct'};
 r.trace.push('route','ctrl');r.logs.push(`route: ${method} ${pn.replace(/\d+$/,':id')} → ${names[op]}`);
 if(db)r.trace.push('prisma','db');
 const idx=id?list.findIndex(p=>p.id===id):-1;
 const C={
  list:[`products`,`await prisma.product.findMany({\n  orderBy: { id: 'asc' }\n});`,`SELECT id, name, price FROM "Product"\nORDER BY id ASC;`],
  one:[`products.find(p => p.id === ${id})`,`await prisma.product.findUnique({\n  where: { id: ${id} }\n});`,`SELECT id, name, price FROM "Product"\nWHERE id = ${id};`],
  create:[`const product = { id: nextId++, name, price };\nproducts.push(product);`,`await prisma.product.create({\n  data: { name: ${JSON.stringify(body&&body.name)}, price: ${body&&body.price} }\n});`,`INSERT INTO "Product" (name, price)\nVALUES ($1, $2) RETURNING *;`],
  update:[`const i = products.findIndex(p => p.id === ${id});\nproducts[i] = { id: ${id}, name, price };`,`await prisma.product.update({\n  where: { id: ${id} },\n  data: { name: ${JSON.stringify(body&&body.name)}, price: ${body&&body.price} }\n});`,`UPDATE "Product" SET name = $1, price = $2\nWHERE id = ${id} RETURNING *;`],
  delete:[`const i = products.findIndex(p => p.id === ${id});\nproducts.splice(i, 1);`,`await prisma.product.delete({\n  where: { id: ${id} }\n});`,`DELETE FROM "Product"\nWHERE id = ${id} RETURNING *;`]
 }[op];
 r.code=db?`// Prisma Client\n${C[1]}\n\n-- SQL yang dijalankan (disederhanakan)\n${C[2]}`:`// data di array, di memori proses Express\n${C[0]}`;
 if(op==='list'){r.body=list.map(p=>({...p}))}
 else if(op==='create'){const p={id:db?S.dbN++:S.arrN++,name:body.name.trim(),price:body.price};list.push(p);r.status=201;r.body=p}
 else if(idx<0){r.logs.push(db?'prisma: record tidak ditemukan':'array: id tidak ditemukan');r.trace.push('res');r.status=404;r.body={error:`Produk dengan id ${id} tidak ditemukan`};return r}
 else if(op==='one'){r.body={...list[idx]}}
 else if(op==='update'){list[idx]={id,name:body.name.trim(),price:body.price};r.body={...list[idx]}}
 else{r.body=list.splice(idx,1)[0]}
 r.trace.push('res');return r;
}
function renderData(flash){
 const db=S.mode==='db',list=db?S.db:S.arr;
 $('#dataTitle').textContent=db?'Tabel "Product" di PostgreSQL, seperti di Prisma Studio':'Isi array products di memori Express';
 $('#dataNote').textContent=`${list.length} baris`;
 $('#dataRows').innerHTML=list.length?list.map(p=>`<tr><td class="n">${esc(p.id)}</td><td>${esc(p.name)}</td><td class="n">${esc(rp(p.price))}</td></tr>`).join(''):'<tr><td colspan="3" class="muted">Kosong. Tambahkan produk dengan POST.</td></tr>';
 if(flash){const t=$('#dataRows');t.classList.remove('flash');void t.offsetWidth;t.classList.add('flash')}
 $$('#pipe .st').forEach(el=>{const s=el.dataset.s;el.classList.toggle('off',!db&&(s==='prisma'||s==='db'));el.classList.toggle('pre-off',!db&&s==='ctrl')});
}
async function send(){
 if(S.busy)return;S.busy=true;
 setTrainText();
 const r=handle($('#method').value,$('#path').value.trim()||'/',$('#body').value);
 $$('#pipe .st').forEach(el=>el.classList.remove('on','bad'));
 for(const s of r.trace){$(`#pipe [data-s="${s}"]`).classList.add(s===r.bad?'bad':'on');placeTrain(s);await sleep(320)}
 const pill=$('#pill');pill.textContent=`${r.status} ${statusText[r.status]||''}`;pill.className='pill '+(r.status<300?'s2':'s4');
 $('#resBody').innerHTML=`<code>${esc(JSON.stringify(r.body,null,2))}</code>`;
 $('#log').textContent=r.logs.join('\n');
 $('#codeTitle').textContent=S.mode==='db'?'Kode akses data: Prisma + SQL':'Kode akses data: array';
 $('#code').innerHTML=`<code>${esc(r.code)}</code>`;
 renderData(r.status<300&&$('#method').value!=='GET');S.busy=false;
}
$('#send').addEventListener('click',send);
$('#restart').addEventListener('click',()=>{
 $$('#pipe .st').forEach(el=>el.classList.remove('on','bad'));placeTrain('client');
 if(S.mode==='array'){S.arr=seed();S.arrN=3;$('#log').textContent='Server dimulai ulang. Array products kembali ke nilai awal, jadi data hasil POST hilang.'}
 else $('#log').textContent='Server dimulai ulang. Data tetap ada karena tersimpan di PostgreSQL, di luar proses Express.';
 $('#pill').textContent='restart';$('#pill').className='pill';$('#resBody').innerHTML='<code>// server baru menyala</code>';
 renderData(true);
});
const setMode=m=>{S.mode=m;$('#mArr').classList.toggle('on',m==='array');$('#mDb').classList.toggle('on',m==='db');renderData()};
$('#mArr').addEventListener('click',()=>setMode('array'));$('#mDb').addEventListener('click',()=>setMode('db'));
syncBody();renderData();
// posisikan ulang kereta setelah font selesai dimuat (lebar teks bisa berubah)
if(document.fonts)document.fonts.ready.then(()=>placeTrain(trainAt));
