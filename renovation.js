/* ═══════════ 🚧 Darwish Guitar — "Under renovation" switch (7.10.2026) ═══════════
   Turned on/off from the admin panel (darwishguitar.com/#admin → 🚧 Site status).
   Server flag: Apps Script property COMING_SOON, read via GET ?api=status.
   While ON: every page is replaced by a simple holding page (no forms, no music, no tracking).
   Opening the site with #admin skips the block, so the admin can always switch it back off.
   Loaded FIRST in <head> of index / videos / merch / epk (not on the legal pages, which stay readable). */
(function(){
  var ADMIN = /^#admin/.test(location.hash);
  var API = 'https://script.google.com/macros/s/AKfycbw1omw5kN9Y2A4IdxwLWLgEKuDp9bPSyLpF9kQJJNGKB_Jaitbbg8CHPz_HB-t7Qp14/exec';
  var last = null; try { last = localStorage.getItem('dgSoon'); } catch (e) {}
  // ⚙️ site switches from the admin panel (form off / Apple player on click) – cached so they apply instantly
  function applyFlags(f){
    window.DG_FLAGS = f || {};
    document.documentElement.classList.toggle('dg-formoff', !!(f && f.formOff));
  }
  try { applyFlags(JSON.parse(localStorage.getItem('dgFlags') || 'null')); } catch (e) { applyFlags({}); }
  var hold = !ADMIN && last !== '0';             // unknown or last known ON → hide until we know
  var st = document.createElement('style'); st.id = 'dgHold';
  st.textContent = 'html{background:#0b0a08}body{visibility:hidden}';
  if (hold) document.head.appendChild(st);
  function release(){ var s = document.getElementById('dgHold'); if (s) s.remove(); }
  var T = {
    en:['Under renovation','We are preparing something new. Back very soon.'],
    he:['האתר בשיפוצים','אנחנו מכינים משהו חדש. נחזור בקרוב מאוד.'],
    ar:['الموقع قيد التجديد','نحضّر شيئًا جديدًا. سنعود قريبًا جدًا.'],
    ru:['Сайт на обновлении','Мы готовим кое-что новое. Скоро вернёмся.'],
    fr:['Site en rénovation','Nous préparons quelque chose de nouveau. De retour très bientôt.'],
    ro:['Site în renovare','Pregătim ceva nou. Revenim foarte curând.'],
    de:['Website wird überarbeitet','Wir bereiten etwas Neues vor. Bald wieder da.'],
    es:['Sitio en renovación','Estamos preparando algo nuevo. Volvemos muy pronto.'],
    it:['Sito in ristrutturazione','Stiamo preparando qualcosa di nuovo. Torniamo prestissimo.'],
    pt:['Site em renovação','Estamos a preparar algo novo. Voltamos muito em breve.'],
    nl:['Site wordt vernieuwd','We bereiden iets nieuws voor. Binnenkort terug.'],
    el:['Ο ιστότοπος ανανεώνεται','Ετοιμάζουμε κάτι καινούργιο. Επιστρέφουμε πολύ σύντομα.'],
    ja:['リニューアル中','新しいサイトを準備しています。まもなく公開します。'],
    ko:['사이트 리뉴얼 중','새로운 모습을 준비하고 있습니다. 곧 돌아오겠습니다.'],
    zh:['网站升级中','我们正在准备全新内容，很快回来。']
  };
  function show(){
    var l = '';
    try { l = localStorage.getItem('dg_lang') || ''; } catch (e) {}
    l = (l || navigator.language || 'en').slice(0, 2).toLowerCase();
    var t = T[l] || T.en, rtl = l === 'he' || l === 'ar';
    window.DG_RENO = true;                        // music / menus check this and stay silent
    document.querySelectorAll('audio,video').forEach(function(a){ try { a.pause(); a.removeAttribute('src'); a.load(); } catch (e) {} });
    function render(){
      document.querySelectorAll('audio,video').forEach(function(a){ try { a.pause(); a.removeAttribute('src'); a.load(); } catch (e) {} });
      document.querySelectorAll('link[rel="stylesheet"],style').forEach(function(s){ if (s.id !== 'dgHold') s.remove(); });
      document.documentElement.lang = l; document.documentElement.dir = rtl ? 'rtl' : 'ltr';
      document.title = 'Darwish Guitar — ' + t[0];
      var css = document.createElement('style');
      css.textContent = 'html,body{margin:0;height:100%;background:#0b0a08;color:#f3ead8;font-family:Georgia,"Times New Roman",serif}'
        + '#dgReno{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;box-sizing:border-box}'
        + '#dgReno .w{letter-spacing:.32em;font-size:clamp(26px,6vw,46px);color:#ecca8f;margin:0}'
        + '#dgReno .d{letter-spacing:.3em;font-size:12px;color:#bcb09b;margin:10px 0 34px;text-transform:uppercase;font-family:Arial,sans-serif}'
        + '#dgReno h1{font-weight:400;font-size:clamp(22px,4vw,30px);margin:0 0 10px}#dgReno p{color:#bcb09b;font-family:Arial,sans-serif;margin:0 0 26px}'
        + '#dgReno a{color:#ecca8f}#dgReno .f{font-size:12px;color:#8a7f70;margin-top:40px}';
      document.head.appendChild(css);
      document.body.innerHTML = '<main id="dgReno"><p class="w">DARWISH GUITAR</p><p class="d">Mediterranean Instrumental Ensemble</p>'
        + '<h1>🚧 ' + t[0] + '</h1><p>' + t[1] + '</p>'
        + '<a href="mailto:booking@darwishguitar.com">booking@darwishguitar.com</a>'
        + '<p class="f">© 2026 Darwish Guitar · <a href="/legal">Privacy &amp; legal</a></p></main>';
      // anything added later by other scripts (menus, music button) is removed too
      new MutationObserver(function(){ [].slice.call(document.body.children).forEach(function(n){ if (n.id !== 'dgReno') n.remove(); }); })
        .observe(document.body, { childList: true });
      release();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
  }
  var done = false;
  var timer = setTimeout(function(){ if (!done) { done = true; release(); } }, 2500);
  fetch(API + '?api=status', { method: 'GET', redirect: 'follow', cache: 'no-store' })
    .then(function(r){ return r.json(); })
    .then(function(j){
      var on = !!(j && j.ok && j.soon);
      try { localStorage.setItem('dgSoon', on ? '1' : '0'); } catch (e) {}
      if (j && j.ok) {
        var f = { formOff: !!j.formOff, appleClick: !!j.appleClick };
        applyFlags(f);
        try { localStorage.setItem('dgFlags', JSON.stringify(f)); } catch (e) {}
      }
      clearTimeout(timer); done = true;
      if (on && !ADMIN) show(); else release();
    })
    .catch(function(){ clearTimeout(timer); done = true; release(); });
})();
