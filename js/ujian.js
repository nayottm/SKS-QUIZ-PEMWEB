/* ujian.js — logika ujian akhir. Soalnya ada di soal-express.js, soal-prisma.js, soal-react.js,
   soal-router.js, dan soal-tailwind.js.
   - Tiap putaran: 20 soal acak (4 dari tiap bagian), urutan pilihan juga diacak.
   - Soal yang belum pernah keluar didahulukan; setelah semua soal satu bagian pernah keluar,
     bagian itu mulai dari awal lagi.
   - Jawaban dinilai setelah tombol "Periksa jawaban".
   Dimuat SETELAH istilah.js supaya soal tidak ikut diberi tooltip istilah. */

const BANK_UJIAN={
 express: {soal:SOAL_EXPRESS, ambil:4,awalan:'e',nama:'Express'},
 prisma:  {soal:SOAL_PRISMA,  ambil:4,awalan:'p',nama:'Prisma & PostgreSQL'},
 react:   {soal:SOAL_REACT,   ambil:4,awalan:'r',nama:'React & integrasi API'},
 router:  {soal:SOAL_ROUTER,  ambil:4,awalan:'n',nama:'React Router'},
 tailwind:{soal:SOAL_TAILWIND,ambil:4,awalan:'t',nama:'Tailwind CSS'}
};
const TOTAL_BANK=Object.values(BANK_UJIAN).reduce((n,b)=>n+b.soal.length,0);
const TOTAL_PUTARAN=Object.values(BANK_UJIAN).reduce((n,b)=>n+b.ambil,0);

// saved.ujian = { set: [{ id: "e12", ord: [2,0,3,1] }], j: { e12: indeksAsli }, cek, putaran }
// saved.ujianLihat = { express: [indeks yang sudah pernah keluar], ... }
if(!saved.ujian||!Array.isArray(saved.ujian.set))saved.ujian={set:[],j:{},cek:false,putaran:0};
saved.ujianLihat=saved.ujianLihat||{};
const UJ=saved.ujian,UJL=saved.ujianLihat;
let ujKonfirmasi=false; // true setelah Periksa ditekan sekali padahal masih ada soal kosong

const ujFmt=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>');
function ujAcak(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]]}return a}
const ujBagianDari=id=>Object.keys(BANK_UJIAN).find(b=>BANK_UJIAN[b].awalan===id[0]);
const ujSoalDari=id=>BANK_UJIAN[ujBagianDari(id)].soal[+id.slice(1)];

// Ambil n indeks untuk satu bagian, mendahulukan yang belum pernah keluar.
function ujPilih(b){
 const {soal,ambil}=BANK_UJIAN[b],lihat=new Set(UJL[b]=(UJL[b]||[]).filter(i=>i<soal.length));
 let pilih=ujAcak(soal.map((_,i)=>i).filter(i=>!lihat.has(i))).slice(0,ambil);
 if(pilih.length<ambil){ // satu siklus selesai: mulai lagi, tanpa mengulang yang baru dipilih
  UJL[b]=[];
  pilih=pilih.concat(ujAcak(soal.map((_,i)=>i).filter(i=>!pilih.includes(i))).slice(0,ambil-pilih.length));
 }
 UJL[b].push(...pilih);
 return pilih;
}
function ujPutaranBaru(){
 UJ.set=Object.keys(BANK_UJIAN).flatMap(b=>ujPilih(b).map(i=>({id:BANK_UJIAN[b].awalan+i,ord:ujAcak([0,1,2,3].slice(0,BANK_UJIAN[b].soal[i].o.length))})));
 UJ.j={};UJ.cek=false;UJ.putaran=(UJ.putaran||0)+1;ujKonfirmasi=false;save();
}
// set lama tidak valid (format lama, bank soal berubah, atau jumlah per bagian berubah) → buat putaran baru
const ujJumlahCocok=()=>Object.keys(BANK_UJIAN).every(b=>UJ.set.filter(s=>ujBagianDari(s.id)===b).length===BANK_UJIAN[b].ambil);
if(!UJ.set.length||UJ.set.some(s=>!ujBagianDari(s.id)||!ujSoalDari(s.id))||!ujJumlahCocok())ujPutaranBaru();

