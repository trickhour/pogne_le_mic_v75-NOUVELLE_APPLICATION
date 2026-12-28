/* Voix désactivées; aucune modification de la mise en page. */
(()=>{
  try{
    window.POGNE_DISABLE_ROBOT_HOST=true;
    window.speechSynthesis?.cancel();
    const c=JSON.parse(localStorage.getItem('pogne-v33-config')||'{}');
    c.voice=false;c.roastVoice=false;c.roastBrowserFallback=false;
    localStorage.setItem('pogne-v33-config',JSON.stringify(c));
  }catch{}
})();
