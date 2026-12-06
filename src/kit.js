/* Spielesammlung: gemeinsame Bausteine für die Klassiker. Kein Framework, kein Server. */
(function (global) {
  'use strict';
  var K = {};
  K.$ = function (s, el) { return (el || document).querySelector(s); };
  K.$$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  K.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  K.fmt = function (n) { return Number(n || 0).toLocaleString('de-DE'); };
  K.haptic = function (ms) { try { if (navigator.vibrate) navigator.vibrate(ms || 8); } catch (e) {} };

  // ---------- Speicher ----------
  K.store = function (key) {
    return {
      get: function (def) { try { var r = localStorage.getItem(key); return r ? JSON.parse(r) : def; } catch (e) { return def; } },
      set: function (v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} },
      clear: function () { try { localStorage.removeItem(key); } catch (e) {} }
    };
  };

  // ---------- Farben ----------
  K.PCOLORS = ['#2E6FD0', '#D2453B', '#2F9A55', '#E39A1E', '#8A5BC9', '#1F9AA0', '#C9497E', '#5B6B2A'];
  // Die 6 Würfel vom Schlüsselbund (Farben anpassbar im Würfelbecher)
  K.DICE = [
    { key: 'weiss', name: 'Weiß', fill: '#F7F5EF', pip: '#1E2220', edge: '#D9D5CB' },
    { key: 'gelb', name: 'Gelb', fill: '#F4C531', pip: '#3B2C00', edge: '#D6A81A' },
    { key: 'blau', name: 'Blau', fill: '#2F6FD0', pip: '#FFFFFF', edge: '#2257A8' },
    { key: 'gruen', name: 'Grün', fill: '#2F9A55', pip: '#FFFFFF', edge: '#247A42' },
    { key: 'orange', name: 'Orange', fill: '#EE7F2D', pip: '#FFFFFF', edge: '#C9631A' },
    { key: 'lila', name: 'Lila', fill: '#8A5BC9', pip: '#FFFFFF', edge: '#6D43A6' }
  ];
  K.DIE_PALETTE = [
    { name: 'Weiß', fill: '#F7F5EF', pip: '#1E2220', edge: '#D9D5CB' },
    { name: 'Schwarz', fill: '#26282C', pip: '#FFFFFF', edge: '#111214' },
    { name: 'Rot', fill: '#D2453B', pip: '#FFFFFF', edge: '#A9332B' },
    { name: 'Gelb', fill: '#F4C531', pip: '#3B2C00', edge: '#D6A81A' },
    { name: 'Grün', fill: '#2F9A55', pip: '#FFFFFF', edge: '#247A42' },
    { name: 'Blau', fill: '#2F6FD0', pip: '#FFFFFF', edge: '#2257A8' },
    { name: 'Orange', fill: '#EE7F2D', pip: '#FFFFFF', edge: '#C9631A' },
    { name: 'Lila', fill: '#8A5BC9', pip: '#FFFFFF', edge: '#6D43A6' },
    { name: 'Rosa', fill: '#E7719E', pip: '#FFFFFF', edge: '#C2537E' },
    { name: 'Türkis', fill: '#22A6A0', pip: '#FFFFFF', edge: '#178480' },
    { name: 'Silber', fill: '#A9B1B8', pip: '#1E2220', edge: '#8A929A' },
    { name: 'Braun', fill: '#9A6B3A', pip: '#FFFFFF', edge: '#7A5228' }
  ];
  var PIPS = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  // Würfel als SVG. c: Farbobjekt oder Index in K.DICE
  K.die = function (v, c, size, opt) {
    opt = opt || {}; size = size || 52;
    var col = typeof c === 'number' ? K.DICE[c % K.DICE.length] : (c || K.DICE[0]);
    var dots = (PIPS[v] || []).map(function (i) {
      return '<circle cx="' + (25 + (i % 3) * 25) + '" cy="' + (25 + Math.floor(i / 3) * 25) + '" r="8.2" fill="' + col.pip + '"/>';
    }).join('');
    var q = v ? '' : '<text x="50" y="62" text-anchor="middle" font-size="34" font-weight="700" fill="' + col.pip + '" opacity=".45" font-family="system-ui">?</text>';
    return '<svg class="k-die' + (opt.cls ? ' ' + opt.cls : '') + '" width="' + size + '" height="' + size + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<rect x="3" y="6" width="94" height="91" rx="22" fill="' + col.edge + '"/>' +
      '<rect x="3" y="3" width="94" height="90" rx="22" fill="' + col.fill + '" stroke="' + col.edge + '" stroke-width="2.5"/>' +
      '<rect x="3" y="3" width="94" height="90" rx="22" fill="url(#kShine)"/>' + dots + q + '</svg>';
  };
  function mountDefs() {
    if (document.getElementById('kDefs')) return;
    var d = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    d.id = 'kDefs'; d.setAttribute('width', '0'); d.setAttribute('height', '0'); d.style.position = 'absolute';
    d.innerHTML = '<defs><linearGradient id="kShine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></linearGradient></defs>';
    document.body.prepend(d);
  }

  // ---------- Icons ----------
  K.ICON = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h7"/></svg>',
    restart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2.2.6 3.5 2.6 3.5 6"/></svg>',
    dice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4.5"/><circle cx="8.5" cy="8.5" r="1.3" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6"/></svg>'
  };

  // ---------- Avatar ----------
  K.initials = function (name) { var n = String(name || '?').trim(); return (n[0] || '?').toUpperCase(); };
  K.avatar = function (name, i, cls) {
    return '<span class="k-av' + (cls ? ' ' + cls : '') + '" style="background:' + K.PCOLORS[i % K.PCOLORS.length] + '">' + K.esc(K.initials(name)) + '</span>';
  };

  // ---------- Kopfzeile ----------
  K.top = function (opt) {
    var h = document.createElement('header'); h.className = 'k-top';
    h.innerHTML = '<a class="k-icon-btn" href="' + (opt.back || 'wuerfelpad.html') + '" aria-label="Zurück zur Spielesammlung">' + K.ICON.back + '</a>' +
      '<div class="k-title" id="kTitle">' + K.esc(opt.title) + (opt.sub ? '<small>' + K.esc(opt.sub) + '</small>' : '') + '</div>' +
      (opt.onMenu ? '<button class="k-icon-btn" id="kMenu" aria-label="Menü">' + K.ICON.more + '</button>' : '');
    document.body.prepend(h);
    if (opt.onMenu) h.querySelector('#kMenu').onclick = opt.onMenu;
    var on = false;
    window.addEventListener('scroll', function () { var s = window.scrollY > 4; if (s !== on) { on = s; h.classList.toggle('scrolled', s); } }, { passive: true });
    return { setTitle: function (t, sub) { K.$('#kTitle').innerHTML = K.esc(t) + (sub ? '<small>' + K.esc(sub) + '</small>' : ''); } };
  };

  // ---------- Bottom Sheet ----------
  var openSheet = null;
  K.sheet = function (html, opt) {
    opt = opt || {};
    if (openSheet) openSheet.close(true);
    var bg = document.createElement('div'); bg.className = 'k-sheet-bg';
    var sh = document.createElement('div'); sh.className = 'k-sheet'; sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true');
    sh.innerHTML = '<div class="k-grab"></div>' + html;
    document.body.appendChild(bg); document.body.appendChild(sh);
    requestAnimationFrame(function () { bg.classList.add('on'); sh.classList.add('on'); });
    var api = {
      el: sh,
      close: function (quick) {
        if (openSheet !== api) return; openSheet = null;
        bg.classList.remove('on'); sh.classList.remove('on');
        setTimeout(function () { bg.remove(); sh.remove(); }, quick ? 0 : 280);
        if (opt.onClose) opt.onClose();
      }
    };
    bg.onclick = function () { if (!opt.locked) api.close(); };
    // Nach unten wischen schließt
    var y0 = null;
    sh.addEventListener('touchstart', function (e) { if (sh.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
    sh.addEventListener('touchmove', function (e) { if (y0 == null) return; var dy = e.touches[0].clientY - y0; if (dy > 0) sh.style.transform = 'translateY(' + dy + 'px)'; }, { passive: true });
    sh.addEventListener('touchend', function (e) { if (y0 == null) return; var dy = e.changedTouches[0].clientY - y0; sh.style.transform = ''; y0 = null; if (dy > 90 && !opt.locked) api.close(); });
    openSheet = api;
    return api;
  };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openSheet) openSheet.close(); });

  K.menu = function (items) {
    var s = K.sheet(items.map(function (it, i) {
      return '<button class="k-menu-item' + (it.danger ? ' danger' : '') + '" data-i="' + i + '">' + (K.ICON[it.icon] || '') + '<span>' + K.esc(it.label) + '</span></button>';
    }).join(''));
    K.$$('.k-menu-item', s.el).forEach(function (b) { b.onclick = function () { var it = items[+b.dataset.i]; s.close(true); it.fn(); }; });
  };
  K.confirm = function (title, text, ok, fn, danger) {
    var s = K.sheet('<h2>' + K.esc(title) + '</h2><p>' + K.esc(text) + '</p><div class="k-acts"><button class="k-btn block ' + (danger ? 'pri" style="background:var(--bad);border-color:var(--bad)' : 'pri') + '" id="kOk">' + K.esc(ok) + '</button><button class="k-btn block ghost" id="kNo">Abbrechen</button></div>');
    K.$('#kOk', s.el).onclick = function () { s.close(true); fn(); };
    K.$('#kNo', s.el).onclick = function () { s.close(); };
  };

  // ---------- Toast ----------
  var tt = 0;
  K.toast = function (msg) {
    var t = K.$('.k-toast'); if (!t) { t = document.createElement('div'); t.className = 'k-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('on'); }, 2200);
  };

  // ---------- Spieler-Setup ----------
  var lastPlayers = K.store('sammlung.letzteSpieler');
  K.setup = function (el, opt) {
    var min = opt.min || 1, max = opt.max || 8;
    var names = (opt.names && opt.names.length ? opt.names : lastPlayers.get(['', ''])).slice(0, max);
    while (names.length < Math.max(min, 1)) names.push('');
    function draw() {
      el.innerHTML = '<div class="k-players">' + names.map(function (n, i) {
        return '<div class="k-prow">' + K.avatar(n || String(i + 1), i) + '<input value="' + K.esc(n) + '" placeholder="Spieler ' + (i + 1) + '" maxlength="16" data-i="' + i + '" enterkeyhint="next" autocomplete="off">' +
          (names.length > min ? '<button class="k-icon-btn" data-del="' + i + '" aria-label="Spieler entfernen">' + K.ICON.x + '</button>' : '') + '</div>';
      }).join('') + (names.length < max ? '<button class="k-add" id="kAddP">' + K.ICON.plus.replace('<svg', '<svg width="20" height="20"') + ' Spieler hinzufügen</button>' : '') + '</div>';
      K.$$('input', el).forEach(function (inp) {
        inp.oninput = function () { names[+inp.dataset.i] = inp.value; var av = inp.previousElementSibling; av.textContent = K.initials(inp.value || String(+inp.dataset.i + 1)); };
        inp.onkeydown = function (e) { if (e.key === 'Enter') { var nx = K.$('input[data-i="' + (+inp.dataset.i + 1) + '"]', el); if (nx) nx.focus(); else inp.blur(); } };
      });
      K.$$('[data-del]', el).forEach(function (b) { b.onclick = function () { names.splice(+b.dataset.del, 1); draw(); }; });
      var add = K.$('#kAddP', el); if (add) add.onclick = function () { names.push(''); draw(); var inps = K.$$('input', el); inps[inps.length - 1].focus(); };
    }
    draw();
    return {
      names: function () {
        var out = names.map(function (n, i) { n = String(n || '').trim(); return n || 'Spieler ' + (i + 1); });
        lastPlayers.set(names.map(function (n) { return String(n || '').trim(); }));
        return out;
      }
    };
  };

  K.init = function () { mountDefs(); };
  global.K = K;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountDefs); else mountDefs();
})(window);
