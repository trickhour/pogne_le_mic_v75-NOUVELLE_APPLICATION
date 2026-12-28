/* Interface finale : catégories compactes et cochables, sans panneau ajouté. */
(()=>{
  try{window.speechSynthesis?.cancel();window.POGNE_DISABLE_ROBOT_HOST=true;const c=JSON.parse(localStorage.getItem('pogne-v33-config')||'{}');c.voice=false;c.roastVoice=false;c.roastBrowserFallback=false;localStorage.setItem('pogne-v33-config',JSON.stringify(c))}catch{}
  const css=document.createElement('style');css.textContent='.categoryIntroPatrick,.categoryHelpList,.categoryPickTitle,.categoryPickHelp{display:none!important}.categoryChoiceList{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:6px;max-height:360px;overflow-y:auto;padding:3px}.categoryChoiceList button{min-height:38px!important;padding:7px 9px!important;text-align:left!important;font-size:12px!important}.categoryChoiceList button[aria-pressed="true"]{border-color:#70f9e7!important;box-shadow:0 0 9px #70f9e766!important}';document.head.append(css);
  function apply(){
    document.querySelectorAll('.categoryIntroPatrick,.categoryHelpList,.categoryPickTitle,.categoryPickHelp').forEach(e=>e.remove());
    const list=document.querySelector('#themeChips16,.p33cats,.configChips246');if(!list)return;
    list.classList.add('categoryChoiceList');
    list.querySelectorAll('button').forEach(b=>{if(!b.dataset.label)b.dataset.label=b.textContent.replace(/^☐ |^☑ /,'').trim();b.textContent=(b.getAttribute('aria-pressed')==='true'?'☑ ':'☐ ')+b.dataset.label});
    document.querySelectorAll('button,label,p,h3').forEach(el=>{if(/voix de l.?animateur|répliques humoristiques audio|voix du navigateur|écouter marius|tester une réplique/i.test(el.textContent||''))el.style.display='none'});
  }
  apply();new MutationObserver(apply).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});
})();
