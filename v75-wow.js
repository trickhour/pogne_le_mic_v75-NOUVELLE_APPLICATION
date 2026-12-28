(()=>{
  let ctx;
  function sound(kind='click'){
    try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';const now=ctx.currentTime;o.frequency.setValueAtTime(kind==='success'?420:kind==='fail'?130:260,now);o.frequency.exponentialRampToValueAtTime(kind==='success'?980:kind==='fail'?75:520,now+.22);g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(.14,now+.02);g.gain.exponentialRampToValueAtTime(.0001,now+.28);o.connect(g).connect(ctx.destination);o.start(now);o.stop(now+.3)}catch{}
  }
  function wow(){const f=document.createElement('div');f.className='wowFlash';document.body.append(f);setTimeout(()=>f.remove(),500);for(let i=0;i<26;i++){const c=document.createElement('i');c.className='wowConfetti';c.style.left='50%';c.style.top='35%';c.style.background=['#ffe58b','#ff4fc8','#54e9ff','#a876ff'][i%4];c.style.setProperty('--x',`${(Math.random()-.5)*90}vw`);c.style.setProperty('--y',`${(Math.random()-.2)*80}vh`);document.body.append(c);setTimeout(()=>c.remove(),1300)}}
  const art={classic:'classic',time:'time',duel:'duel',jackpot:'jackpot',wild:'wild',recognition:'recognition',tournament:'tournament',showtime:'showtime',together:'together'};
  function paintIcons(){document.querySelectorAll('.p33mode[data-id]').forEach(card=>{const icon=card.querySelector('.p33modeicon');const name=art[card.dataset.id];if(icon&&name){icon.style.setProperty('background-image',`url("mode-icons/${name}.png")`,'important');icon.style.setProperty('background-color','transparent','important');icon.style.setProperty('background-size','contain','important');icon.style.setProperty('background-position','center','important');icon.style.setProperty('background-repeat','no-repeat','important')}})}
  paintIcons();new MutationObserver(paintIcons).observe(document.body,{childList:true,subtree:true});
  document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sound('click');if(/nouvelle|lancer|commencer|start|piger/i.test(b.textContent))wow()},{passive:true});
})();
