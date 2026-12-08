/* modul-tailwind.js — latihan Modul 6: playground kelas Tailwind.
   Browser tidak memuat Tailwind sungguhan di sini. TW memetakan setiap kelas ke properti CSS
   yang sama dengan hasil Tailwind v4, lalu gayanya dipasang langsung ke elemen pratinjau.
   Kelas berawalan md: hanya berlaku jika lebar layar simulasi >= 768px. */

const TW={
 'flex':['display','flex'],'flex-col':['flexDirection','column'],'flex-row':['flexDirection','row'],
 'p-2':['padding','0.5rem'],'p-4':['padding','1rem'],'p-8':['padding','2rem'],
 'gap-2':['gap','0.5rem'],'gap-4':['gap','1rem'],'gap-8':['gap','2rem'],
 'bg-white':['background','#ffffff'],'bg-sky-50':['background','#f0f9ff'],'bg-amber-50':['background','#fffbeb'],
 'rounded-none':['borderRadius','0'],'rounded-lg':['borderRadius','0.5rem'],'rounded-2xl':['borderRadius','1rem'],
 'shadow-none':['boxShadow','none'],'shadow-md':['boxShadow','0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1)'],'shadow-xl':['boxShadow','0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1)'],
 'max-w-sm':['maxWidth','24rem'],'max-w-md':['maxWidth','28rem'],'max-w-2xl':['maxWidth','42rem'],
 'text-base':['fontSize','1rem'],'text-xl':['fontSize','1.25rem'],'text-2xl':['fontSize','1.5rem'],
 'w-full':['width','100%'],'w-40':['width','10rem'],'h-32':['height','8rem'],'mx-auto':['marginInline','auto']
};
const TW_GRUP=[
 {k:'lay',t:'Tata letak',o:['flex flex-col','flex flex-row','flex flex-col md:flex-row'],v:2},
 {k:'pad',t:'Padding',o:['p-2','p-4','p-8'],v:1},
 {k:'gap',t:'Celah',o:['gap-2','gap-4','gap-8'],v:1},
 {k:'bg',t:'Latar',o:['bg-white','bg-sky-50','bg-amber-50'],v:0},
 {k:'rad',t:'Sudut',o:['rounded-none','rounded-lg','rounded-2xl'],v:1},
 {k:'sh',t:'Bayangan',o:['shadow-none','shadow-md','shadow-xl'],v:1},
 {k:'mw',t:'Lebar maks.',o:['max-w-sm','max-w-md','max-w-2xl'],v:2},
 {k:'tx',t:'Judul',o:['text-base','text-xl','text-2xl'],v:1}
];
const BP=[['sm',640],['md',768],['lg',1024],['xl',1280]];
const CSSNAMA=p=>p.replace(/[A-Z]/g,c=>'-'+c.toLowerCase());

function twPilih(k){const g=TW_GRUP.find(x=>x.k===k);return g.o[g.v]}
/* pasang kelas ke elemen sesuai lebar; kembalikan daftar kelas yang dipakai */
function twTerap(el,kelas,w){
 el.removeAttribute('style');
 kelas.split(/\s+/).filter(Boolean).forEach(c=>{
  const [pre,nama]=c.includes(':')?c.split(':'):[null,c];
  if(pre){const bp=BP.find(b=>b[0]===pre);if(!bp||w<bp[1])return}
  const d=TW[nama];if(d)el.style[d[0]]=d[1];
 });
}
function twCss(daftar){
 const biasa=[],md=[],sudah=new Set();
 daftar.join(' ').split(/\s+/).filter(Boolean).forEach(c=>{
  if(sudah.has(c))return;sudah.add(c);
  const [pre,nama]=c.includes(':')?c.split(':'):[null,c];const d=TW[nama];if(!d)return;
  const aturan=`.${pre?pre+'\\:':''}${nama} { ${CSSNAMA(d[0])}: ${d[1]}; }`;
  (pre?md:biasa).push(aturan);
 });
 return '/* CSS yang dibuat Tailwind untuk kelas ini */\n'+biasa.join('\n')+(md.length?'\n\n@media (width >= 48rem) {\n'+md.map(x=>'  '+x).join('\n')+'\n}':'');
}

function renderTw(){
 const w=+$('#twW').value;
 $('#twWv').textContent=w+'px';
 $('#twBp').innerHTML=BP.map(([n,px])=>`<span class="${w>=px?'on':''}">${n} ${px}</span>`).join('');
 const lay=twPilih('lay');
 const kartu=[lay,twPilih('pad'),twPilih('gap'),twPilih('bg'),twPilih('rad'),twPilih('sh'),twPilih('mw'),'mx-auto'].join(' ');
 const gambar=lay.includes('md:')?'h-32 w-full md:w-40':lay.includes('flex-row')?'h-32 w-40':'h-32 w-full';
 const judul=twPilih('tx');
 const out=$('#twOut');out.style.width=w+'px';out.style.background='#f8fafc';out.style.padding='16px';
 out.innerHTML=`<div id="twKartu"><div class="twimg" id="twImg">✎</div><div><h3 id="twJudul" style="font-weight:700;color:#1e293b;margin:0">Buku Tulis A5</h3><p style="font-size:.875rem;color:#64748b;margin:.25rem 0 0">Isi 58 lembar, kertas 70 gsm, cocok untuk catatan kuliah.</p><button class="twbtn">Beli</button></div></div>`;
 twTerap($('#twKartu'),kartu,w);twTerap($('#twImg'),gambar,w);twTerap($('#twJudul'),judul,w);
 $('#twImg').style.borderRadius='6px';$('#twJudul').style.fontWeight='700';$('#twJudul').style.color='#1e293b';
 $('#twJsx').innerHTML='<code>'+esc(`<div className="${kartu}">
  <div className="${gambar} rounded-md bg-sky-400" />
  <div>
    <h3 className="${judul} font-bold text-slate-800">
      Buku Tulis A5
    </h3>
    <p className="text-sm text-slate-500">Isi 58 lembar…</p>
    <button className="mt-4 px-4 py-2 rounded-lg bg-sky-600
      text-white font-semibold hover:bg-sky-700">
      Beli
    </button>
  </div>
</div>`)+'</code>';
 $('#twCss').innerHTML='<code>'+esc(twCss([kartu,gambar,judul]))+'</code>';
}

$('#twChips').innerHTML=TW_GRUP.map(g=>`<div class="grp"><span>${esc(g.t)}</span><div role="group" aria-label="${esc(g.t)}">${g.o.map((o,i)=>`<button class="chip ${i===g.v?'on':''}" data-tw="${g.k}" data-i="${i}" aria-pressed="${i===g.v}">${esc(o)}</button>`).join('')}</div></div>`).join('');
$('#twChips').addEventListener('click',e=>{
 const b=e.target.closest('[data-tw]');if(!b)return;
 const g=TW_GRUP.find(x=>x.k===b.dataset.tw);g.v=+b.dataset.i;
 b.parentElement.querySelectorAll('.chip').forEach((c,i)=>{c.classList.toggle('on',i===g.v);c.setAttribute('aria-pressed',i===g.v)});
 renderTw();
});
$('#twW').addEventListener('input',renderTw);
renderTw();
