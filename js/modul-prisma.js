/* modul-prisma.js — latihan Modul 2:
   - ops: perbandingan Prisma Client vs SQL (k=nama, p=prisma, s=sql, r=hasil, n=catatan)
   - anat: penjelasan atribut model saat diklik
   - steps: urutan langkah migration (urutan di array = urutan benar) */

/* ---------- prisma vs sql ---------- */
const ops=[
 {k:'findMany()',p:"await prisma.mahasiswa.findMany({\n  orderBy: { id: 'asc' }\n});",s:'SELECT id, nama FROM mahasiswa\nORDER BY id ASC;',r:'[\n  { id: 1, nama: "Anas" },\n  { id: 2, nama: "Budi" }\n]',n:'Dipakai untuk <b>GET</b> semua data. Mengembalikan array objek.'},
 {k:'findUnique()',p:'await prisma.candidate.findUnique({\n  where: { id: 1 }\n});',s:'SELECT id, name\nFROM "Candidate"\nWHERE id = 1;',r:'{ id: 1, name: "Anas" }',n:'Satu baris berdasarkan field unik. Jika tidak ada, hasilnya <code>null</code>, jadi controller perlu membalas 404.'},
 {k:'create()',p:'await prisma.mahasiswa.create({\n  data: { nama: "Citra" }\n});',s:'INSERT INTO mahasiswa (nama)\nVALUES ($1) RETURNING *;',r:'{ id: 3, nama: "Citra" }',n:'Dipakai untuk <b>POST</b>. ID dibuat oleh database lewat <code>@default(autoincrement())</code>, bukan counter array.'},
 {k:'update()',p:'await prisma.mahasiswa.update({\n  where: { id: 3 },\n  data: { nama: "Citra Dewi" }\n});',s:'UPDATE mahasiswa SET nama = $1\nWHERE id = $2 RETURNING *;',r:'{ id: 3, nama: "Citra Dewi" }',n:'Dipakai untuk <b>PUT</b>. Jika id tidak ada, Prisma melempar error; tangkap lalu balas 404.'},
 {k:'delete()',p:'await prisma.mahasiswa.delete({\n  where: { id: 3 }\n});',s:'DELETE FROM mahasiswa\nWHERE id = $1 RETURNING *;',r:'{ id: 3, nama: "Citra Dewi" }',n:'Dipakai untuk <b>DELETE</b>. Mengembalikan baris yang dihapus.'},
 {k:'include (JOIN)',p:'await prisma.candidate.findMany({\n  include: { applications: true }\n});',s:'SELECT c.id, c.name,\n       a.id AS application_id, a.status\nFROM "Candidate" c\nLEFT JOIN "Application" a\n  ON a."candidateId" = c.id;',r:'[\n  { id: 1, name: "Anas",\n    applications: [\n      { id: 7, status: "NEW" }\n    ] }\n]',n:'Raw SQL menghasilkan baris JOIN yang datar. Prisma memuat relasi sebagai <b>array bersarang</b> di tiap kandidat.'},
 {k:'select bersarang',p:'await prisma.user.findUnique({\n  where: { id: 1 },\n  select: {\n    name: true,\n    posts: { select: { title: true } }\n  }\n});',s:'SELECT u.name, p.title\nFROM "User" u\nLEFT JOIN "Post" p ON p."authorId" = u.id\nWHERE u.id = 1;',r:'{\n  name: "Budi",\n  posts: [\n    { title: "Post A" },\n    { title: "Post B" }\n  ]\n}',n:'<code>select</code> membatasi field pada hasil. <code>include</code> menyertakan seluruh data relasi.'},
 {k:'connect',p:'await prisma.post.create({\n  data: {\n    title: "Post baru",\n    author: { connect: { id: 1 } }\n  },\n  select: { title: true, authorId: true }\n});',s:'INSERT INTO "Post" (title, "authorId")\nVALUES ($1, $2) RETURNING title, "authorId";',r:'{ title: "Post baru", authorId: 1 }',n:'<code>connect</code> menghubungkan post ke user yang <b>sudah ada</b>. Jika user id 1 tidak ada, operasi gagal.'},
 {k:'$queryRaw',p:'const status = "NEW";\nconst rows = await prisma.$queryRaw`\n  SELECT "jobPositionId", COUNT(*)::int AS total\n  FROM "Application"\n  WHERE status = ${status}\n  GROUP BY "jobPositionId"\n  ORDER BY total DESC\n`;',s:'-- SQL ditulis langsung;\n-- ${status} dikirim sebagai parameter,\n-- bukan disambung ke teks query.',r:'[\n  { jobPositionId: 2, total: 5 },\n  { jobPositionId: 1, total: 3 }\n]',n:'Pakai <b>raw SQL</b> saat perlu kendali penuh, misalnya laporan agregat. ORM untuk operasi rutin. Keduanya bisa dipakai dalam satu proyek.'}
];
let opI=0;
function renderOps(){
 $('#ops').innerHTML=ops.map((o,i)=>`<button class="chip ${i===opI?'on':''}" data-o="${i}">${esc(o.k)}</button>`).join('');
 const o=ops[opI];$('#opP').innerHTML=`<code>${esc(o.p)}</code>`;$('#opS').innerHTML=`<code>${esc(o.s)}</code>`;$('#opR').innerHTML=`<code>${esc(o.r)}</code>`;$('#opN').innerHTML=`<h4 class="mono">${esc(o.k)}</h4><p>${o.n}</p>`;
}
$('#ops').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(b){opI=+b.dataset.o;renderOps()}});
renderOps();

