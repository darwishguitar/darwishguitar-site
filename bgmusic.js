// 7.10: Tuti plays in the background on every inner page (Samples, Merch, Press Kit).
// Starts by itself when the browser allows it, otherwise on the first tap/click/key. Never two sounds at once.
(function(){
  var VOL = 0.45, off = false, held = false, started = false;
  try { off = localStorage.getItem('dgMusic') === 'off'; } catch (e) {}
  var a = document.createElement('audio');
  a.src = '/tuti.mp3'; a.loop = true; a.preload = 'auto'; a.volume = VOL;
  var t0 = 0; try { t0 = parseFloat(sessionStorage.getItem('dgTutiT')) || 0; } catch (e) {}
  if (t0 > 0) a.addEventListener('loadedmetadata', function(){ if (a.currentTime < 1 && t0 < a.duration - 2) a.currentTime = t0; }, { once: true });
  document.body.appendChild(a);

  var b = document.createElement('button');
  b.type = 'button'; b.id = 'musicBtn'; b.setAttribute('aria-label', 'Music on/off'); b.title = 'Music';
  b.style.cssText = 'position:fixed;bottom:18px;left:18px;z-index:9999;width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(12,12,13,.75);color:#fff;font-size:20px;cursor:pointer;backdrop-filter:blur(6px);box-shadow:0 2px 12px rgba(0,0,0,.5)';
  document.body.appendChild(b);
  function paint(){ b.textContent = a.paused ? '🔇' : '🔊'; }
  a.addEventListener('play', paint); a.addEventListener('pause', paint); paint();

  function play(){
    if (off || held || window.DG_RENO) return;
    a.volume = VOL;
    a.play().then(function(){ started = true; stop(); }).catch(function(){});
  }
  // remember the position so the song continues on the next page
  window.addEventListener('pagehide', function(){ try { sessionStorage.setItem('dgTutiT', String(a.currentTime || 0)); } catch (e) {} });

  var SKIP = '#musicBtn,video,iframe,.yt,[data-yt],[data-video],[data-short]';
  var EV = ['pointerdown','click','keydown','touchend'];
  function first(e){
    if (e && e.target && e.target.closest && e.target.closest(SKIP)) { stop(); return; }
    play();
  }
  function stop(){ EV.forEach(function(t){ document.removeEventListener(t, first, true); }); }
  EV.forEach(function(t){ document.addEventListener(t, first, true); });

  function hold(){ held = true; a.pause(); stop(); }
  document.addEventListener('play', function(e){ if (e.target !== a && e.target.tagName === 'VIDEO') hold(); }, true);
  document.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('.yt,[data-yt],[data-video],[data-short]')) hold(); }, true);
  window.addEventListener('blur', function(){
    setTimeout(function(){ var x = document.activeElement; if (x && x.tagName === 'IFRAME') hold(); }, 0);
  });

  b.addEventListener('click', function(){
    if (a.paused) {
      off = false; held = false; try { localStorage.removeItem('dgMusic'); } catch (e) {}
      document.querySelectorAll('video').forEach(function(v){ v.pause(); });
      play();
    } else { a.pause(); off = true; try { localStorage.setItem('dgMusic', 'off'); } catch (e) {} }
  });

  play(); // autoplay when the browser allows (usually yes after a click on the home page)
})();
