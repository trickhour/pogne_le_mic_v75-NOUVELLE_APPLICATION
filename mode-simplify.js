/* Modes kept reliable without automatic song playback. */
(function(){
  const hidden=new Set(['time','recognize','recognition','showtime']);
  try{
    const raw=localStorage.getItem('pogne-v33-config');
    if(raw){const cfg=JSON.parse(raw);if(hidden.has(cfg.mode)){cfg.mode='classic';localStorage.setItem('pogne-v33-config',JSON.stringify(cfg));}}
  }catch{}
  function apply(){
    document.querySelectorAll('[data-action="mode"][data-id],.p33mode[data-id]').forEach(card=>{
      if(hidden.has(card.dataset.id)){card.hidden=true;card.style.setProperty('display','none','important');}
    });
    document.querySelectorAll('.p33mode').forEach(card=>{
      const text=(card.textContent||'').toLowerCase();
      if(/reconnaissance musicale|machine à remonter|soirée complète/.test(text)){card.hidden=true;card.style.setProperty('display','none','important');}
    });
  }
  apply();
  new MutationObserver(apply).observe(document.body,{childList:true,subtree:true});
})();