/* ---------- anatomy ---------- */
const anat={
 id:['@id','Identitas unik setiap kandidat: primary key tabel.'],
 auto:['@default(autoincrement())','Nilai id dibuat otomatis oleh database (1, 2, 3, …) saat create tanpa id.'],
 uniq:['@unique','Email tidak boleh duplikat. Insert dengan email yang sudah ada akan ditolak database.'],
 opt:['String?','Tanda tanya berarti field boleh bernilai null. Di sini status juga punya nilai awal "NEW".'],
 now:['@default(now())','Nilai awal ketika tidak diisi: waktu saat baris dibuat.'],
 rel:['Application[]','Relasi satu-ke-banyak: satu kandidat dapat memiliki banyak lamaran. Model Application menyimpan candidateId.']
};
$('#schema').addEventListener('click',e=>{const b=e.target.closest('.tok');if(!b)return;$$('#schema .tok').forEach(t=>t.classList.toggle('on',t===b));const a=anat[b.dataset.k];$('#anat').innerHTML=`<h4 class="mono">${esc(a[0])}</h4><p>${esc(a[1])}</p>`});

/* ---------- migration order ---------- */
const steps=['Ubah schema.prisma: tambahkan phone String?','Jalankan npx prisma migrate dev --name add_phone','Prisma membuat file migration: ALTER TABLE "Candidate" ADD COLUMN "phone" TEXT','Kolom phone muncul di database dengan nilai awal NULL','Jalankan npx prisma generate agar client mengenali field phone'];
const shown=[2,4,0,3,1];let picked=[];
function renderOrder(){
 $('#order').innerHTML=shown.map(i=>`<li><button data-st="${i}" ${picked.includes(i)?'disabled':''}>${esc(steps[i])}</button></li>`).join('');
 $('#chosen').innerHTML=picked.map(i=>`<li>${esc(steps[i])}</li>`).join('');
 const fb=$('#orderFb');
 if(picked.length===steps.length){const ok=picked.every((v,i)=>v===i);fb.className='fb '+(ok?'ok':'no');fb.textContent=ok?'Benar: schema, lalu migration SQL, lalu database, lalu client.':'Belum tepat. Schema diubah dulu, migration membuat SQL dan menerapkannya, baru client diperbarui.'}else{fb.textContent=''}
}
$('#order').addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(b){picked.push(+b.dataset.st);renderOrder()}});
$('#orderReset').addEventListener('click',()=>{picked=[];renderOrder()});
renderOrder();
