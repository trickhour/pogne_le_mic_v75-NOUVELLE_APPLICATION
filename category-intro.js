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
    const select=document.getElementById('theme');
    if(select&&select.options.length&&list.dataset.builtCount!==String(select.options.length)){
      list.replaceChildren();
      [...select.options].forEach((option,index)=>{
        const b=document.createElement('button');b.type='button';b.dataset.value=option.value;b.dataset.label=option.textContent.trim();
        const sync=()=>{b.setAttribute('aria-pressed',String(option.selected));b.textContent=(option.selected?'☑ ':'☐ ')+b.dataset.label};
        b.onclick=()=>{if(index===0){[...select.options].forEach((o,i)=>o.selected=i===0)}else{option.selected=!option.selected;select.options[0].selected=![...select.options].slice(1).some(o=>o.selected)}select.dispatchEvent(new Event('change',{bubbles:true}));sync();list.querySelectorAll('button').forEach(x=>{const o=[...select.options].find(y=>y.value===x.dataset.value);if(o)x.setAttribute('aria-pressed',String(o.selected))})};
        list.append(b);sync();
      });
      list.dataset.builtCount=String(select.options.length);
    }
  };
  showCategories();setTimeout(showCategories,500);setTimeout(showCategories,1500);
})();
