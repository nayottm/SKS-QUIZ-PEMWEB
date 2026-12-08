/* utils.js — fungsi bantu yang dipakai semua file JS lain.
   Dimuat PERTAMA di index.html. Semua const di sini bisa dipakai file lain
   karena semuanya script biasa (bukan module). */

// $('#id') = querySelector, $$('.kelas') = querySelectorAll dalam bentuk array
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='pemweb-modul-v1';
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
saved.quiz=saved.quiz||{};saved.sort=saved.sort||{};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep=ms=>new Promise(r=>setTimeout(r,reduce?0:ms));
const rp=n=>'Rp'+Number(n).toLocaleString('id-ID');
