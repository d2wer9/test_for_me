(()=>{let t;try{t=localStorage.getItem('oop-theme')}catch(e){}
document.documentElement.dataset.theme=t||'light';
addEventListener('DOMContentLoaded',()=>{document.getElementById('theme').onclick=()=>{
  const d=document.documentElement.dataset;d.theme=d.theme==='dark'?'light':'dark';
  try{localStorage.setItem('oop-theme',d.theme)}catch(e){}
}})})();
