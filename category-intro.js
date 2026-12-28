/* Voix désactivées; aucune modification de la mise en page. */
(()=>{
  try{
    window.POGNE_DISABLE_ROBOT_HOST=true;
    window.speechSynthesis?.cancel();
    const c=JSON.parse(localStorage.getItem('pogne-v33-config')||'{}');
    c.voice=false;c.roastVoice=false;c.roastBrowserFallback=false;
    localStorage.setItem('pogne-v33-config',JSON.stringify(c));
  }catch{}
  const showCategories=()=>{
    const list=document.getElementById('themeChips16')||document.querySelector('.p33cats')||document.querySelector('.configChips246');
    if(!list)return;
    list.style.setProperty('display','grid','important');
    list.style.setProperty('grid-template-columns','repeat(auto-fit,minmax(145px,1fr))','important');
    list.style.setProperty('max-height','360px','important');
    list.style.setProperty('overflow-y','auto','important');
  };
  showCategories();setTimeout(showCategories,500);setTimeout(showCategories,1500);
})();
