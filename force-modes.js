(()=>{
  const art={classic:'classic',time:'time',duel:'duel',jackpot:'jackpot',wild:'wild',recognition:'recognition',recognize:'recognition',tournament:'tournament',showtime:'showtime',together:'together'};
  function apply(){
    document.querySelectorAll('.p40modes .p33mode[data-id],.p33modes .p33mode[data-id],#modes18 button').forEach((card,index)=>{
      const ids=['classic','time','duel','jackpot','wild','recognition','tournament','showtime','together'];
      const id=card.dataset.id||ids[index],name=art[id],icon=card.querySelector('.p33modeicon')||card.querySelector('img'),copy=card.querySelector('.p33modecopy')||card,title=copy?.querySelector('strong')||card.querySelector('strong'),desc=copy?.querySelector('span')||card.querySelector('small');
      if(icon&&name){icon.style.setProperty('background-image',`url("mode-icons/${name}.png")`,'important');icon.style.setProperty('background-color','transparent','important');icon.style.setProperty('background-size','contain','important');icon.style.setProperty('background-repeat','no-repeat','important');icon.textContent=''}
      card.style.setProperty('height','auto','important');card.style.setProperty('min-height','145px','important');card.style.setProperty('overflow','visible','important');
      if(copy){copy.style.setProperty('min-width','0','important');copy.style.setProperty('overflow','visible','important')}
      if(title){title.style.setProperty('display','block','important');title.style.setProperty('background','none','important');title.style.setProperty('-webkit-text-fill-color','#fff0b0','important');title.style.setProperty('color','#fff0b0','important');title.style.setProperty('font-size','clamp(.9rem,2vw,1.45rem)','important');title.style.setProperty('line-height','1.12','important');title.style.setProperty('white-space','normal','important');title.style.setProperty('overflow','visible','important');title.style.setProperty('text-shadow','0 2px 0 #6a2446,0 0 8px #ff41d8','important')}
      if(desc){desc.style.setProperty('white-space','normal','important');desc.style.setProperty('overflow','visible','important')}
    });
  }
  apply();new MutationObserver(apply).observe(document.body,{childList:true,subtree:true});
})();
