/* Avisos da Área de Trabalho dentro de cada app (código principal, carregado pelo aviso.js).
   Cada app carrega este arquivo com:
   <script src="https://eguilherme88-wq.github.io/area-de-trabalho/aviso.js" defer></script>
   Os avisos são cadastrados em Área de Trabalho → Configurações → Avisos ao abrir apps,
   com "Quando mostrar" = "No app, antes do login" ou "No app, depois do login". */
(function () {
  'use strict';
  if (window.__partnerAviso) return; window.__partnerAviso = true;

  var LS = 'eguilherme88.areaDeTrabalho.avisosApps';
  var ACK = 'eguilherme88.areaDeTrabalho.avisosAck';
  var URL_DB = 'https://firestore.googleapis.com/v1/projects/area-de-trabalho-9c11c/databases/(default)/documents/config/avisos?key=AIzaSyDnAL_C0LxS1rKKz7VjQTKTaCwU8tGNPn4';

  var lsGet = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var lsSet = function (k, v) { try { localStorage.setItem(k, v); } catch (e) { } };
  var parse = function (s) { try { var o = JSON.parse(s); return o && Array.isArray(o.list) ? o : null; } catch (e) { return null; } };
  var today = function () { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var linkify = function (s) { return esc(s).replace(/https?:\/\/[^\s<]+/g, function (u) { return '<a href="' + u + '" target="_blank" rel="noopener">' + u + '</a>'; }).replace(/\n/g, '<br>'); };
  var acked = function () { try { return JSON.parse(lsGet(ACK) || '[]'); } catch (e) { return []; } };

  // Qual app é este: o endereço conhecido mais longo que começa o caminho da página.
  var myPath = function (data) {
    var p = location.pathname.replace(/^\/+/, '').replace(/index\.html?$/, '');
    var best = '';
    (data.paths || []).forEach(function (x) { if ((p === x || p.indexOf(x + '/') === 0 || p === x + '/') && x.length > best.length) best = x; });
    return best || p.split('/')[0];
  };

  var pending = function (data, when) {
    var me = myPath(data), t = today(), ack = acked();
    return data.list.filter(function (n) {
      if (n.when !== when) return false;
      if (n.from && n.from > t) return false;
      if (n.until && n.until < t) return false;
      if (n.paths && n.paths.indexOf(me) < 0) return false;
      if (n.freq === 'uma' && ack.indexOf(n.id) >= 0) return false;
      return true;
    });
  };

  var shown = {};
  var queue = [], busy = false;
  var show = function (list) {
    list = list.filter(function (n) { return !shown[n.id]; });
    if (!list.length) return;
    list.forEach(function (n) { shown[n.id] = 1; });
    queue.push(list); if (!busy) next();
  };
  var next = function () {
    var list = queue.shift(); if (!list) { busy = false; return; } busy = true;
    var host = document.createElement('div');
    host.style.cssText = 'position:fixed;inset:0;z-index:2147483647';
    var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    var cor = function (p) { return p === 'urgente' ? '#d1495b' : p === 'importante' ? '#f2b544' : '#7b5cd6'; };
    root.innerHTML = '<style>' +
      '.bg{position:fixed;inset:0;background:rgba(10,10,25,.45);display:grid;place-items:center;padding:16px;font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1d1b26}' +
      '.p{width:min(560px,100%);max-height:88vh;overflow:auto;background:#fff;border-radius:18px;box-shadow:0 30px 60px -20px rgba(0,0,0,.5)}' +
      '.h{padding:16px 20px;border-bottom:1px solid #e6e3ef;font-weight:700;font-size:18px}' +
      '.b{padding:16px 20px;display:grid;gap:12px}' +
      '.c{border:1px solid #e6e3ef;border-left:4px solid;border-radius:12px;padding:12px 14px;background:#f8f7fc}' +
      '.c b{display:block;font-size:16px;margin-bottom:6px}.c p{margin:0;overflow-wrap:anywhere}.c a{color:inherit}' +
      '.tg{display:inline-block;font-size:11px;font-weight:800;padding:1px 8px;border-radius:999px;color:#fff;text-transform:uppercase;margin-left:6px;vertical-align:middle}' +
      '.f{display:flex;justify-content:flex-end;gap:10px;padding:0 20px 18px}' +
      'button{font:inherit;font-weight:700;min-height:44px;padding:0 22px;border-radius:12px;border:1px solid #d9d5e6;background:#fff;color:#1d1b26;cursor:pointer}' +
      'button.ok{background:#7b5cd6;border-color:#7b5cd6;color:#fff}' +
      '@media (prefers-color-scheme:dark){.p{background:#1d1b26;color:#eee}.bg{color:#eee}.c{background:#26232f;border-color:#3a3646}.h{border-color:#3a3646}button{background:#26232f;color:#eee;border-color:#3a3646}}' +
      '</style><div class="bg" role="dialog" aria-modal="true" aria-label="Aviso"><div class="p"><div class="h">' + (list.length > 1 ? list.length + ' avisos' : 'Aviso') + '</div><div class="b">' +
      list.map(function (n) {
        return '<div class="c" style="border-left-color:' + cor(n.prio) + '"><b>' + esc(n.title) +
          (n.prio === 'urgente' || n.prio === 'importante' ? '<span class="tg" style="background:' + cor(n.prio) + '">' + (n.prio === 'urgente' ? 'Urgente' : 'Importante') + '</span>' : '') +
          '</b>' + (n.body ? '<p>' + linkify(n.body) + '</p>' : '') + '</div>';
      }).join('') +
      '</div><div class="f"><button type="button" class="cx">Cancelar</button><button type="button" class="ok">OK</button></div></div></div>';
    var close = function (ok) {
      if (ok) { var a = acked(); list.forEach(function (n) { if (n.freq === 'uma' && a.indexOf(n.id) < 0) a.push(n.id); }); lsSet(ACK, JSON.stringify(a.slice(-300))); }
      host.remove(); next();
    };
    root.querySelector('.ok').addEventListener('click', function () { close(true); });
    root.querySelector('.cx').addEventListener('click', function () { close(false); });
    (document.body || document.documentElement).appendChild(host);
    try { root.querySelector('.ok').focus(); } catch (e) { }
  };

  // Login: detecta campo de senha visível. Quando ele some, a pessoa entrou.
  var pwVisible = function () {
    var l = document.querySelectorAll('input[type=password]');
    for (var i = 0; i < l.length; i++) { var r = l[i].getClientRects(); if (r.length && r[0].width > 0 && getComputedStyle(l[i]).visibility !== 'hidden') return true; }
    return false;
  };
  // Muitos apps carregam os dados do banco antes de desenhar a tela de login, então só
  // concluímos "já estava logado" quando a página parou de mudar e nenhuma senha apareceu.
  var watchLogin = function (data) {
    var t0 = Date.now(), sawPw = false, gone = 0, lastMut = Date.now();
    var mo = null;
    try { mo = new MutationObserver(function () { lastMut = Date.now(); }); mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true, characterData: true }); } catch (e) { }
    var fire = function () { clearInterval(tick); if (mo) mo.disconnect(); show(pending(data, 'depois')); };
    var tick = setInterval(function () {
      if (pwVisible()) { sawPw = true; gone = 0; return; }
      if (sawPw) { if (++gone >= 2) fire(); return; }
      var now = Date.now(), txt = document.body ? document.body.innerText.trim() : '';
      // Tela de "Carregando…" ainda na frente: não conta como logado.
      var loading = txt.length < 20 || /carregando|sincronizando|aguarde|loading|conectando/i.test(txt.slice(0, 400));
      // Sem tela de senha: espera sair do carregamento e a página ficar 2 s sem mudar (no máximo 60 s).
      if ((now - t0 > 2500 && !loading && now - lastMut > 2000) || now - t0 > 60000) fire();
    }, 500);
  };

  var start = function (data) {
    if (!data || !data.list.length) return;
    show(pending(data, 'antes'));
    if (pending(data, 'depois').length) watchLogin(data);
  };

  var ready = function (fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); };
  ready(function () {
    var local = parse(lsGet(LS)), done = false;
    var go = function (d) { if (done) return; done = true; start(d); };
    // Banco primeiro (vale em qualquer aparelho); se não responder, usa a cópia deste navegador.
    var timer = setTimeout(function () { go(local); }, 2500);
    try {
      fetch(URL_DB, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        var s = j && j.fields && j.fields.json && j.fields.json.stringValue, d = s && parse(s);
        clearTimeout(timer); if (d) { lsSet(LS, s); go(d); } else go(local);
      }).catch(function () { clearTimeout(timer); go(local); });
    } catch (e) { clearTimeout(timer); go(local); }
  });
})();
