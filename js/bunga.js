/* bunga.js — hiasan untuk tema Cute (dinyalakan/dimatikan oleh tema.js):
   1. bunga-bunga lucu (berwajah) yang bergoyang/berputar di header, pita modul, kamus, penutup
      (selalu dibuat, tapi disembunyikan CSS saat tema Default)
   2. kelopak sakura, bunga kecil, dan daun musim gugur yang berjatuhan di latar (canvas #gugur)
      hanya berjalan saat tema Cute: bungaNyala() / bungaMati()
   Ubah jumlah lewat JUMLAH_MAKS, warna lewat WARNA, transparansi lewat OPASITAS. */

const JUMLAH_MAKS=46;
const WARNA={
 kelopak:['#ffd6e6','#ffc4da','#ffe4ee','#ffcfe0','#fff0f5'],   // pink pastel terang
 daun:['#ffd2b0','#ffc9a8','#ffe0b8','#ffcbb5','#fdd9c4'],      // peach / amber muda
 bunga:[['#ffffff','#fff1c4'],['#ffe1ec','#fff6d6'],['#efe2ff','#fff1c4']]
};
const OPASITAS=[.25,.5]; // tiap kelopak dapat opasitas acak di antara dua angka ini
const gerakOK=!matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. bunga hiasan ---------- */
function bungaSVG(kelopak,tengah,jml,wajah){
 let p='';
 for(let i=0;i<jml;i++)p+=`<ellipse cx="50" cy="25" rx="15" ry="23" fill="${kelopak}" stroke="rgba(90,36,64,.12)" stroke-width="2" transform="rotate(${i*360/jml} 50 50)"/>`;
 const muka=wajah?`<circle cx="44" cy="48" r="2.6" fill="#5a2440"/><circle cx="56" cy="48" r="2.6" fill="#5a2440"/><path d="M44 55 Q50 60 56 55" stroke="#5a2440" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="39" cy="54" r="3" fill="#ff8fb8" opacity=".7"/><circle cx="61" cy="54" r="3" fill="#ff8fb8" opacity=".7"/>`:'';
 return `<svg viewBox="0 0 100 100" aria-hidden="true">${p}<circle cx="50" cy="50" r="15" fill="${tengah}"/>${muka}</svg>`;
}
const HIASAN=[
 ['.top',[{t:'70px',r:'3%',s:92,k:'#ff8fb8',c:'#ffd166',n:5,w:1,a:'bob'},{t:'170px',r:'14%',s:44,k:'#d8b9ff',c:'#fff1a8',n:6,a:'spin'},{t:'90px',r:'24%',s:30,k:'#ffffff',c:'#ffd166',n:5,a:'bob'}]],
 ['#express .mhead',[{b:'-26px',r:'6%',s:120,k:'#ffffff',c:'#ffd166',n:5,w:1,a:'bob'},{t:'18px',r:'22%',s:42,k:'#ffd1e0',c:'#ff8f6b',n:6,a:'spin'}]],
 ['#prisma .mhead',[{b:'-20px',r:'4%',s:110,k:'#ffd1e0',c:'#fff1a8',n:6,w:1,a:'bob'},{t:'22px',r:'20%',s:38,k:'#ffffff',c:'#ffd166',n:5,a:'spin'}]],
 ['#react .mhead',[{b:'-24px',r:'6%',s:116,k:'#ffffff',c:'#ffb3cf',n:5,w:1,a:'bob'},{t:'16px',r:'21%',s:40,k:'#ffd1e0',c:'#ffd166',n:5,a:'spin'}]],
 ['#api .mhead',[{b:'-22px',r:'5%',s:112,k:'#ffd1e0',c:'#ffd166',n:6,w:1,a:'bob'},{t:'20px',r:'22%',s:40,k:'#ffffff',c:'#b5f0d0',n:5,a:'spin'}]],
 ['#router .mhead',[{b:'-24px',r:'7%',s:114,k:'#ffffff',c:'#ff8fb8',n:5,w:1,a:'bob'},{t:'18px',r:'20%',s:38,k:'#fff1a8',c:'#ff8fb8',n:6,a:'spin'}]],
 ['#tailwind .mhead',[{b:'-20px',r:'5%',s:110,k:'#d6f5e3',c:'#ffd166',n:6,w:1,a:'bob'},{t:'20px',r:'21%',s:40,k:'#ffffff',c:'#ffb3cf',n:5,a:'spin'}]],
 ['#proyek .mhead',[{b:'-24px',r:'6%',s:118,k:'#ffffff',c:'#ffd166',n:5,w:1,a:'bob'},{t:'18px',r:'22%',s:40,k:'#ffb3cf',c:'#fff1a8',n:6,a:'spin'}]],
 ['.kamus',[{t:'24px',r:'4%',s:80,k:'#ff8fb8',c:'#ffd166',n:6,w:1,a:'bob'}]],
 ['.finale',[{t:'30px',r:'5%',s:86,k:'#ffb3cf',c:'#ffd166',n:5,w:1,a:'bob'},{b:'40px',r:'16%',s:36,k:'#d8b9ff',c:'#fff1a8',n:6,a:'spin'}]]
];
HIASAN.forEach(([sel,list])=>{
 const box=document.querySelector(sel);if(!box)return;
 if(getComputedStyle(box).position==='static')box.style.position='relative';
 list.forEach((d,i)=>{
  const el=document.createElement('div');el.className='deco '+d.a;
  el.style.width=el.style.height=`clamp(${Math.round(d.s*.5)}px,${(d.s/12).toFixed(1)}vw,${d.s}px)`;
  if(d.t)el.style.top=d.t;if(d.b)el.style.bottom=d.b;el.style.right=d.r;
  el.style.animationDelay=(-i*1.3)+'s';
  el.innerHTML=bungaSVG(d.k,d.c,d.n,d.w);box.prepend(el);
 });
});

