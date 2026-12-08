/* modul-express.js — latihan Modul 1: "kode ini masuk ke mana?"
   Tambah soal baru dengan menambah objek ke array sorts:
   { c: 'kode', a: 'jawaban (salah satu isi folders)', w: 'penjelasan' } */

/* ---------- sort game ---------- */
const folders=['index.ts','app.ts','routes/','controllers/','middleware/'];
const sorts=[
 {c:"app.listen(3000, () => {\n  console.log('Server jalan di :3000');\n});",a:'index.ts',w:'index.ts hanya menyalakan server.'},
 {c:"app.use(express.json());\napp.use(requestLogger);\napp.use('/hello', helloRouter);",a:'app.ts',w:'app.ts menyusun middleware dan memasang router.'},
 {c:"const router = Router();\nrouter.get('/', getHello);\nexport default router;",a:'routes/',w:'Route memasangkan method + URL ke fungsi controller.'},
 {c:"export function getHello(req, res) {\n  res.status(200).json({ message: 'Halo!' });\n}",a:'controllers/',w:'Controller membaca request dan mengirim response.'},
 {c:"export function requestLogger(req, res, next) {\n  console.log(req.method, req.url);\n  next();\n}",a:'middleware/',w:'Middleware memeriksa atau mencatat request lalu memanggil next().'},
 {c:"router.post('/', createProduct);\nrouter.delete('/:id', deleteProduct);",a:'routes/',w:'Masih pemetaan method + path ke controller, jadi masuk routes/.'}
];
function renderSort(){
 $('#sort').innerHTML=sorts.map((s,i)=>{const pick=saved.sort[i];return `<div class="sitem"><pre><code>${esc(s.c)}</code></pre><div class="row">${folders.map(f=>`<button class="chip ${pick&&f===s.a?'right':pick===f?'wrong':''}" data-i="${i}" data-f="${f}" ${pick?'disabled':''}>${f}</button>`).join('')}</div>${pick?`<p class="fb ${pick===s.a?'ok':'no'}">${pick===s.a?'Tepat. ':`Belum tepat; jawabannya ${s.a}. `}${esc(s.w)}</p>`:''}</div>`}).join('');
 const done=Object.keys(saved.sort).length,ok=sorts.filter((s,i)=>saved.sort[i]===s.a).length;
 $('#sortScore').innerHTML=done?`${ok} dari ${sorts.length} tepat ${done===sorts.length?'<button class="btn" id="sortReset" style="margin-left:12px">Ulangi latihan</button>':''}`:'';
}
$('#sort').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;saved.sort[b.dataset.i]=b.dataset.f;save();renderSort()});
$('#sortScore').addEventListener('click',e=>{if(e.target.id==='sortReset'){saved.sort={};save();renderSort()}});
renderSort();
