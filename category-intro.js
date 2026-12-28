/* Voix désactivées; aucune modification de la mise en page. */
(()=>{
  const css=document.createElement('style');css.textContent='#pogneCategoryChoices{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:6px;max-height:360px;overflow-y:auto;padding:4px;margin-top:8px}#pogneCategoryChoices button{min-height:38px;padding:7px 9px;text-align:left;font-size:12px}#pogneCategoryChoices button[aria-pressed="true"]{border-color:#70f9e7!important;box-shadow:0 0 9px #70f9e766!important}';document.head.append(css);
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
    if(!document.getElementById('pogneCategoryChoices')){
      const anchor=[...document.querySelectorAll('label,h3,p')].find(e=>/Rechercher une catégorie/i.test(e.textContent||''))||[...document.querySelectorAll('input')].find(e=>/Rechercher une catégorie/i.test(e.placeholder||''));
      const data=Array.isArray(window.POGNE33_DATA)?window.POGNE33_DATA:[];
      const cats=[...new Map(data.map(x=>[x.category,x.categoryLabel||x.category])).entries()];
      if(anchor&&cats.length){
        const box=document.createElement('div');box.id='pogneCategoryChoices';box.className='categoryChoiceList';
        const saved=(()=>{try{return JSON.parse(localStorage.getItem('pogne-v33-config')||'{}').categories||[]}catch{return[]}})();const selected=new Set(saved);
        cats.forEach(([id,label])=>{const b=document.createElement('button');b.type='button';b.dataset.category=id;b.textContent=(selected.has(id)?'☑ ':'☐ ')+label;b.setAttribute('aria-pressed',String(selected.has(id)));b.onclick=()=>{if(selected.has(id))selected.delete(id);else selected.add(id);const vals=[...selected];b.textContent=(selected.has(id)?'☑ ':'☐ ')+label;b.setAttribute('aria-pressed',String(selected.has(id)));try{const c=JSON.parse(localStorage.getItem('pogne-v33-config')||'{}');c.categories=vals;localStorage.setItem('pogne-v33-config',JSON.stringify(c))}catch{};if(select){[...select.options].forEach(o=>{if(o.value===id)o.selected=selected.has(id)});select.dispatchEvent(new Event('change',{bubbles:true}))}};box.append(b)});
        (anchor.closest('label')||anchor).after(box);
      }
    }
  };
  showCategories();setTimeout(showCategories,500);setTimeout(showCategories,1500);let tries=0;const categoryPoll=setInterval(()=>{showCategories();if(++tries>30)clearInterval(categoryPoll)},500);
})();
