(()=>{
  const art={classic:'classic',time:'time',duel:'duel',jackpot:'jackpot',wild:'wild',recognition:'recognition',tournament:'tournament',showtime:'showtime',together:'together'};
  function apply(){
    document.querySelectorAll('.p40modes .p33mode[data-id]').forEach(card=>{
      const id=card.dataset.id,name=art[id],icon=card.querySelector('.p33modeicon'),copy=card.querySelector('.p33modecopy'),title=copy?.querySelector('strong'),desc=copy?.querySelector('span');
      if(icon&&name){icon.style.setProperty('background-image',`url("mode-icons/${name}.png")`,'important');icon.style.setProperty('background-color','transparent','important');icon.style.setProperty('background-size','contain','important');icon.style.setProperty('background-repeat','no-repeat','important');icon.textContent=''}
      card.style.setProperty('height','auto','important');card.style.setProperty('min-height','145px','important');card.style.setProperty('overflow','visible','important');
      if(copy){copy.style.setProperty('min-width','0','important');copy.style.setProperty('overflow','visible','important')}
      if(title){title.style.setProperty('display','block','important');title.style.setProperty('background','none','important');title.style.setProperty('-webkit-text-fill-color','#fff0b0','important');title.style.setProperty('color','#fff0b0','important');title.style.setProperty('font-size','clamp(.9rem,2vw,1.45rem)','important');title.style.setProperty('line-height','1.12','important');title.style.setProperty('white-space','normal','important');title.style.setProperty('overflow','visible','important');title.style.setProperty('text-shadow','0 2px 0 #6a2446,0 0 8px #ff41d8','important')}
      if(desc){desc.style.setProperty('white-space','normal','important');desc.style.setProperty('overflow','visible','important')}
    });
  }
  apply();new MutationObserver(apply).observe(document.body,{childList:true,subtree:true});
})();