/* ---------- 2. kelopak & daun berguguran ---------- */
let cv=null,cx=null,W=0,H=0,dpr=1,partikel=[],rafId=0,lalu=0;
const acak=(a,b)=>a+Math.random()*(b-a);
const pilih=a=>a[Math.floor(Math.random()*a.length)];
function buatPartikel(diAtas){
 const r=Math.random(),jenis=r<.45?'kelopak':r<.65?'bunga':'daun';
 const fl=pilih(WARNA.bunga);
 return {jenis,x:acak(0,W),y:diAtas?acak(-60,-10):acak(0,H),s:jenis==='bunga'?acak(6,10):acak(6,13),
  vy:acak(22,55),amp:acak(14,40),fq:acak(.6,1.4),ph:acak(0,6.28),rot:acak(0,6.28),vr:acak(-1.2,1.2),
  fs:acak(1,2.6),warna:jenis==='daun'?pilih(WARNA.daun):jenis==='kelopak'?pilih(WARNA.kelopak):fl[0],tengah:fl[1],op:acak(OPASITAS[0],OPASITAS[1])};
}
function ukur(){
 if(!cv)return;
 dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;
 cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
 const target=Math.min(JUMLAH_MAKS,Math.round(W*H/26000)+10);
 while(partikel.length<target)partikel.push(buatPartikel(false));
 partikel.length=target;
 if(!gerakOK)partikel.forEach(p=>gambar(p,0));
}
function gambar(p,t){
 const flip=Math.cos(t*p.fs+p.ph);
 cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);cx.scale(Math.max(Math.abs(flip),.25),1);
 cx.globalAlpha=p.op;cx.fillStyle=p.warna;const s=p.s;
 cx.beginPath();
 if(p.jenis==='kelopak'){ // kelopak sakura dengan lekukan di ujung
  cx.moveTo(0,s);cx.bezierCurveTo(s*1.05,s*.35,s*.75,-s*.85,s*.2,-s);cx.lineTo(0,-s*.72);cx.lineTo(-s*.2,-s);cx.bezierCurveTo(-s*.75,-s*.85,-s*1.05,s*.35,0,s);cx.fill();
 }else if(p.jenis==='daun'){ // daun dengan tulang daun
  cx.moveTo(0,-s);cx.quadraticCurveTo(s*.9,0,0,s);cx.quadraticCurveTo(-s*.9,0,0,-s);cx.fill();
  cx.strokeStyle='rgba(255,255,255,.7)';cx.lineWidth=1;cx.beginPath();cx.moveTo(0,-s*.8);cx.lineTo(0,s*1.25);cx.stroke();
 }else{ // bunga kecil 5 kelopak
  for(let i=0;i<5;i++){const a=i*1.2566;cx.moveTo(Math.cos(a)*s*.55+s*.42,Math.sin(a)*s*.55);cx.arc(Math.cos(a)*s*.55,Math.sin(a)*s*.55,s*.42,0,6.29)}
  cx.fill();cx.fillStyle=p.tengah;cx.beginPath();cx.arc(0,0,s*.32,0,6.29);cx.fill();
 }
 cx.restore();
}
function jalan(now){
 const t=now/1000,dt=Math.min((now-lalu)/1000||0,.05);lalu=now;
 cx.clearRect(0,0,W,H);
 for(const p of partikel){
  p.y+=p.vy*dt;p.x+=Math.sin(t*p.fq+p.ph)*p.amp*dt+8*dt;p.rot+=p.vr*dt;
  if(p.y>H+24||p.x>W+30){Object.assign(p,buatPartikel(true))}
  gambar(p,t);
 }
 rafId=requestAnimationFrame(jalan);
}
const ukurRO=new ResizeObserver(()=>ukur());
function bungaNyala(){
 if(cv)return;
 cv=document.createElement('canvas');cv.id='gugur';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
 cx=cv.getContext('2d');partikel=[];ukur();ukurRO.observe(document.documentElement);
 if(gerakOK){lalu=performance.now();rafId=requestAnimationFrame(jalan)}
 else{partikel.length=Math.min(partikel.length,14);partikel.forEach(p=>gambar(p,0))} // tanpa animasi: beberapa kelopak diam
}
function bungaMati(){
 if(!cv)return;
 cancelAnimationFrame(rafId);ukurRO.disconnect();cv.remove();cv=null;cx=null;partikel=[];
}
