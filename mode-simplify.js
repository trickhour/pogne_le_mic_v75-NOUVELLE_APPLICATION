/* Modes kept reliable without automatic song playback. */
(function(){
  const hidden=new Set(['time','recognize','recognition','showtime']);
  function apply(){
    document.querySelectorAll('[data-action="mode"][data-id],.p33mode[data-id]').forEach(card=>{
      if(hidden.has(card.dataset.id)) card.hidden=true;
    });
    document.querySelectorAll('.p33mode').forEach(card=>{
      const text=(card.textContent||'').toLowerCase();
      if(/reconnaissance musicale|machine à remonter|soirée complète/.test(text)) card.hidden=true;
    });
  }
  apply();
  new MutationObserver(apply).observe(document.body,{childList:true,subtree:true});
})();
