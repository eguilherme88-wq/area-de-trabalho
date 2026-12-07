/* Carregador dos avisos da Área de Trabalho.
   Os apps incluem este arquivo; ele busca o aviso-core.js com um número que muda a cada hora,
   para que caches (navegador e service worker de cada app) nunca prendam uma versão antiga. */
(function () {
  if (window.__partnerAvisoLoader) return; window.__partnerAvisoLoader = true;
  var s = document.createElement('script');
  s.src = 'https://eguilherme88-wq.github.io/area-de-trabalho/aviso-core.js?h=' + Math.floor(Date.now() / 36e5);
  s.async = true;
  (document.head || document.documentElement).appendChild(s);
})();
