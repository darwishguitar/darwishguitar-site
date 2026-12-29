/* ═══════════ Darwish Guitar — cookie consent + ad/analytics tags (7.10) ═══════════
   Nothing that tracks visitors loads before the visitor clicks "Accept".
   Works for EU/UK (GDPR + ePrivacy), Israel (Privacy Protection Law, amendment 13),
   US (CalOPPA / state laws), Canada (PIPEDA), Korea (PIPA) — opt-in for everyone.

   ▶ TO START RETARGETING: paste the IDs below (empty = off, banner stays hidden).
     GA4  : 'G-XXXXXXXXXX'   (Google Analytics)
     GADS : 'AW-XXXXXXXXX'   (Google Ads remarketing)
     META : '123456789012345' (Meta / Facebook + Instagram pixel)
   ⚠ When you fill an ID, also add the matching domains to the CSP in _headers (see legal notes in the skill).
   Audience length (30 / 90 days …) is chosen inside Google Ads / Meta Ads Manager, not here. */
(function(){
  // 7.10.2026: ALL tracking OFF until an EU GDPR representative is appointed (zero-risk rule).
  // To turn GA back on: GA4: 'G-6S8J6N0BEB' (property "Darwish Guitar", id 557869397).
  var IDS = { GA4: '', GADS: '', META: '' };
  var KEY = 'dgConsent', DAYS = 180;          // ask again after 6 months
  var ON = !!(IDS.GA4 || IDS.GADS || IDS.META);
  window.dgConsentOn = ON;

  // Google Consent Mode v2 – everything denied until the visitor agrees
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){ dataLayer.push(arguments); };
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: 'denied', functionality_storage: 'granted', security_storage: 'granted', wait_for_update: 500 });

  function read(){
    try { var o = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (o && o.t && (Date.now() - o.t) < DAYS * 864e5) return o; } catch (e) {}
    return null;
  }
  // Global Privacy Control (US opt-out signal) → advertising always off for that visitor
  var GPC = navigator.globalPrivacyControl === true;
  function save(c){ if (GPC) c.m = false; try { localStorage.setItem(KEY, JSON.stringify({ a: !!c.a, m: !!c.m, t: Date.now() })); } catch (e) {} }

  var loaded = {};
  function addScript(src){ var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); }
  function apply(c){
    if (GPC) c.m = false;
    gtag('consent', 'update', {
      analytics_storage: c.a ? 'granted' : 'denied',
      ad_storage: c.m ? 'granted' : 'denied', ad_user_data: c.m ? 'granted' : 'denied', ad_personalization: c.m ? 'granted' : 'denied'
    });
    var gid = (c.a && IDS.GA4) || (c.m && IDS.GADS);
    if (gid && !loaded.g) {
      loaded.g = 1; addScript('https://www.googletagmanager.com/gtag/js?id=' + gid);
      gtag('js', new Date());
    }
    if (c.a && IDS.GA4 && !loaded.ga) { loaded.ga = 1; gtag('config', IDS.GA4, { anonymize_ip: true }); }
    if (c.m && IDS.GADS && !loaded.ads) { loaded.ads = 1; gtag('config', IDS.GADS); }
    if (c.m && IDS.META && !loaded.meta) {
      loaded.meta = 1;
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq('consent', 'grant'); fbq('init', IDS.META); fbq('track', 'PageView');
    }
  }

  // ── banner (equal Accept / Reject buttons, no pre-ticked boxes) ──
  var TXT = {
    en: ['We use cookies', 'With your permission we use analytics and advertising cookies (Google, Meta) to measure visits and show you our ads on other sites. Essential storage only remembers your settings. You can change your choice any time via “Cookie settings”.', 'Accept all', 'Reject all', 'Choose', 'Analytics', 'Advertising / retargeting', 'Save', 'Privacy & cookie policy'],
    he: ['אנחנו משתמשים בעוגיות', 'באישורכם נשתמש בעוגיות סטטיסטיקה ופרסום (Google, Meta) כדי למדוד ביקורים ולהציג לכם את המודעות שלנו באתרים אחרים. אחסון חיוני רק זוכר את ההגדרות שלכם. אפשר לשנות בכל רגע דרך "הגדרות עוגיות".', 'אישור הכל', 'דחיית הכל', 'בחירה', 'סטטיסטיקה', 'פרסום / רימרקטינג', 'שמירה', 'מדיניות פרטיות ועוגיות'],
    ar: ['نستخدم ملفات تعريف الارتباط', 'بموافقتك نستخدم ملفات تعريف الارتباط للإحصاءات والإعلانات (Google وMeta) لقياس الزيارات وعرض إعلاناتنا لك على مواقع أخرى. التخزين الضروري يحفظ إعداداتك فقط. يمكنك تغيير اختيارك في أي وقت عبر «إعدادات ملفات تعريف الارتباط».', 'قبول الكل', 'رفض الكل', 'اختيار', 'الإحصاءات', 'الإعلانات / إعادة الاستهداف', 'حفظ', 'سياسة الخصوصية وملفات تعريف الارتباط'],
    ru: ['Мы используем cookie', 'С вашего согласия мы используем аналитические и рекламные cookie (Google, Meta), чтобы измерять посещения и показывать вам нашу рекламу на других сайтах. Необходимое хранилище лишь запоминает ваши настройки. Изменить выбор можно в любой момент в «Настройках cookie».', 'Принять все', 'Отклонить все', 'Выбрать', 'Аналитика', 'Реклама / ретаргетинг', 'Сохранить', 'Политика конфиденциальности и cookie'],
    fr: ['Nous utilisons des cookies', 'Avec votre accord, nous utilisons des cookies de mesure et de publicité (Google, Meta) pour mesurer les visites et vous montrer nos annonces sur d’autres sites. Le stockage essentiel ne fait que mémoriser vos réglages. Vous pouvez changer d’avis à tout moment via « Paramètres des cookies ».', 'Tout accepter', 'Tout refuser', 'Choisir', 'Mesure d’audience', 'Publicité / reciblage', 'Enregistrer', 'Politique de confidentialité et cookies'],
    ro: ['Folosim cookie-uri', 'Cu acordul tău folosim cookie-uri de analiză și publicitate (Google, Meta) pentru a măsura vizitele și a-ți arăta reclamele noastre pe alte site-uri. Stocarea esențială doar îți reține setările. Poți schimba alegerea oricând din „Setări cookie”.', 'Accept tot', 'Refuz tot', 'Aleg', 'Analiză', 'Publicitate / retargeting', 'Salvează', 'Politica de confidențialitate și cookie-uri'],
    de: ['Wir verwenden Cookies', 'Mit Ihrer Einwilligung nutzen wir Analyse- und Werbe-Cookies (Google, Meta), um Besuche zu messen und Ihnen unsere Anzeigen auf anderen Websites zu zeigen. Notwendiger Speicher merkt sich nur Ihre Einstellungen. Sie können Ihre Wahl jederzeit unter „Cookie-Einstellungen“ ändern.', 'Alle akzeptieren', 'Alle ablehnen', 'Auswählen', 'Statistik', 'Werbung / Retargeting', 'Speichern', 'Datenschutz- und Cookie-Richtlinie'],
    es: ['Usamos cookies', 'Con tu permiso usamos cookies de análisis y publicidad (Google, Meta) para medir las visitas y mostrarte nuestros anuncios en otros sitios. El almacenamiento esencial solo recuerda tus ajustes. Puedes cambiar tu elección cuando quieras en «Configuración de cookies».', 'Aceptar todo', 'Rechazar todo', 'Elegir', 'Análisis', 'Publicidad / retargeting', 'Guardar', 'Política de privacidad y cookies'],
    it: ['Usiamo i cookie', 'Con il tuo consenso usiamo cookie di analisi e pubblicità (Google, Meta) per misurare le visite e mostrarti i nostri annunci su altri siti. L’archiviazione essenziale ricorda solo le tue impostazioni. Puoi cambiare scelta in qualsiasi momento da «Impostazioni cookie».', 'Accetta tutto', 'Rifiuta tutto', 'Scegli', 'Statistiche', 'Pubblicità / retargeting', 'Salva', 'Informativa privacy e cookie'],
    pt: ['Usamos cookies', 'Com a sua autorização usamos cookies de análise e publicidade (Google, Meta) para medir visitas e mostrar-lhe os nossos anúncios noutros sites. O armazenamento essencial apenas guarda as suas definições. Pode mudar a escolha a qualquer momento em «Definições de cookies».', 'Aceitar tudo', 'Rejeitar tudo', 'Escolher', 'Análise', 'Publicidade / remarketing', 'Guardar', 'Política de privacidade e cookies'],
    nl: ['Wij gebruiken cookies', 'Met je toestemming gebruiken we analyse- en advertentiecookies (Google, Meta) om bezoeken te meten en je onze advertenties op andere sites te tonen. Noodzakelijke opslag onthoudt alleen je instellingen. Je kunt je keuze altijd wijzigen via ‘Cookie-instellingen’.', 'Alles accepteren', 'Alles weigeren', 'Kiezen', 'Statistieken', 'Advertenties / retargeting', 'Opslaan', 'Privacy- en cookiebeleid'],
    el: ['Χρησιμοποιούμε cookies', 'Με τη συγκατάθεσή σας χρησιμοποιούμε cookies στατιστικών και διαφήμισης (Google, Meta) για να μετράμε τις επισκέψεις και να σας δείχνουμε τις διαφημίσεις μας σε άλλους ιστότοπους. Η απαραίτητη αποθήκευση θυμάται μόνο τις ρυθμίσεις σας. Μπορείτε να αλλάξετε την επιλογή σας ανά πάσα στιγμή από τις «Ρυθμίσεις cookies».', 'Αποδοχή όλων', 'Απόρριψη όλων', 'Επιλογή', 'Στατιστικά', 'Διαφήμιση / retargeting', 'Αποθήκευση', 'Πολιτική απορρήτου και cookies'],
    ja: ['Cookieを使用しています', '同意いただいた場合のみ、訪問の計測や他サイトでの広告表示のために分析・広告Cookie（Google、Meta）を使用します。必須の保存領域は設定を記憶するだけです。選択は「Cookie設定」からいつでも変更できます。', 'すべて許可', 'すべて拒否', '選択する', '分析', '広告・リターゲティング', '保存', 'プライバシー・Cookieポリシー'],
    ko: ['쿠키 사용 안내', '동의하시는 경우에만 방문 측정과 다른 사이트에서의 광고 표시를 위해 분석 및 광고 쿠키(Google, Meta)를 사용합니다. 필수 저장소는 설정만 기억합니다. 선택은 언제든지 「쿠키 설정」에서 변경할 수 있습니다.', '모두 허용', '모두 거부', '선택', '분석', '광고 / 리타게팅', '저장', '개인정보 및 쿠키 정책'],
    zh: ['我们使用 Cookie', '经您同意，我们会使用分析和广告 Cookie（Google、Meta）来统计访问量，并在其他网站向您展示我们的广告。必要存储仅用于记住您的设置。您可随时通过“Cookie 设置”更改选择。', '全部接受', '全部拒绝', '自行选择', '分析', '广告 / 再营销', '保存', '隐私与 Cookie 政策']
  };
  function lang(){ var l = (document.documentElement.lang || 'en').slice(0, 2); return TXT[l] ? l : 'en'; }

  function banner(force){
    if (document.getElementById('dgCk')) return;
    var t = TXT[lang()], cur = read() || { a: false, m: false };
    var d = document.createElement('div'); d.id = 'dgCk'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', t[0]);
    d.setAttribute('dir', (lang() === 'he' || lang() === 'ar') ? 'rtl' : 'ltr');
    d.innerHTML = '<style>#dgCk{position:fixed;left:16px;right:16px;bottom:96px;z-index:100000;max-width:560px;margin:0 auto;background:#141416;color:#eee;border:1px solid rgba(201,160,99,.5);border-radius:16px;padding:18px 18px 16px;font:14px/1.5 Inter,system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.6)}'
      + '#dgCk b{display:block;font-size:16px;color:#e8cf9b;margin-bottom:6px}#dgCk p{margin:0 0 12px;color:#cfcfcf}#dgCk a{color:#e8cf9b}'
      + '#dgCk .r{display:flex;gap:8px;flex-wrap:wrap}#dgCk button{flex:1 1 120px;min-height:44px;border-radius:10px;border:1px solid rgba(201,160,99,.7);background:transparent;color:#fff;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}'
      + '#dgCk button.p{background:#c9a063;color:#111;border-color:#c9a063}#dgCk button:focus-visible{outline:3px solid #fff;outline-offset:2px}'
      + '#dgCk .o{display:none;margin:0 0 12px}#dgCk .o label{display:flex;gap:10px;align-items:center;padding:6px 0}#dgCk .o input{width:20px;height:20px;accent-color:#c9a063}</style>'
      + '<b>' + t[0] + '</b><p>' + t[1] + ' <a href="' + (lang() === 'en' ? '/legal' : '/legal-' + lang()) + '#cookies">' + t[8] + '</a></p>'
      + '<div class="o"><label><input type="checkbox" id="dgCkA"' + (cur.a ? ' checked' : '') + '> ' + t[5] + '</label><label><input type="checkbox" id="dgCkM"' + (cur.m ? ' checked' : '') + '> ' + t[6] + '</label></div>'
      + '<div class="r"><button type="button" class="p" data-k="all">' + t[2] + '</button><button type="button" data-k="none">' + t[3] + '</button><button type="button" data-k="pick">' + t[4] + '</button></div>';
    document.body.appendChild(d);
    var o = d.querySelector('.o'), pick = d.querySelector('[data-k=pick]');
    d.addEventListener('click', function(e){
      var k = e.target.getAttribute && e.target.getAttribute('data-k'); if (!k) return;
      if (k === 'pick' && o.style.display !== 'block') { o.style.display = 'block'; pick.textContent = t[7]; return; }
      var c = k === 'all' ? { a: true, m: true } : k === 'none' ? { a: false, m: false }
        : { a: d.querySelector('#dgCkA').checked, m: d.querySelector('#dgCkM').checked };
      save(c); apply(c); d.remove();
    });
    setTimeout(function(){ var f = d.querySelector('button'); if (f && force) f.focus(); }, 50);
  }
  // any element with data-cookie-settings reopens the banner
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('[data-cookie-settings]'); if (!a) return;
    e.preventDefault(); banner(true);
  });

  if (!ON) {                           // no tracking IDs yet → no cookies, no banner, no settings link
    var hide = function(){ document.querySelectorAll('[data-cookie-settings]').forEach(function(x){ x.style.display = 'none'; }); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hide); else hide();
    return;
  }
  var c = read();
  if (c) apply(c);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ banner(false); });
  else banner(false);
})();
