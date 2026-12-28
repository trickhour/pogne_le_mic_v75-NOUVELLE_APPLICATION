/* Présentation des catégories et désactivation complète des voix. */
(()=>{
  const style=document.createElement('style');style.textContent='.categoryIntroPatrick{margin:16px 0}.categoryHelpList{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin-top:12px}.categoryHelpList div{padding:10px;border:1px solid #7e5b9b;border-radius:12px;background:#211537}.categoryHelpList span{display:block;font-size:.85em;margin-top:4px;color:#eadcf1}';document.head.append(style);
  try{window.speechSynthesis?.cancel();window.POGNE_DISABLE_ROBOT_HOST=true;const c=JSON.parse(localStorage.getItem('pogne-v33-config')||'{}');c.voice=false;c.roastVoice=false;c.roastBrowserFallback=false;localStorage.setItem('pogne-v33-config',JSON.stringify(c))}catch{}
  const descriptions={
    '50':'Chantez une chanson des années 1950 contenant le mot.',
    '60':'Chantez une chanson des années 1960 contenant le mot.',
    '70':'Chantez une chanson des années 1970 contenant le mot.',
    '80':'Chantez une chanson des années 1980 contenant le mot.',
    '90':'Chantez une chanson des années 1990 contenant le mot.',
    '2000':'Chantez une chanson des années 2000 contenant le mot.',
    '2010':'Chantez une chanson des années 2010 contenant le mot.',
    '2020':'Chantez une chanson récente contenant le mot.',
    'Chansons d’amour':'Trouvez une chanson d’amour qui contient le mot.',
    'Chansons de rupture':'Trouvez une chanson de rupture qui contient le mot.',
    'Chansons pour enfants':'Trouvez une chanson pour enfants ou un dessin animé.',
    'Noël francophone':'Trouvez une chanson de Noël en français.',
    'Noël anglophone':'Trouvez une chanson de Noël en anglais.',
    'Party québécois':'Trouvez une chanson québécoise parfaite pour faire lever le party.',
    'Rock classique':'Trouvez une chanson de rock classique.',
    'Pop internationale':'Trouvez une chanson pop connue de partout dans le monde.',
    'Dance':'Trouvez une chanson dance ou disco qui donne envie de bouger.',
    'Rap québécois':'Trouvez une chanson de rap québécois.',
    'Rap français':'Trouvez une chanson de rap francophone.',
    'Country moderne':'Trouvez une chanson country moderne.',
    'Soul':'Trouvez une chanson soul avec le mot.',
    'Ballades françaises':'Trouvez une grande ballade française.',
    'Incontournables québécois':'Trouvez une chanson québécoise que presque tout le monde connaît.'
  };
  const explain=()=>{
    const root=document.querySelector('#p33App')||document.body;
    const panel=root.querySelector('.categoryIntroPatrick');
    const setup=root.querySelector('[data-screen="setup"]')||root.querySelector('.p33cats')?.closest('.p33grid')||root.querySelector('#themeChips16')?.parentElement;
    if(!setup||panel)return;
    const chips=root.querySelector('#themeChips16,.configChips246,.p33cats');
    if(chips){chips.style.setProperty('display','grid','important');chips.style.setProperty('grid-template-columns','repeat(auto-fit,minmax(150px,1fr))','important');chips.style.setProperty('max-height','420px','important');chips.style.setProperty('overflow-y','auto','important');}
    const box=document.createElement('section');box.className='p33panel categoryIntroPatrick';
    const cats=[...root.querySelectorAll('.p33cats button,.configChips246 button,#themeChips16 button')]
      .map(b=>b.textContent.trim()).filter(Boolean);
    box.innerHTML='<h2>Comment jouer</h2><p>Choisis les catégories avec les cases. Pendant la partie, la roue pigera seulement dans les catégories cochées.</p><p><strong>Règle générale :</strong> le mot affiché doit se retrouver dans une chanson chantée par l’équipe. Les catégories servent à choisir le style de chanson.</p>'+
      (cats.length?'<div class="categoryHelpList">'+cats.map(c=>'<div><strong>'+c.replace(/[&<>]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[m]))+'</strong><span>'+((descriptions[c]||'Trouvez une chanson de cette catégorie qui contient le mot affiché.') .replace(/[&<>]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[m])))+'</span></div>').join('')+'</div>':'<p>Les cases de catégories apparaîtront juste en dessous.</p>');
    (root.querySelector('.p33hero')||root.querySelector('#themeChips16')?.parentElement||setup).after(box);
  };
  const cleanVoices=()=>document.querySelectorAll('button,label,p,h3').forEach(el=>{if(/voix de l.?animateur|répliques humoristiques audio|voix du navigateur|écouter marius|tester une réplique/i.test(el.textContent||''))el.style.display='none'});
  explain();cleanVoices();new MutationObserver(()=>{explain();cleanVoices()}).observe(document.body,{childList:true,subtree:true});
})();
