/* QTIT Webex Contact Center Labs — site behaviour (vanilla, no dependencies) */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var DATA = window.QTIT || { labs: [] };
  var CAPTURE = false;
  try { CAPTURE = new URLSearchParams(window.location.search).has('capture'); } catch (e) {}
  var IS_LAB = document.body.classList.contains('page-lab');
  var BASE = IS_LAB ? '../' : '';

  /* ---------------------------------------------------------------- theme */
  (function theme() {
    var root = document.documentElement;
    var saved = store.get('qtit.theme', null);
    var sys = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    var qp = null;
    try { qp = new URLSearchParams(window.location.search).get('theme'); } catch (e) {}
    root.setAttribute('data-theme', (qp === 'dark' || qp === 'light') ? qp : (saved || sys));
    $$('.theme-toggle').forEach(function (b) {
      b.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        store.set('qtit.theme', next);
      });
    });
  })();

  /* ---------------------------------------------------------------- mobile nav */
  (function mobileNav() {
    var btn = $('.nav-toggle'), nav = $('.mobile-nav');
    if (!btn || !nav) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.hidden = open;
    });
  })();

  /* ---------------------------------------------------------------- reveal */
  (function reveal() {
    var els = $$('.reveal');
    if (!els.length) return;
    var reduce = CAPTURE || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (reduce) { els.forEach(function (e) { e.classList.add('is-in'); }); return; }
    els.forEach(function (e, i) { e.style.transitionDelay = Math.min(i * 45, 220) + 'ms'; });
    var check = function () {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      for (var i = els.length - 1; i >= 0; i--) {
        var r = els[i].getBoundingClientRect();
        if (r.top < vh * 0.94 && r.bottom > -40) { els[i].classList.add('is-in'); els.splice(i, 1); }
      }
      if (!els.length) {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      }
    };
    var ticking = false;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { check(); ticking = false; });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    check();
    setTimeout(check, 60);
    setTimeout(check, 400);
    window.addEventListener('load', check);
  })();

  /* ---------------------------------------------------------------- tagline */
  (function tagline() {
    var words = $$('.tagline .tg');
    if (!words.length) return;
    var i = 0;
    var tick = function () {
      words.forEach(function (w) { w.classList.remove('is-lit'); });
      words[i].classList.add('is-lit');
      i = (i + 1) % words.length;
    };
    tick();
    setInterval(tick, 1900);
  })();

  /* ---------------------------------------------------------------- counters */
  (function counters() {
    var nums = $$('[data-count]');
    if (!nums.length) return;
    if (CAPTURE) { nums.forEach(function (el) { el.textContent = (parseInt(el.getAttribute('data-count'),10)||0).toLocaleString('en-US') + (el.getAttribute('data-suffix')||''); }); return; }
    var run = function (el) {
      if (el.getAttribute('data-run')) return;
      el.setAttribute('data-run', '1');
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      var t0 = null, dur = 900;
      var step = function (ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString('en-US') + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString('en-US') + suffix;
      };
      requestAnimationFrame(step);
      setTimeout(function () { el.textContent = target.toLocaleString('en-US') + suffix; }, dur + 200);
    };
    nums.forEach(run);
  })();

  /* ---------------------------------------------------------------- card spotlight */
  $$('.lab-card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------------------------------------------------------------- progress */
  var Progress = {
    key: 'qtit.progress.v1',
    all: function () { return store.get(this.key, {}); },
    isDone: function (slug) { return !!this.all()[slug]; },
    toggle: function (slug) {
      var all = this.all();
      if (all[slug]) { delete all[slug]; } else { all[slug] = Date.now(); }
      store.set(this.key, all);
      this.paint();
      return !!all[slug];
    },
    count: function () { return Object.keys(this.all()).length; },
    last: function () {
      var all = this.all(), keys = Object.keys(all);
      if (!keys.length) return null;
      keys.sort(function (a, b) { return all[b] - all[a]; });
      return keys[0];
    },
    paint: function () {
      var all = this.all(), n = Object.keys(all).length;
      $$('[data-complete]').forEach(function (b) {
        var slug = b.getAttribute('data-complete');
        var on = !!all[slug];
        b.classList.toggle('is-done', on);
        var label = $('[data-complete-label]', b);
        if (label) label.textContent = on ? 'Completed' : 'Mark as complete';
        b.setAttribute('aria-pressed', String(on));
      });
      $$('.lab-card').forEach(function (c) {
        c.classList.toggle('is-done', !!all[c.getAttribute('data-slug')]);
      });
      $$('.rail-item').forEach(function (li) {
        var a = li.querySelector('a');
        if (!a) return;
        var slug = (a.getAttribute('href') || '').replace('.html', '');
        li.classList.toggle('is-done', !!all[slug]);
      });
      var slot = $('#continue-slot');
      if (slot) {
        var last = this.last();
        if (!last) { slot.hidden = true; slot.innerHTML = ''; }
        else {
          var lab = (DATA.labs || []).filter(function (l) { return l.slug === last; })[0];
          if (lab) {
            var pct = Math.round((n / DATA.labs.length) * 100);
            slot.hidden = false;
            slot.innerHTML = '<div class="resume"><span class="r-num">' + n + ' / ' + DATA.labs.length + ' complete</span>' +
              '<div><b>Pick up where you left off</b><small>Lab ' + lab.n + ' · ' + lab.title + '</small></div>' +
              '<span class="r-bar"><i style="width:' + pct + '%"></i></span>' +
              '<a class="btn btn-soft btn-sm" href="' + BASE + 'labs/' + lab.slug + '.html">Resume</a></div>';
          }
        }
      }
    }
  };
  window.QTITProgress = Progress;

  $$('[data-complete]').forEach(function (b) {
    b.addEventListener('click', function () { Progress.toggle(b.getAttribute('data-complete')); });
  });
  Progress.paint();

  /* ---------------------------------------------------------------- library filter */
  (function library() {
    var grid = $('#lab-grid');
    if (!grid) return;
    var cards = $$('.lab-card', grid);
    var chips = $$('.fchip');
    var search = $('#lab-search');
    var sort = $('#lab-sort');
    var count = $('#lib-count');
    var empty = $('#lib-empty');
    var state = { track: 'all', q: '', sort: 'n' };

    function apply() {
      var shown = 0;
      var q = state.q.trim().toLowerCase();
      cards.forEach(function (c) {
        var track = c.getAttribute('data-track');
        var hay = (c.getAttribute('data-title') + ' ' + c.textContent + ' Lab ' + c.getAttribute('data-n')).toLowerCase();
        var ok = (state.track === 'all' || track === state.track) && (!q || hay.indexOf(q) > -1);
        c.style.display = ok ? '' : 'none';
        if (ok) shown++;
      });
      var list = cards.slice().sort(function (a, b) {
        if (state.sort === 'mins') return (+b.getAttribute('data-mins')) - (+a.getAttribute('data-mins'));
        if (state.sort === 'diff') {
          var rank = { EASY: 0, MID: 1, HARD: 2, TBD: 3 };
          var d = (rank[a.getAttribute('data-diff')] || 0) - (rank[b.getAttribute('data-diff')] || 0);
          return d !== 0 ? d : (+a.getAttribute('data-n')) - (+b.getAttribute('data-n'));
        }
        return (+a.getAttribute('data-n')) - (+b.getAttribute('data-n'));
      });
      list.forEach(function (c) { grid.appendChild(c); });
      if (count) count.textContent = shown + ' of ' + cards.length + ' labs';
      if (empty) empty.hidden = shown !== 0;
    }
    chips.forEach(function (ch) {
      ch.addEventListener('click', function () {
        chips.forEach(function (o) { o.classList.remove('is-on'); });
        ch.classList.add('is-on');
        state.track = ch.getAttribute('data-filter');
        apply();
      });
    });
    if (search) search.addEventListener('input', function () { state.q = search.value; apply(); });
    if (sort) sort.addEventListener('change', function () { state.sort = sort.value; apply(); });
    $$('[data-reset]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.track = 'all'; state.q = ''; if (search) search.value = '';
        chips.forEach(function (o) { o.classList.toggle('is-on', o.getAttribute('data-filter') === 'all'); });
        apply();
      });
    });
    apply();
  })();

  /* ---------------------------------------------------------------- command palette */
  (function palette() {
    var box = $('.palette');
    if (!box) return;
    var input = $('#palette-input');
    var results = $('#palette-results');
    var items = [];
    var sel = 0;

    function hrefFor(slug, anchor) {
      return BASE + 'labs/' + slug + '.html' + (anchor ? '#' + anchor : '');
    }
    function render(q) {
      var query = q.trim().toLowerCase();
      var out = [];
      (DATA.labs || []).forEach(function (lab) {
        var titleHit = !query || lab.title.toLowerCase().indexOf(query) > -1;
        var headHits = [];
        if (query) {
          (lab.heads || []).forEach(function (h) {
            if (h[1].toLowerCase().indexOf(query) > -1) headHits.push(h);
          });
        }
        if (titleHit || headHits.length) out.push({ lab: lab, heads: headHits.slice(0, 4) });
      });
      items = [];
      var html = '';
      if (!out.length) {
        html = '<div class="palette-empty">Nothing matches “' + q.replace(/[<>&]/g, '') + '”. Try “routing”, “analyzer” or “WhatsApp”.</div>';
      } else {
        out.slice(0, 8).forEach(function (group) {
          var lab = group.lab;
          html += '<div class="palette-group">Lab ' + lab.n + ' · ' + lab.diff + ' · ' + (lab.mins || 'TBD') + ' min</div>';
          html += '<a class="palette-item" href="' + hrefFor(lab.slug) + '" data-idx="' + items.length + '">' +
            '<span class="p-num">' + String(lab.n).padStart(2, '0') + '</span>' +
            '<span><b>' + lab.title + '</b><small>' + (group.heads.length ? group.heads[0][1] : lab.summary.slice(0, 78) + '…') + '</small></span>' +
            '<span class="p-go"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M12.5 5.5 19 12l-6.5 6.5"/></svg></span></a>';
          items.push({ href: hrefFor(lab.slug) });
          group.heads.forEach(function (h) {
            html += '<a class="palette-item" href="' + hrefFor(lab.slug, h[0]) + '" data-idx="' + items.length + '">' +
              '<span class="p-num">↳</span><span><b style="font-weight:400">' + h[1] + '</b><small>Lab ' + lab.n + ' · ' + lab.title + '</small></span></a>';
            items.push({ href: hrefFor(lab.slug, h[0]) });
          });
        });
      }
      results.innerHTML = html;
      sel = 0;
      paintSel();
    }
    function paintSel() {
      var nodes = $$('.palette-item', results);
      nodes.forEach(function (n, i) { n.classList.toggle('is-sel', i === sel); });
      if (nodes[sel]) {
        var r = nodes[sel].getBoundingClientRect(), rr = results.getBoundingClientRect();
        if (r.bottom > rr.bottom) results.scrollTop += r.bottom - rr.bottom + 8;
        if (r.top < rr.top) results.scrollTop -= rr.top - r.top + 8;
      }
    }
    function open() {
      box.hidden = false;
      document.body.style.overflow = 'hidden';
      input.value = '';
      render('');
      setTimeout(function () { input.focus(); }, 20);
    }
    function close() {
      box.hidden = true;
      document.body.style.overflow = '';
    }
    $$('.search-open').forEach(function (b) { b.addEventListener('click', open); });
    $$('[data-palette-close]').forEach(function (b) { b.addEventListener('click', close); });
    input.addEventListener('input', function () { render(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, items.length - 1); paintSel(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); paintSel(); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        if (items[sel]) window.location.href = items[sel].href;
      } else if (e.key === 'Escape') { close(); }
    });
    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); box.hidden ? open() : close(); }
      else if (e.key === '/' && !typing && box.hidden) { e.preventDefault(); open(); }
      else if (e.key === 'Escape' && !box.hidden) { close(); }
    });
  })();

  /* ---------------------------------------------------------------- lab page */
  (function labPage() {
    if (!IS_LAB) return;
    var prose = $('#prose');
    var bar = $('#read-bar');
    var tocLinks = $$('#rail-toc a');
    var heads = $$('#prose h2[id]');

    /* reading progress + scrollspy */
    var onScroll = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      if (bar) bar.style.width = pct + '%';
      if (heads.length && tocLinks.length) {
        var active = heads[0].id, top = window.scrollY + 140;
        heads.forEach(function (hd) { if (hd.offsetTop <= top) active = hd.id; });
        tocLinks.forEach(function (a) {
          a.classList.toggle('is-on', a.getAttribute('data-toc') === active);
        });
      }
    };
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(function () { onScroll(); ticking = false; }); }
    }, { passive: true });
    onScroll();

    /* anchor offset for sticky header */
    $$('a[href^="#"]', document).forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href').slice(1);
        if (!id) return;
        var t = document.getElementById(id);
        if (!t) return;
        e.preventDefault();
        var y = t.getBoundingClientRect().top + window.scrollY - 92;
        window.scrollTo({ top: y, behavior: 'smooth' });
        history.replaceState(null, '', '#' + id);
        var sheet = $('.toc-sheet');
        if (sheet) sheet.hidden = true;
      });
    });

    /* contents sheet (mobile) */
    var sheet = $('.toc-sheet');
    if (sheet) {
      var body = $('.sheet-body', sheet);
      var build = function () {
        var html = '<p class="rail-label">Labs</p><ul class="sheet-labs">';
        (DATA.labs || []).forEach(function (l) {
          var cur = l.slug === document.querySelector('.lab-main') ? ' is-current' : '';
          html += '<li class="rail-item' + cur + '"><a href="' + l.slug + '.html"><span class="rail-n">' + String(l.n).padStart(2, '0') + '</span><span class="rail-t">' + l.title + '</span></a></li>';
        });
        html += '</ul>';
        if (heads.length) {
          html += '<p class="rail-label">On this page</p><ul class="rail-toc">';
          heads.forEach(function (hd) { html += '<li><a href="#' + hd.id + '">' + hd.textContent + '</a></li>'; });
          html += '</ul>';
        }
        body.innerHTML = html;
      };
      $$('[data-toc-open]').forEach(function (b) {
        b.addEventListener('click', function () { build(); sheet.hidden = false; });
      });
      $$('[data-toc-close]').forEach(function (b) { b.addEventListener('click', function () { sheet.hidden = true; }); });
    }

    /* variables */
    var inputs = $$('[data-var-input]');
    var vars = store.get('qtit.vars.v1', {});
    function applyVars() {
      $$('.var').forEach(function (el) {
        var k = el.getAttribute('data-var');
        var v = vars[k];
        if (v) { el.textContent = v; el.removeAttribute('data-empty'); }
        else { el.textContent = el.getAttribute('data-default') || el.textContent; el.setAttribute('data-empty', '1'); }
      });
    }
    inputs.forEach(function (inp) {
      var k = inp.getAttribute('data-var-input');
      if (vars[k]) inp.value = vars[k];
      inp.addEventListener('input', function () {
        vars[k] = inp.value.trim();
        if (!vars[k]) delete vars[k];
        store.set('qtit.vars.v1', vars);
        applyVars();
      });
    });
    applyVars();
    var clear = $('[data-vars-clear]');
    if (clear) clear.addEventListener('click', function () {
      vars = {};
      store.set('qtit.vars.v1', {});
      inputs.forEach(function (i) { i.value = ''; });
      applyVars();
    });

    /* video facades */
    $$('.video').forEach(function (v) {
      var btn = $('.video-btn', v);
      if (!btn) return;
      btn.addEventListener('click', function () {
        var src = v.getAttribute('data-src');
        var height = v.getAttribute('data-height');
        var f = document.createElement('iframe');
        f.src = src;
        f.title = ($('b', v) || {}).textContent || 'Walkthrough';
        f.setAttribute('allowfullscreen', '');
        f.setAttribute('loading', 'lazy');
        f.setAttribute('frameborder', '0');
        if (height) { f.style.height = height + 'px'; f.style.aspectRatio = 'auto'; }
        v.classList.add('is-open');
        v.appendChild(f);
      });
    });

    /* copy buttons */
    $$('pre.code').forEach(function (pre) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'copy-btn';
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.2"/><path d="M15 5.6A2.6 2.6 0 0 0 12.4 3H6.6A2.6 2.6 0 0 0 4 5.6v5.8A2.6 2.6 0 0 0 6.6 14"/></svg><span>Copy</span>';
      b.addEventListener('click', function () {
        var code = pre.querySelector('code');
        var text = code ? code.textContent : pre.textContent;
        var done = function () {
          b.classList.add('is-copied');
          b.querySelector('span').textContent = 'Copied';
          setTimeout(function () { b.classList.remove('is-copied'); b.querySelector('span').textContent = 'Copy'; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { fallback(text, done); });
        } else { fallback(text, done); }
      });
      pre.appendChild(b);
    });
    function fallback(text, done) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(ta);
    }

    /* lightbox */
    var lb = null;
    function closeLb() { if (lb) { lb.remove(); lb = null; document.body.style.overflow = ''; } }
    $$('#prose img.shot').forEach(function (img) {
      img.addEventListener('click', function () {
        if (lb) return;
        lb = document.createElement('div');
        lb.className = 'lightbox';
        lb.innerHTML = '<button class="lb-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
        var big = document.createElement('img');
        big.src = img.currentSrc || img.src;
        big.alt = img.alt || '';
        lb.appendChild(big);
        lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('.lb-close')) closeLb(); });
        document.body.appendChild(lb);
        document.body.style.overflow = 'hidden';
      });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });
  })();

  /* ---------------------------------------------------------------- smooth in-page links (home) */
  if (!IS_LAB) {
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href').slice(1);
        if (!id) return;
        var t = document.getElementById(id);
        if (!t) return;
        e.preventDefault();
        window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' });
        history.replaceState(null, '', '#' + id);
      });
    });
  }
})();
