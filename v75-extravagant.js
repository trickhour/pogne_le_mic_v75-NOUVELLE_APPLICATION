(()=>{
  document.body.classList.add('v75-extravagant');
  const lights=document.createElement('div');lights.id='v75StageLights';
  for(let i=0;i<42;i++){const s=document.createElement('i');s.style.left=(Math.random()*100)+'%';s.style.animationDelay=(-Math.random()*3)+'s';s.style.animationDuration=(2.2+Math.random()*2.8)+'s';lights.append(s)}
  document.body.append(lights);
  const app=document.querySelector('#p33App');
  function banner(){if(!app||document.getElementById('v75StageBanner'))return;const b=document.createElement('div');b.id='v75StageBanner';b.textContent='✦ POGNE LE MIC! · LE PARTY MUSICAL ULTIME · ✦';app.prepend(b)}
  banner();
  new MutationObserver(()=>banner()).observe(document.body,{childList:true,subtree:true});
  document.addEventListener('click',e=>{const b=e.target.closest('button,.p33button');if(!b)return;b.animate([{filter:'brightness(2)',transform:'scale(1.06)'},{filter:'brightness(1)',transform:'scale(1)'}],{duration:360,easing:'ease-out'})},{passive:true});
  const appRoot=document.querySelector('#p33App');
  const textTargets='h1,h2,h3,.p33word,.p33mission,.p53hostCaption p,.p40version';
  function animateText(root){root.querySelectorAll?.(textTargets).forEach(el=>{el.classList.remove('v75TextPop');void el.offsetWidth;el.classList.add('v75TextPop')})}
  if(appRoot){new MutationObserver(()=>animateText(appRoot)).observe(appRoot,{childList:true,subtree:true});animateText(appRoot)}
})();
