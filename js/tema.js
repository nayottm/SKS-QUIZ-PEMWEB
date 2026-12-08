/* tema.js — tombol pilih tema di bagian atas: Default / Cute.
   Tema Cute = class "cute" di <html> (lihat css/cute.css) + bunga berguguran (js/bunga.js).
   Pilihan disimpan di localStorage dengan kunci TEMA_KEY, jadi tetap sama saat halaman dibuka lagi.
   Dimuat PALING TERAKHIR. */

const TEMA_KEY='pemweb-tema';
function setTema(t){
 const cute=t==='cute';
 document.documentElement.classList.toggle('cute',cute);
 $$('#tema button').forEach(b=>{const on=b.dataset.tema===t;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 try{localStorage.setItem(TEMA_KEY,t)}catch(e){}
 cute?bungaNyala():bungaMati();
 renderNews();          // warna kartu berita ikut tema
 placeTrain(trainAt);   // lebar label kereta bisa berubah
}
$('#tema').addEventListener('click',e=>{const b=e.target.closest('[data-tema]');if(b)setTema(b.dataset.tema)});
setTema(document.documentElement.classList.contains('cute')?'cute':'default');
if(document.fonts)document.fonts.ready.then(()=>placeTrain(trainAt));
