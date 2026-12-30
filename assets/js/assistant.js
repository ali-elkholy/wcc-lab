(function () {
  'use strict';
  var me = document.currentScript.src, ROOT = me.replace(/assets\/js\/assistant\.js.*$/, '');
  var DOCS = window.QTIT_INDEX || [], CFG = window.QTIT_AI || {};
  var KEY = 'qtit.assistant';

  var link = document.createElement('link');
  link.rel = 'stylesheet'; link.href = ROOT + 'assets/css/assistant.css';
  document.head.appendChild(link);

  /* ---- search ---- */
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[إأآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  var STOP = ' the a an and or to of in on for with how do can my is where what want need lab integration integrate setup configure create عايز عاوز اعمل ازاي فين ';
  var DICT = [['فيس', 'facebook messenger'], ['ماسنجر', 'messenger'], ['واتس', 'whatsapp'], ['ايميل', 'email'], ['بريد', 'email'], ['رسايل', 'sms'],
    ['شات', 'chat'], ['طابور', 'queue'], ['كيو', 'queue'], ['فلو', 'flow'], ['ايجنت', 'agent'], ['موظف', 'agent'], ['مشرف', 'supervisor'],
    ['سوبرفايزر', 'supervisor'], ['تقرير', 'report analyzer'], ['تقارير', 'report analyzer'], ['سيلز', 'salesforce'], ['حمله', 'campaign outbound'],
    ['صادر', 'outbound'], ['استبيان', 'survey feedback'], ['تقييم', 'survey feedback'], ['ترخيص', 'license'], ['تراخيص', 'license'],
    ['يوزر', 'user'], ['مستخدم', 'user'], ['ديالوج', 'dialogflow'], ['تسجيل', 'recording'], ['ترايل', 'trial']];
  var INDEX = DOCS.map(function (d) { return { d: d, h: norm(d.h + ' ' + d.p), l: norm(d.l), t: norm(d.t) }; });

  function search(q, limit) {
    var n = norm(q), terms = n.split(' ').filter(function (w) { return w.length > 1 && STOP.indexOf(' ' + w + ' ') < 0; });
    DICT.forEach(function (p) { if (n.indexOf(p[0]) > -1) terms = terms.concat(p[1].split(' ')); });
    terms = terms.filter(function (w, i) { return /^[a-z0-9]+$/.test(w) && terms.indexOf(w) === i; });
    var weight = terms.map(function (w) {   // rare words count more
      var df = INDEX.filter(function (x) { return (x.h + ' ' + x.t).indexOf(w) > -1; }).length;
      return Math.log(1 + INDEX.length / (1 + df));
    });
    return INDEX.map(function (x) {
      var sc = 0;
      terms.forEach(function (w, i) {
        sc += weight[i] * ((x.h.indexOf(w) > -1 ? 6 : 0) + (x.l.indexOf(w) > -1 ? 2 : 0) + Math.min(x.t.split(w).length - 1, 3));
      });
      var title = norm(x.d.h);
      if (/^lab \d/.test(title) && terms.some(function (w) { return title.indexOf(w) > -1; })) sc *= 1.8;   // chapter start
      return { d: x.d, sc: sc };
    }).filter(function (x) { return x.sc > 0; }).sort(function (a, b) { return b.sc - a.sc; })
      .slice(0, limit).map(function (x) { return x.d; });
  }

  /* ---- Groq ---- */
  function groq(system, user) {
    var headers = { 'Content-Type': 'application/json' };
    if (CFG.apiKey) headers.Authorization = 'Bearer ' + CFG.apiKey.trim();
    return fetch(CFG.endpoint, { method: 'POST', headers: headers, body: JSON.stringify({
      model: CFG.model, temperature: 0.2, max_completion_tokens: 1200, reasoning_effort: 'low',
      response_format: { type: 'json_object' },
      messages: [{ role: 'system', content: system }, { role: 'user', content: user }]
    }) }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (j) { return JSON.parse(j.choices[0].message.content); });
  }
  var online = function () { return !!CFG.apiKey || CFG.endpoint.indexOf('api.groq.com') < 0; };

  function answer(q) {
    var local = search(q, 8);
    if (!online()) return Promise.resolve(fallback(local, 'Basic search mode (no API key).'));
    var keywords = /[\u0600-\u06FF]/.test(q)
      ? groq('Turn the question into English search keywords for Webex Contact Center lab docs. Reply as JSON {"keywords":"..."}', q)
        .then(function (r) { return r.keywords || ''; })
      : Promise.resolve('');
    return keywords.then(function (k) {
      var found = search(q + ' ' + k, 8);
      var context = found.map(function (d, i) {
        return '[' + i + '] Lab ' + d.n + ' ' + d.l + ' > ' + (d.p ? d.p + ' > ' : '') + d.h + '\n' + d.t.slice(0, 450);
      }).join('\n\n');
      return groq('You guide users of the QTIT Webex Contact Center labs. Use ONLY the sections given. Always reply in English, ' +
        'in 2-4 short sentences, saying where to start. No URLs. If nothing matches, say so. ' +
        'Reply as JSON {"answer":"...","ids":[up to 3 section numbers, best first, where to START the task]}',
        'Question: ' + q + '\n\nSections:\n' + (context || 'none'))
        .then(function (r) {
          var hits = (r.ids || []).map(function (i) { return found[i]; }).filter(Boolean);
          return { text: String(r.answer || ''), hits: hits.map(slim) };
        });
    }).catch(function (e) {
      var why = e.message === '401' ? 'The API key is not valid.' : e.message === '429' ? 'Groq usage limit reached, try again shortly.' : 'Groq is unreachable right now.';
      return fallback(local, why);
    });
  }
  function slim(d) { return { s: d.s, id: d.id, n: d.n, h: d.h, l: d.l }; }
  function fallback(found, why) {
    return { text: why + (found.length ? ' Closest matches:' : ' No match found. Try a feature name such as Facebook.'), hits: found.slice(0, 3).map(slim) };
  }

  /* ---- jump to a section ---- */
  var release = function () {};
  function jump() {
    var t = location.hash && document.getElementById(location.hash.slice(1));
    if (!t) return;
    release();
    // screenshots above the target must load now, otherwise they push it away later
    var imgs = [].filter.call(document.images, function (i) { return i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING; });
    var go = function () {
      var top = t.getBoundingClientRect().top + window.pageYOffset - 96;
      var root = document.documentElement, old = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto'; window.scrollTo(0, top); root.style.scrollBehavior = old;
    };
    imgs.forEach(function (i) { i.loading = 'eager'; if (!i.complete) i.addEventListener('load', go); });
    var ro = window.ResizeObserver && new ResizeObserver(go);
    if (ro) ro.observe(document.body);
    var names = ['wheel', 'touchstart', 'mousedown', 'keydown'];
    release = function () { if (ro) ro.disconnect(); imgs.forEach(function (i) { i.removeEventListener('load', go); }); names.forEach(function (n) { window.removeEventListener(n, release); }); };
    setTimeout(function () { names.forEach(function (n) { window.addEventListener(n, release, { passive: true }); }); }, 0);
    go(); setTimeout(go, 300); setTimeout(go, 1200);
  }

  /* ---- UI ---- */
  function svg(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  var I = {
    bot: 'M12 4v3M6 7h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM9 12v1M15 12v1M9.5 16h5M2 12v3M22 12v3',
    close: 'M6 6l12 12M18 6 6 18', send: 'M4 12l16-8-6 16-3-6.500z', arrow: 'M5 12h14M13 6l6 6-6 6',
    trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
    doc: 'M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM14 3v5h5M9 13h6M9 17h6',
    chat: 'M21 12a8 8 0 0 1-11.600 7.100L4 20l1-4.500A8 8 0 1 1 21 12z', phone: 'M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z',
    chart: 'M4 20V4M4 20h16M9 16v-5M13 16V8M17 16v-3', link: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1'
  };
  var TOPICS = [['chat', 'Facebook', 'Connect Facebook Messenger'], ['phone', 'IVR flow', 'Build an IVR flow'], ['link', 'Salesforce', 'Integrate Salesforce CRM'], ['chart', 'Reports', 'Analyzer reports']];
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function icon(tag, cls, name) { var e = el(tag, cls); e.innerHTML = svg(I[name]); return e; }
  var state = { open: false, log: [] };
  try { state = JSON.parse(sessionStorage.getItem(KEY + '.en')) || state; } catch (e) {}
  function save() { try { sessionStorage.setItem(KEY + '.en', JSON.stringify(state)); } catch (e) {} }

  var fab = icon('button', 'qa-fab', 'bot'); fab.type = 'button'; fab.appendChild(el('span', '', 'Ask assistant'));
  var box = el('section', 'qa-box'); box.setAttribute('aria-label', 'QTIT Lab Assistant');
  box.innerHTML = '<header><i class="qa-avatar">' + svg(I.bot) + '</i><div><b>Lab Assistant</b><small>Finds the right step in the labs</small></div>' +
    '<button type="button" class="qa-clear" aria-label="Clear chat" title="Clear chat">' + svg(I.trash) + '</button>' +
    '<button type="button" class="qa-close" aria-label="Close" title="Close">' + svg(I.close) + '</button></header>' +
    '<div class="qa-log" aria-live="polite"></div>' +
    '<form><input dir="auto" maxlength="300" placeholder="What do you want to do?" aria-label="Question"><button type="submit" aria-label="Send">' + svg(I.send) + '</button></form>';
  document.body.append(box, fab);
  var log = box.querySelector('.qa-log'), input = box.querySelector('input'), send = box.querySelector('form button');

  function show(m) {
    var div = el('div', 'qa-msg ' + (m.me ? 'me' : 'bot'));
    var p = el('p', '', m.text); p.dir = 'auto'; div.appendChild(p);
    (m.hits || []).forEach(function (h) {
      var a = el('a', 'qa-hit'); a.href = ROOT + 'labs/' + h.s + '.html#' + h.id;
      var body = el('span'); body.append(el('small', '', 'Lab ' + h.n + ', ' + h.l), el('b', '', h.h));
      a.append(icon('i', '', 'doc'), body, icon('i', 'qa-go', 'arrow'));
      a.addEventListener('click', function (e) {
        if (window.innerWidth < 640) toggle(false);
        if (a.href.split('#')[0] === location.href.split('#')[0]) {   // already on this lab
          e.preventDefault(); history.pushState(null, '', a.hash); jump();
        }
      });
      div.appendChild(a);
    });
    log.appendChild(div); log.scrollTop = log.scrollHeight;
    return div;
  }
  function welcome() {
    var d = show({ text: 'Hi! Tell me what you want to do and I will take you to the exact section.' });
    var chips = el('div', 'qa-chips');
    TOPICS.forEach(function (t) {
      var b = icon('button', '', t[0]); b.type = 'button'; b.appendChild(el('span', '', t[1]));
      b.onclick = function () { ask(t[2]); };
      chips.appendChild(b);
    });
    d.appendChild(chips);
  }
  function toggle(on) {
    state.open = on; save(); box.hidden = !on; fab.hidden = on;
    if (on) log.scrollTop = log.scrollHeight;
  }
  function ask(q) {
    q = q.trim(); if (!q || send.disabled) return;
    input.value = ''; send.disabled = true;
    var mine = { me: true, text: q }; state.log.push(mine); show(mine); save();
    var wait = show({ text: '' }); wait.classList.add('qa-wait'); wait.firstChild.innerHTML = '<s></s><s></s><s></s>';
    answer(q).then(function (m) { wait.remove(); state.log.push(m); state.log = state.log.slice(-12); show(m); save(); send.disabled = false; });
  }
  welcome();
  state.log.forEach(show);
  toggle(state.open);
  fab.onclick = function () { toggle(true); input.focus(); };
  box.querySelector('.qa-close').onclick = function () { toggle(false); fab.focus(); };
  box.querySelector('.qa-clear').onclick = function () { if (send.disabled) return; state.log = []; save(); log.textContent = ''; welcome(); };
  box.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); e.stopPropagation(); }); // keeps "/" from opening site search
  box.querySelector('form').onsubmit = function (e) { e.preventDefault(); ask(input.value); };

  window.addEventListener('load', jump);
  window.addEventListener('hashchange', jump);
})();