function ujSoalHTML(s,n){
 const q=ujSoalDari(s.id),p=UJ.j[s.id],cek=UJ.cek,huruf='ABCD',hurufBenar=huruf[s.ord.indexOf(q.a)];
 const opts=s.ord.map((asli,pos)=>{
  const k=cek?(asli===q.a?'right':asli===p?'wrong':''):(asli===p?'pick':'');
  return `<button data-u="${s.id}" data-j="${asli}" class="${k}" aria-pressed="${asli===p}" ${cek?'disabled':''}><i>${huruf[pos]}</i><span>${ujFmt(q.o[asli])}</span></button>`;
 }).join('');
 let fb='';
 if(cek){
  const ok=p===q.a,awal=p===undefined?`Tidak dijawab. Jawaban: ${hurufBenar}. `:ok?'Benar. ':`Belum tepat. Jawaban: ${hurufBenar}. `;
  fb=`<p class="fb ${ok?'ok':'no'}">${awal}${ujFmt(q.x)}</p>`;
 }
 return `<div class="q"><p class="qt">${n}. ${ujFmt(q.t)}</p>${q.c?`<pre><code>${esc(q.c)}</code></pre>`:''}<div class="opts">${opts}</div>${fb}</div>`;
}

function renderUjian(){
 let n=0;
 for(const b in BANK_UJIAN)$('#ujian-'+b).innerHTML=UJ.set.filter(s=>ujBagianDari(s.id)===b).map(s=>ujSoalHTML(s,++n)).join('');
 const belum=Object.keys(BANK_UJIAN).reduce((t,b)=>t+BANK_UJIAN[b].soal.length-(UJL[b]||[]).length,0);
 $('#ujianInfo').textContent=`Putaran ke-${UJ.putaran}. Bank soal berisi ${TOTAL_BANK} soal; ${belum} di antaranya belum pernah keluar.`;
 renderHasilUjian();
}

function renderHasilUjian(){
 const s=UJ.set,dijawab=s.filter(x=>UJ.j[x.id]!==undefined).length,kosong=s.length-dijawab;
 $('#ujianCek').hidden=UJ.cek;
 $('#ujianUlang').hidden=!UJ.cek;
 $('#ujianCek').textContent=ujKonfirmasi?`Tetap periksa (${kosong} kosong)`:'Periksa jawaban';
 $('#ujianProgres').textContent=UJ.cek?'':`${dijawab} dari ${s.length} soal terjawab`;
 if(!UJ.cek){
  $('#ujianHasil').innerHTML=ujKonfirmasi
   ?`<p class="fb no">Masih ada ${kosong} soal kosong, dan soal kosong dihitung salah. Tekan tombolnya sekali lagi untuk tetap memeriksa.</p>`
   :'<p>Pilih jawaban di setiap soal, lalu periksa semuanya di sini. Sebelum diperiksa, pilihan masih bisa diganti.</p>';
  $('#nav-ujian').textContent='';
  return;
 }
 const benar=s.filter(x=>UJ.j[x.id]===ujSoalDari(x.id).a).length,pct=Math.round(benar/s.length*100);
 const per=Object.keys(BANK_UJIAN).map(b=>{const d=s.filter(x=>ujBagianDari(x.id)===b);return{b,ok:d.filter(x=>UJ.j[x.id]===ujSoalDari(x.id).a).length,n:d.length}});
 const lemah=BANK_UJIAN[per.reduce((m,x)=>x.ok/x.n<m.ok/m.n?x:m).b].nama;
 const pesan=pct>=85?'Sangat baik. Kamu sudah bisa membaca jebakan yang biasa muncul di kode Express, Prisma, dan React.'
  :pct>=60?`Lumayan. Baca lagi penjelasan soal yang salah, terutama di bagian ${lemah}.`
  :`Baca penjelasan tiap soal, mulai dari bagian ${lemah}, lalu coba putaran berikutnya.`;
 $('#ujianHasil').innerHTML=`<p class="uskor">${benar} dari ${s.length} <span>${pct}%</span></p><p>${esc(pesan)}</p>
  <div class="terms">${per.map(x=>`<div><h4>${esc(BANK_UJIAN[x.b].nama)}</h4><p><b>${x.ok}</b> dari ${x.n} benar</p></div>`).join('')}</div>`;
 $('#nav-ujian').textContent=`${benar}/${s.length}`;
}

document.addEventListener('click',e=>{
 const b=e.target.closest('[data-u]');
 if(b){
  if(UJ.cek)return;
  UJ.j[b.dataset.u]=+b.dataset.j;save();ujKonfirmasi=false;
  b.parentElement.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('pick',on);x.setAttribute('aria-pressed',on)});
  renderHasilUjian();return;
 }
 if(e.target.closest('#ujianCek')){
  const adaKosong=UJ.set.some(x=>UJ.j[x.id]===undefined);
  if(adaKosong&&!ujKonfirmasi){ujKonfirmasi=true;renderHasilUjian();return}
  ujKonfirmasi=false;UJ.cek=true;save();renderUjian();
  $('#ujianHasil').closest('.stop').scrollIntoView({block:'start'});
  return;
 }
 if(e.target.closest('#ujianUlang')){
  ujPutaranBaru();renderUjian();
  $('#ujian').scrollIntoView({block:'start'});
 }
});
renderUjian();
