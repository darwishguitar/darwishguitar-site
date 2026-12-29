/* ═══════════ Darwish Guitar — floating accessibility & legal menu (7.10) ═══════════
   Own lightweight code (no third-party overlay). Settings are saved on the visitor's device only (localStorage "dgA11y").
   Tools: text size, high contrast, highlight links, readable font, stop animations, stop background music, big cursor,
   + links to the accessibility statement, privacy, cookies and terms. Keyboard + screen-reader friendly. */
(function(){
  var KEY = 'dgA11y';
  var L = {
    en:['Accessibility','Bigger text','Smaller text','High contrast','Highlight links','Readable font','Stop animations','Stop background music','Big cursor','Reset','Accessibility statement','Privacy','Cookie settings','Terms & legal','Close'],
    he:['נגישות','הגדלת טקסט','הקטנת טקסט','ניגודיות גבוהה','הדגשת קישורים','גופן קריא','עצירת אנימציות','עצירת מוזיקת רקע','סמן גדול','איפוס','הצהרת נגישות','פרטיות','הגדרות עוגיות','תנאים ומידע משפטי','סגירה'],
    ar:['إمكانية الوصول','تكبير النص','تصغير النص','تباين عالٍ','إبراز الروابط','خط مقروء','إيقاف الحركة','إيقاف الموسيقى','مؤشر كبير','إعادة الضبط','بيان إمكانية الوصول','الخصوصية','إعدادات ملفات الارتباط','الشروط والمعلومات القانونية','إغلاق'],
    ru:['Доступность','Крупнее текст','Мельче текст','Высокий контраст','Выделить ссылки','Читаемый шрифт','Остановить анимацию','Выключить музыку','Большой курсор','Сброс','Заявление о доступности','Конфиденциальность','Настройки cookie','Условия и правовая информация','Закрыть'],
    fr:['Accessibilité','Texte plus grand','Texte plus petit','Contraste élevé','Souligner les liens','Police lisible','Arrêter les animations','Couper la musique','Grand curseur','Réinitialiser','Déclaration d’accessibilité','Confidentialité','Paramètres des cookies','Conditions et mentions légales','Fermer'],
    ro:['Accesibilitate','Text mai mare','Text mai mic','Contrast ridicat','Evidențiază linkurile','Font lizibil','Oprește animațiile','Oprește muzica','Cursor mare','Resetare','Declarație de accesibilitate','Confidențialitate','Setări cookie','Termeni și informații legale','Închide'],
    de:['Barrierefreiheit','Text größer','Text kleiner','Hoher Kontrast','Links hervorheben','Lesbare Schrift','Animationen stoppen','Musik ausschalten','Großer Mauszeiger','Zurücksetzen','Erklärung zur Barrierefreiheit','Datenschutz','Cookie-Einstellungen','Nutzungsbedingungen & Impressum','Schließen'],
    es:['Accesibilidad','Texto más grande','Texto más pequeño','Alto contraste','Resaltar enlaces','Fuente legible','Detener animaciones','Detener la música','Cursor grande','Restablecer','Declaración de accesibilidad','Privacidad','Configuración de cookies','Términos y aviso legal','Cerrar'],
    it:['Accessibilità','Testo più grande','Testo più piccolo','Alto contrasto','Evidenzia i link','Carattere leggibile','Ferma le animazioni','Ferma la musica','Cursore grande','Ripristina','Dichiarazione di accessibilità','Privacy','Impostazioni cookie','Termini e note legali','Chiudi'],
    pt:['Acessibilidade','Texto maior','Texto menor','Alto contraste','Destacar links','Letra legível','Parar animações','Parar a música','Cursor grande','Repor','Declaração de acessibilidade','Privacidade','Definições de cookies','Termos e aviso legal','Fechar'],
    nl:['Toegankelijkheid','Grotere tekst','Kleinere tekst','Hoog contrast','Links markeren','Leesbaar lettertype','Animaties stoppen','Muziek stoppen','Grote cursor','Herstellen','Toegankelijkheidsverklaring','Privacy','Cookie-instellingen','Voorwaarden & colofon','Sluiten'],
    el:['Προσβασιμότητα','Μεγαλύτερο κείμενο','Μικρότερο κείμενο','Υψηλή αντίθεση','Επισήμανση συνδέσμων','Ευανάγνωστη γραμματοσειρά','Διακοπή κινήσεων','Διακοπή μουσικής','Μεγάλος δείκτης','Επαναφορά','Δήλωση προσβασιμότητας','Απόρρητο','Ρυθμίσεις cookies','Όροι και νομικές πληροφορίες','Κλείσιμο'],
    ja:['アクセシビリティ','文字を大きく','文字を小さく','ハイコントラスト','リンクを強調','読みやすいフォント','アニメーション停止','BGMを停止','大きいカーソル','リセット','アクセシビリティ方針','プライバシー','Cookie設定','利用規約・法的情報','閉じる'],
    ko:['접근성','글자 크게','글자 작게','고대비','링크 강조','읽기 쉬운 글꼴','애니메이션 정지','배경 음악 정지','큰 커서','초기화','접근성 정책','개인정보','쿠키 설정','이용약관 및 법적 고지','닫기'],
    zh:['无障碍','放大文字','缩小文字','高对比度','突出链接','易读字体','停止动画','停止背景音乐','大光标','重置','无障碍声明','隐私','Cookie 设置','条款与法律声明','关闭']
  };
  function lang(){ var l = (document.documentElement.lang || 'en').slice(0, 2); return L[l] ? l : 'en'; }
  var st = { z: 0, c: 0, l: 0, f: 0, m: 0, cur: 0 };
  try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o) for (var k in st) if (k in o) st[k] = o[k]; } catch (e) {}
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  var css = document.createElement('style');
  css.textContent =
    'html.a11y-c body{filter:contrast(1.35)}html.a11y-c body *{text-shadow:none!important}' +
    'html.a11y-l a{text-decoration:underline!important;text-underline-offset:3px;outline:1px dashed currentColor;outline-offset:2px}' +
    'html.a11y-f body,html.a11y-f body *:not(svg):not(path){font-family:Arial,Helvetica,sans-serif!important;letter-spacing:.02em!important}' +
    'html.a11y-m *,html.a11y-m *::before,html.a11y-m *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}' +
    'html.a11y-cur,html.a11y-cur *{cursor:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2740%27 height=%2740%27%3E%3Cpath d=%27M4 2l26 14-12 3 7 14-5 2-7-14-9 8z%27 fill=%27%23000%27 stroke=%27%23fff%27 stroke-width=%272%27/%3E%3C/svg%3E") 4 2,auto!important}' +
    '#dgA11yBtn{position:fixed;right:0;bottom:110px;z-index:99990;width:42px;height:42px;line-height:42px!important;font-size:23px!important;opacity:.92;border:0;border-radius:12px 0 0 12px;background:#1f5fbf;color:#fff;font-size:26px;line-height:46px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.45)}' +
    '#dgA11yBtn:focus-visible,#dgA11yP button:focus-visible,#dgA11yP a:focus-visible{outline:3px solid #ffd54f;outline-offset:2px}' +
    '#dgA11yP{position:fixed;right:48px;bottom:110px;z-index:99991;width:min(300px,calc(100vw - 70px));max-height:76vh;overflow:auto;background:#fff;color:#111;border-radius:14px;padding:14px;box-shadow:0 12px 40px rgba(0,0,0,.5);font:15px/1.4 Arial,Helvetica,sans-serif;display:none}' +
    '#dgA11yP.open{display:block}#dgA11yP h2{font:700 17px Arial,sans-serif;margin:0 0 10px;color:#111}' +
    '#dgA11yP .g{display:grid;grid-template-columns:1fr 1fr;gap:8px}#dgA11yP button{min-height:44px;border:2px solid #1f5fbf;border-radius:10px;background:#fff;color:#111;font:600 13.5px Arial,sans-serif;cursor:pointer;padding:6px}' +
    '#dgA11yP button[aria-pressed=true]{background:#1f5fbf;color:#fff}#dgA11yP .lk{margin-top:12px;display:flex;flex-direction:column;gap:6px}#dgA11yP .lk a{color:#0b49a8;font-weight:600}' +
    '#dgA11yP .x{position:absolute;top:8px;inset-inline-end:8px;min-height:32px;width:32px;border:0;font-size:20px}';
  document.head.appendChild(css);

  function apply(){
    var h = document.documentElement;
    h.classList.toggle('a11y-c', !!st.c); h.classList.toggle('a11y-l', !!st.l); h.classList.toggle('a11y-f', !!st.f);
    h.classList.toggle('a11y-m', !!st.m); h.classList.toggle('a11y-cur', !!st.cur);
    var main = document.body; if (main) main.style.zoom = st.z ? String(1 + st.z * 0.1) : '';
    if (st.m) { document.querySelectorAll('audio').forEach(function(a){ if (!a.paused) { a.pause(); try { localStorage.setItem('dgMusic', 'off'); } catch (e) {} } }); }
  }

  function build(){
    var t = L[lang()], rtl = /^(he|ar)$/.test(lang()), LP = lang() === 'en' ? '/legal' : '/legal-' + lang();
    var b = document.createElement('button');
    b.id = 'dgA11yBtn'; b.type = 'button'; b.setAttribute('aria-label', t[0]); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'dgA11yP');
    b.title = t[0]; b.textContent = '♿';
    var p = document.createElement('div'); p.id = 'dgA11yP'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', t[0]); p.dir = rtl ? 'rtl' : 'ltr';
    function tg(k, label){ return '<button type="button" data-k="' + k + '" aria-pressed="' + (!!st[k]) + '">' + label + '</button>'; }
    p.innerHTML = '<button type="button" class="x" aria-label="' + t[14] + '">×</button><h2>♿ ' + t[0] + '</h2><div class="g">'
      + '<button type="button" data-z="1">A+ ' + t[1] + '</button><button type="button" data-z="-1">A− ' + t[2] + '</button>'
      + tg('c', t[3]) + tg('l', t[4]) + tg('f', t[5]) + tg('m', t[6]) + '<button type="button" data-music="1">🔇 ' + t[7] + '</button>' + tg('cur', t[8])
      + '<button type="button" data-reset="1" style="grid-column:1/-1">' + t[9] + '</button></div>'
      + '<div class="lk"><a href="' + LP + '#accessibility">' + t[10] + '</a><a href="' + LP + '#privacy">' + t[11] + '</a>' + (window.dgConsentOn ? '<a href="#" data-cookie-settings>' + t[12] + '</a>' : '') + '<a href="' + LP + '#terms">' + t[13] + '</a></div>';
    document.body.appendChild(b); document.body.appendChild(p);
    function open(v){ p.classList.toggle('open', v); b.setAttribute('aria-expanded', String(v)); if (v) p.querySelector('button[data-z]').focus(); else b.focus(); }
    b.addEventListener('click', function(){ open(!p.classList.contains('open')); });
    p.addEventListener('keydown', function(e){ if (e.key === 'Escape') open(false); });
    p.addEventListener('click', function(e){
      var x = e.target.closest('button'); if (!x) return;
      if (x.classList.contains('x')) return open(false);
      if (x.dataset.z) st.z = Math.max(0, Math.min(4, st.z + (+x.dataset.z)));
      else if (x.dataset.k) { st[x.dataset.k] = st[x.dataset.k] ? 0 : 1; x.setAttribute('aria-pressed', String(!!st[x.dataset.k])); }
      else if (x.dataset.music) { document.querySelectorAll('audio').forEach(function(a){ a.pause(); }); try { localStorage.setItem('dgMusic', 'off'); } catch (e2) {} }
      else if (x.dataset.reset) { st = { z: 0, c: 0, l: 0, f: 0, m: 0, cur: 0 }; p.querySelectorAll('[aria-pressed]').forEach(function(y){ y.setAttribute('aria-pressed', 'false'); }); }
      save(); apply();
    });
    // cookie-settings link inside the panel is hidden by consent.js only when no tracking IDs are set
  }
  // rebuild the labels when the visitor switches the site language
  new MutationObserver(function(){
    var b = document.getElementById('dgA11yBtn'), p = document.getElementById('dgA11yP');
    if (!b || b.getAttribute('aria-label') === L[lang()][0]) return;
    b.remove(); p.remove(); build();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  apply();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ build(); apply(); }); else { build(); apply(); }
})();
