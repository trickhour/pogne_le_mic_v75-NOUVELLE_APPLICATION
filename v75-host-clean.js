// V75 : l'animateur parle de tirage et de défi, jamais de roue.
(()=>{
  const host=window.POGNE_HOST_SCRIPT;
  if(!host)return;
  for(const key of Object.keys(host)){
    if(!/^wheel/i.test(key)&&!/intro/i.test(key))continue;
    host[key]=String(host[key]).replace(/roue/gi,'tirage').replace(/tourner le tirage/gi,'lancer le tirage').replace(/faites le tirage/gi,'lancez le tirage');
  }
  const mordant={
    fail:['Ouf! Cette réponse vient de se faire refuser l’entrée par le micro. On respire et on recommence.','Ce n’était pas une réponse, c’était une visite guidée dans la mauvaise direction.','Le titre était dans la pièce… mais votre mémoire avait pris congé.'],
    timeout:['Temps écoulé! Votre réponse a pris le chemin panoramique.','Le chrono a sonné. Même une tortue avec un micro aurait été plus rapide.','C’est terminé! La réponse était peut-être en route, mais elle a raté l’autobus.'],
    success:['Voilà! Le micro vient de reprendre confiance en l’humanité.','Bonne réponse! Enfin une preuve que les paroles ne sont pas décoratives.','Solide! Même le public imaginaire vient de se lever.'],
    jackpot:['JACKPOT! Là, vous jouez comme si vous aviez révisé… ce qui est très louche.','Cinq réussites! Le hasard vous aime plus que votre propre famille.','JACKPOT! Quelqu’un cache le champagne, ça devient dangereux.'],
    surprise:['Surprise! Le jeu vient de vous lancer une banane musicale.','Défi surprise! Même l’animateur n’a pas lu les petites lignes.','Le jeu improvise. Faites semblant que c’était votre stratégie.'],
    reply:['Droit de réplique! Venez sauver l’honneur avant qu’il ne demande un changement d’adresse.','À l’autre équipe! Quinze secondes pour prouver que vous n’êtes pas juste venus pour les croustilles.'],
    duel:['Duel musical! Deux équipes, une chanson, zéro excuse acceptée.','Le duel commence : que le meilleur refrain gagne, pas le plus grand volume.'],
    word:['Voici le mot! Votre cerveau a maintenant officiellement un contrat à remplir.','Un mot, une chanson. Si ça bloque, regardez vos amis : quelqu’un ment avec assurance.'],
    recognition:['Écoutez bien! La chanson est là, cachée derrière vos souvenirs qui chargent en Wi-Fi.','Reconnaissance musicale : les oreilles travaillent, les excuses restent assises.'],
    year:['Devinez l’année! Les souvenirs vintage, c’est maintenant que ça sert.','Quelle année? Pas celle de votre dernière facture, l’année de la chanson!']
  };
  for(const key of Object.keys(host)){
    const kind=Object.keys(mordant).find(k=>key.toLowerCase().startsWith(k));
    if(kind){const pool=mordant[kind];let n=0;for(const c of key)n+=c.charCodeAt(0);host[key]=pool[n%pool.length]}
  }
})();
