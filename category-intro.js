/* Sélection simple des catégories; aucune voix ni carte explicative. */
(()=>{
  try{window.speechSynthesis?.cancel();window.POGNE_DISABLE_ROBOT_HOST=true;const c=JSON.parse(localStorage.getItem('pogne-v33-config')||'{}');c.voice=false;c.roastVoice=false;c.roastBrowserFallback=false;localStorage.setItem('pogne-v33-config',JSON.stringify(c))}catch{}
  const style=document.createElement('style');style.textContent='.categoryIntroPatrick,.categoryHelpList{display:none!important}.categoryPickTitle{margin:14px 0 6px;color:#ffdc8a}.categoryPickHelp{margin:0 0 8px;color:#eadcf1}.categoryChoiceList{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:7px;max-height:420px;overflow-y:auto;padding:4px}.categoryChoiceList button{min-height:42px;text-align:left;padding:8px 10px!important}.categoryChoiceList button[aria-pressed="true"]{border-color:#70f9e7!important;box-shadow:0 0 10px #70f9e766!important}';document.head.append(style);
  function apply(){
    document.querySelectorAll('.categoryIntroPatrick,.categoryHelpList').forEach(e=>e.remove());
    const list=document.querySelector('#themeChips16,.p33cats,.configChips246');if(!list)return;
    list.classList.add('categoryChoiceList');
    const parent=list.closest('section')||list.parentElement;
    if(parent&&!parent.querySelector('.categoryPickTitle')){const h=document.createElement('h3');h.className='categoryPickTitle';h.textContent='Coche les catégories à utiliser';const p=document.createElement('p');p.className='categoryPickHelp';p.textContent='Une ou plusieurs catégories. La roue pigera seulement dans celles cochées.';list.before(h,p)}
    list.querySelectorAll('button').forEach(b=>{if(!b.dataset.categoryLabel)b.dataset.categoryLabel=b.textContent.replace(/^☐ |^☑ /,'').trim();const checked=b.getAttribute('aria-pressed')==='true';b.textContent=(checked?'☑ ':'☐ ')+b.dataset.categoryLabel;b.setAttribute('aria-label',(checked?'Catégorie cochée : ':'Cocher la catégorie : ')+b.dataset.categoryLabel)});
    document.querySelectorAll('button,label,p,h3').forEach(el=>{if(/voix de l.?animateur|répliques humoristiques audio|voix du navigateur|écouter marius|tester une réplique/i.test(el.textContent||''))el.style.display='none'});
  }
  apply();new MutationObserver(apply).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});
})();
