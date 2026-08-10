/* WHITEVOID — site behavior.
   Ported from the component script in _design/WHITEVOID.dc.html.
   Everything is progressive: with JS off the pages still read and the forms
   still submit natively. Hover glows are pure CSS and live in whitevoid.css. */

(function () {
  'use strict';

  /* ==================================================================
     CONTACT FORM ENDPOINT — paste your form-service URL here.

       Formspree   https://formspree.io/f/xxxxxxxx
       Web3Forms   https://api.web3forms.com/submit   (also set ACCESS_KEY)

     Until this is filled in, the form falls back to opening the visitor's
     mail client addressed to CONTACT_EMAIL so no enquiry is ever lost.
     ================================================================== */
  var FORM_ENDPOINT = '';
  var WEB3FORMS_ACCESS_KEY = '';
  var CONTACT_EMAIL = 'whitevoidagency@gmail.com';

  var NARROW = '(max-width: 940px)';
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduced = function () {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  /* ---------------------------------------------------------- mobile menu */

  function menu() {
    var panel = $('[data-menu]');
    var open = $('[data-menu-open]');
    var close = $('[data-menu-close]');
    if (!panel || !open) return;

    var last = null;
    var show = function () {
      last = document.activeElement;
      panel.hidden = false;
      document.body.style.overflow = 'hidden';
      open.setAttribute('aria-expanded', 'true');
      var first = panel.querySelector('a, button');
      if (first) first.focus();
    };
    var hide = function () {
      panel.hidden = true;
      document.body.style.overflow = '';
      open.setAttribute('aria-expanded', 'false');
      if (last && last.focus) last.focus();
    };

    open.addEventListener('click', show);
    if (close) close.addEventListener('click', hide);
    panel.addEventListener('click', function (e) {
      if (e.target.closest('a')) hide();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) hide();
    });
    if (window.matchMedia) {
      window.matchMedia(NARROW).addEventListener('change', function (e) {
        if (!e.matches && !panel.hidden) hide();
      });
    }
  }

  /* ------------------------------------------------------- scroll veil */

  function veil() {
    var el = $('[data-veil]');
    if (!el) return;
    var range = 1;
    var queued = false;
    var val = '';

    var measure = function () {
      range = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    };
    var paint = function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false;
        var p = Math.min(Math.max(window.pageYOffset / range, 0), 1);
        var next = Math.min(0.9, Math.pow(p, 0.8) * 1.02).toFixed(3);
        if (next !== val) { val = next; el.style.opacity = next; }
      });
    };

    measure();
    paint();
    window.addEventListener('scroll', paint, { passive: true });
    window.addEventListener('resize', function () { measure(); paint(); }, { passive: true });
  }

  /* --------------------------------------------------------- cursor haze */

  /* Pointer events only write to a plain object — never to layout — and a single
     rAF loop eases toward it and writes the gradient straight to the node. */
  function haze() {
    var el = $('[data-haze]');
    if (!el) return;

    var pos = { x: -1, y: -1 };
    var cur = { x: -1, y: -1 };
    var on = false;
    var raf = null;
    var color = el.getAttribute('data-haze') || '#8b5cf6';

    var rgba = function (hex, a) {
      var h = String(hex).replace('#', '');
      if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
      var n = parseInt(h, 16) || 0;
      return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
    };

    var write = function (x, y, visible) {
      el.style.opacity = visible ? '1' : '0';
      if (!visible) return;
      var r = Math.round(Math.max(window.innerWidth, window.innerHeight) * 0.5);
      el.style.background = 'radial-gradient(' + r + 'px circle at ' +
        Math.round(x) + 'px ' + Math.round(y) + 'px,' +
        rgba(color, 0.26) + ' 0%,' + rgba(color, 0.1) + ' 34%,transparent 68%)';
    };

    var loop = function () {
      if (raf) return;
      var still = reduced();
      var tick = function () {
        raf = null;
        if (cur.x < 0) { cur.x = pos.x; cur.y = pos.y; }
        var k = still ? 1 : 0.12;
        cur.x += (pos.x - cur.x) * k;
        cur.y += (pos.y - cur.y) * k;
        write(cur.x, cur.y, on);
        var settled = Math.abs(pos.x - cur.x) < 0.6 && Math.abs(pos.y - cur.y) < 0.6;
        if (!settled) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    var move = function (x, y) { pos.x = x; pos.y = y; on = true; loop(); };

    window.addEventListener('mousemove', function (e) { move(e.clientX, e.clientY); }, { passive: true });
    window.addEventListener('touchmove', function (e) {
      var t = e.touches[0]; if (t) move(t.clientX, t.clientY);
    }, { passive: true });
    window.addEventListener('pointerleave', function () { on = false; loop(); }, { passive: true });
  }

  /* ------------------------------------------------------- pricing tabs */

  function pricing() {
    var wrap = $('[data-tabs]');
    if (!wrap) return;

    var btns = $$('[data-tab]', wrap);
    var ind = $('.wv-tabs__indicator', wrap);
    var panels = $$('[data-panel]');
    var prev = [];
    var current = '';

    var sync = function () {
      var active = btns.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0];
      if (active && ind) {
        ind.style.width = active.offsetWidth + 'px';
        ind.style.height = active.offsetHeight + 'px';
        ind.style.top = active.offsetTop + 'px';
        ind.style.transform = 'translateX(' + active.offsetLeft + 'px)';
      }
    };

    var count = function (spans) {
      if (!spans.length) return;
      var targets = spans.map(function (el) { return parseFloat(el.getAttribute('data-price')) || 0; });
      var fmt = function (v) { return Math.round(v).toLocaleString('en-US'); };
      var from = prev;
      prev = targets;

      if (document.visibilityState === 'hidden' || reduced()) {
        spans.forEach(function (el, i) { el.textContent = fmt(targets[i]); });
        return;
      }
      spans.forEach(function (el, i) {
        var target = targets[i];
        var start = from[i] != null ? from[i] : 0;
        if (el.__raf) cancelAnimationFrame(el.__raf);
        var t0 = performance.now(), dur = 900, delay = i * 130;
        var step = function (now) {
          var p = Math.min(1, Math.max(0, (now - t0 - delay) / dur));
          var e = 1 - Math.pow(1 - p, 3);
          el.textContent = fmt(start + (target - start) * e);
          el.__raf = p < 1 ? requestAnimationFrame(step) : null;
        };
        el.textContent = fmt(start);
        el.__raf = requestAnimationFrame(step);
      });
    };

    var reveal = function (panel, doCount) {
      var plans = $$('.wv-plan', panel);
      if (reduced()) {
        plans.forEach(function (el) { el.classList.add('is-in'); });
      } else {
        plans.forEach(function (el) { el.classList.remove('is-in'); });
        void panel.offsetHeight;
        plans.forEach(function (el, i) {
          el.style.transitionDelay = (i * 0.13) + 's';
          el.classList.add('is-in');
        });
      }
      if (doCount) count($$('[data-price]', panel));
    };

    var select = function (key, animate) {
      if (key === current) return;
      current = key;
      btns.forEach(function (b) {
        var on = b.getAttribute('data-tab') === key;
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.setAttribute('tabindex', on ? '0' : '-1');
      });
      panels.forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== key; });
      sync();
      if (animate) reveal($('[data-panel="' + key + '"]'), true);
    };

    btns.forEach(function (b) {
      b.addEventListener('click', function () { select(b.getAttribute('data-tab'), true); });
    });
    /* roving arrow keys across the tablist */
    wrap.addEventListener('keydown', function (e) {
      var i = btns.indexOf(document.activeElement);
      if (i < 0) return;
      var next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -1;
      if (next < 0 || next >= btns.length) return;
      e.preventDefault();
      btns[next].focus();
      select(btns[next].getAttribute('data-tab'), true);
    });

    var params = new URLSearchParams(window.location.search);
    var start = params.get('tab');
    var valid = btns.map(function (b) { return b.getAttribute('data-tab'); });
    select(valid.indexOf(start) > -1 ? start : (wrap.getAttribute('data-tabs') || valid[0]), false);

    window.addEventListener('resize', sync, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync);
    setTimeout(sync, 60);

    /* first reveal waits until the section is actually on screen */
    var section = $('[data-pricing]');
    var fire = function () { reveal($('[data-panel="' + current + '"]'), true); };
    if (!section || !window.IntersectionObserver || reduced()) { fire(); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); fire(); }
    }, { threshold: 0.12 });
    io.observe(section);
  }

  /* -------------------------------------------------------- contact form */

  function form() {
    var el = $('[data-form]');
    if (!el) return;
    var status = $('[data-form-status]');
    var error = $('[data-form-error]');
    var again = $('[data-form-again]');
    var submit = el.querySelector('button[type="submit"]');

    var mailto = function (data) {
      var name = [data.get('first'), data.get('last')].filter(Boolean).join(' ');
      var body = 'From: ' + (name || '(no name)') + '\nEmail: ' + (data.get('email') || '') +
        '\n\n' + (data.get('message') || '');
      window.location.href = 'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent('Website enquiry' + (name ? ' — ' + name : '')) +
        '&body=' + encodeURIComponent(body);
    };

    var done = function () {
      el.hidden = true;
      if (status) status.hidden = false;
    };

    el.addEventListener('submit', function (e) {
      e.preventDefault();
      if (error) error.hidden = true;
      if (el.querySelector('[name="company"]').value) return;   // honeypot
      if (!el.reportValidity()) return;

      var data = new FormData(el);
      if (!FORM_ENDPOINT) {
        console.warn('[whitevoid] FORM_ENDPOINT is not set in assets/js/whitevoid.js — ' +
          'falling back to a mailto: handoff.');
        mailto(data);
        done();
        return;
      }
      if (WEB3FORMS_ACCESS_KEY) data.append('access_key', WEB3FORMS_ACCESS_KEY);

      if (submit) { submit.disabled = true; submit.textContent = 'Sending…'; }
      fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          done();
        })
        .catch(function () {
          if (error) {
            error.hidden = false;
            error.textContent = 'That didn’t send. Email ' + CONTACT_EMAIL + ' and we’ll pick it up.';
          }
        })
        .then(function () {
          if (submit) { submit.disabled = false; submit.textContent = 'Submit'; }
        });
    });

    if (again) {
      again.addEventListener('click', function () {
        el.reset();
        el.hidden = false;
        if (status) status.hidden = true;
        var first = el.querySelector('input');
        if (first) first.focus();
      });
    }
  }

  /* -------------------------------------------------- service detail stage */

  /* The frame never scrolls. Wheel / touch / keys advance an internal progress
     value; only the step list translates, fading rows as they pass the top line.
     Below 940px the CSS turns this back into an ordinary stacked document and
     every handler below no-ops. */
  function stage() {
    var root = $('[data-stage]');
    if (!root) return;
    var list = $('.wv-steps', root);
    var rows = $$('.wv-step', root);
    if (!list || !rows.length) return;

    var bar = $$('[data-bar]', root);
    var counters = $$('[data-count]', root);
    var flip = $('[data-flip]', root);
    var flipNum = $('[data-flip-num]', root);
    var flipTitle = $('[data-flip-title]', root);
    var hint = $('[data-hint]', root);

    var max = rows.length - 1;
    var target = 0;
    var active = -1;
    var flipT = null;
    var mq = window.matchMedia ? window.matchMedia(NARROW) : { matches: false };
    var on = function () { return !mq.matches; };
    var pad = function (v) { return String(v).padStart(2, '0'); };

    var doFlip = function (num, title) {
      if (!flip || !flipNum || !flipTitle) return;
      var swap = function () { flipNum.textContent = num; flipTitle.textContent = title; };
      if (flipT) clearTimeout(flipT);
      if (reduced() || active === 0) { swap(); return; }
      flip.style.transition = 'transform .17s cubic-bezier(.55,0,1,.45), opacity .17s ease';
      flip.style.transform = 'rotateX(-84deg)';
      flip.style.opacity = '0.12';
      flipT = setTimeout(function () {
        swap();
        flip.style.transition = 'none';
        flip.style.transform = 'rotateX(84deg)';
        requestAnimationFrame(function () {
          flip.style.transition = 'transform .3s cubic-bezier(0,.55,.45,1), opacity .3s ease';
          flip.style.transform = 'rotateX(0deg)';
          flip.style.opacity = '1';
        });
      }, 170);
    };

    var paint = function () {
      if (!on()) return;
      var H = list.clientHeight || 1;
      var base = Math.max(28, H * 0.07);
      var gap = Math.max(150, H * 0.28);

      rows.forEach(function (el, i) {
        var y = base + (i - target) * gap;
        el.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
        var fade = y >= base ? 1 : Math.max(0, (y + gap * 0.55) / (base + gap * 0.55));
        var near = Math.abs(i - target) < 0.5;
        el.style.opacity = (fade * (near ? 1 : 0.72)).toFixed(3);
        el.classList.toggle('is-near', near);
      });

      var pct = (max ? (target / max) * 100 : 100).toFixed(1) + '%';
      bar.forEach(function (b) { b.style.width = pct; });

      var idx = Math.max(0, Math.min(max, Math.round(target)));
      if (idx !== active) {
        active = idx;
        counters.forEach(function (c) { c.textContent = pad(idx + 1) + ' / ' + pad(rows.length); });
        var h = rows[idx].querySelector('h2');
        doFlip('Part ' + pad(idx + 1), h ? h.textContent : '');
      }
      if (hint) hint.classList.toggle('is-off', target > 0.2);
    };

    var nudge = function (d) {
      var next = Math.max(0, Math.min(max, target + d));
      if (next === target) return;
      target = next;
      paint();
    };

    var lock = function () {
      document.body.style.overflow = on() ? 'hidden' : '';
      if (on()) { paint(); } else {
        rows.forEach(function (el) { el.style.transform = ''; el.style.opacity = ''; });
      }
    };

    window.addEventListener('wheel', function (e) {
      if (!on()) return;
      e.preventDefault();
      nudge(e.deltaY * 0.0024);
    }, { passive: false });

    var ty = null;
    window.addEventListener('touchstart', function (e) {
      if (on() && e.touches[0]) ty = e.touches[0].clientY;
    }, { passive: true });
    window.addEventListener('touchmove', function (e) {
      if (!on() || ty == null || !e.touches[0]) return;
      var y = e.touches[0].clientY;
      nudge((ty - y) * 0.006);
      ty = y;
      e.preventDefault();
    }, { passive: false });

    window.addEventListener('keydown', function (e) {
      if (!on()) return;
      var k = e.key;
      if (k === 'ArrowDown' || k === 'PageDown' || k === ' ') { e.preventDefault(); nudge(1); }
      else if (k === 'ArrowUp' || k === 'PageUp') { e.preventDefault(); nudge(-1); }
      else if (k === 'Home') { e.preventDefault(); target = 0; paint(); }
      else if (k === 'End') { e.preventDefault(); target = max; paint(); }
    });

    window.addEventListener('resize', function () { lock(); }, { passive: true });
    if (mq.addEventListener) mq.addEventListener('change', lock);

    lock();
    setTimeout(paint, 220);
  }

  /* ------------------------------------------------------------- startup */

  function init() {
    menu();
    veil();
    haze();
    pricing();
    form();
    stage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
