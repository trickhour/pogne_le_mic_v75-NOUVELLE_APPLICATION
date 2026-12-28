/* Roue musicale réactivée — version classique du jeu. */
(()=>{
  const restore=()=>{
    for(const el of document.querySelectorAll('#panel18,.wheelMain13'))el.style.setProperty('display','block','important');
    for(const el of document.querySelectorAll('button,summary'))if(/roue des thèmes|roue musicale|faire tourner la roue|^roue$/i.test(el.textContent.trim())){el.style.removeProperty('display');el.hidden=false;}
    const select=document.getElementById('drawMode236');
    if(select&&!select.querySelector('option[value="wheel"]'))select.add(new Option('Roue musicale','wheel'));
  };
  restore();setTimeout(restore,500);setTimeout(restore,1200);
})();
