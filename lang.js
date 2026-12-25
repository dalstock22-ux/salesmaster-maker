// 여러 언어로 보기. 한국어 원문은 그대로 두고, /i18n/언어.json 의 번역으로 화면 글자만 바꾼다. 번역이 없는 문장은 한국어로 남는다.
(function () {
  var L = [['ko', '한국어'], ['en', 'English'], ['zh', '中文'], ['ja', '日本語'], ['vi', 'Tiếng Việt'], ['th', 'ไทย'], ['id', 'Bahasa Indonesia'], ['my', 'မြန်မာ'], ['bn', 'বাংলা'], ['hi', 'हिन्दी'], ['ar', 'العربية'], ['ru', 'Русский'], ['es', 'Español'], ['pt', 'Português'], ['fr', 'Français'], ['de', 'Deutsch'], ['pl', 'Polski'], ['ro', 'Română']];
  var ME = document.currentScript, BASE = ME ? ME.src.replace(/[^\/]*$/, '') : '/', VER = '5';
  var KO = /[가-힣]/, INL = /^(B|EM|BR|SMALL|I|SPAN|STRONG|A|SUP|U|MARK|CODE)$/, SKIP = /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/, AT = ['alt', 'placeholder', 'aria-label', 'title', 'data-tip'];
  var q = new URLSearchParams(location.search).get('lang'), has = function (c) { return L.some(function (x) { return x[0] === c; }); }, lang = 'ko', D = null, keys = null;
  try { if (q && has(q)) localStorage.setItem('amm.lang', q); lang = localStorage.getItem('amm.lang') || 'ko'; } catch (e) { if (q) lang = q; }
  if (q === '_keys') { keys = window.__keys = {}; lang = 'ko'; } if (!has(lang)) lang = 'ko';
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function hash(s) { var a = 0xdeadbeef, b = 0x41c6ce57, i, c; for (i = 0; i < s.length; i++) { c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); }
  var C = {};
  function look(k) {
    if (keys) { if (ME && ME.hasAttribute('data-t')) { var kk = cut(k, []); if (KO.test(kk)) keys[kk] = k; } else keys[k] = hash(k); return null; }
    var m = /^(\d+)월 (\d+)일$/.exec(k); if (m) return new Date(2026, m[1] - 1, +m[2]).toLocaleDateString(lang, { month: 'short', day: 'numeric' });
    if (k in C) return C[k]; return (C[k] = D[hash(k)] || tpl(k) || parts(k));
  }
  // 숫자가 바뀌는 문장: 숫자 자리를 {0},{1}로 비운 틀로 찾고, 숫자는 그 언어 방식으로 다시 넣는다(30만 → 300,000).
  var TK = /<\/?\d+\/?>|\d{4}-\d\d-\d\d|\((?:[일월화수목금토])\)|(?:\d{1,2}월 )(?:\d{1,2}~\d{1,2})일|(\d{1,2})\/(\d{1,2})(?![\d\/])(?:\s?\(([일월화수목금토])\))?|(\d[\d,]*(?:\.\d+)?)\s?~\s?(\d[\d,]*(?:\.\d+)?)만(?!큼)|(\d+)억(?:\s?(\d[\d,]*)만)?|(\d[\d,]*(?:\.\d+)?)(만(?!큼))?/g;
  function num(x, u) { x = x || '0'; if (!u && /^0?\d{4,}$/.test(x) || /^0\d/.test(x)) return x; var v = (+(+x.replace(/,/g, '') * (u || 1)).toFixed(4)).toLocaleString('en-US', { maximumFractionDigits: 4 }), l = lang.slice(0, 2); if (/^(es|vi|id|pt|de|ro)$/.test(l)) v = v.replace(/[.,]/g, function (c) { return c === ',' ? '.' : ','; }); else if (/^(ru|fr|pl)$/.test(l)) v = v.replace(/[.,]/g, function (c) { return c === ',' ? '\u00a0' : ','; }); return v; }
  function wd(w) { return new Date(2026, 1, 1 + '일월화수목금토'.indexOf(w)).toLocaleDateString(lang + '-u-nu-latn', { weekday: 'short' }); }
  function day(m, d, w) { var lc = lang + '-u-nu-latn', t = new Date(2026, m - 1, +d).toLocaleDateString(lc, { month: 'short', day: 'numeric' }); return w ? t + ' (' + wd(w) + ')' : t; }
  function cut(k, v) { return k.replace(TK, function (a, m, d, w, r1, r2, e, em, n, u) { if (a[0] === '<') return a; var put = function (x) { return '{' + (v.push(x) - 1) + '}'; }, z; if (a[0] === '(') return put('(' + wd(a[1]) + ')'); if ((z = /^(\d+)월 (\d+)~(\d+)일$/.exec(a))) return put(day(z[1], z[2]) + ' ~ ' + day(z[1], z[3])); if (m) return +m > 12 || +d > 31 || !+m || !+d ? put(m) + '/' + put(d) : put(day(m, d, w)); if (r1) return put(num(r1, 1e4)) + '~' + put(num(r2, 1e4)); if (e) return put(num(String(+e * 1e4 + +(em || '0').replace(/,/g, '')), 1e4)); if (n) return put(num(n, u ? 1e4 : 0)); return put(a); }); }
  var GR = /에이전트|특약점|대리점|총판|회원|미가입/g, RK = /판매사|팀장|국장|본부장|총장|단장|사장단/g;
  function tpl(k) {
    var v = [], t = cut(k, v), r = v.length && !KO.test(t) ? t : D[hash(t)], g, n;
    if (!r) { // 등급·직급 이름만 다른 문장: 이름 자리를 [G],[R]로 비워 찾는다
      var gs = [null].concat(all(t, GR)), rs = [null].concat(all(t, RK));
      out: for (var a = 0; a < gs.length; a++) for (var b = 0; b < rs.length; b++) {
        var x = gs[a], y = rs[b]; if (!x && !y) continue; var u = t, put = [[x, '[G]'], [y, '[R]']].filter(function (z) { return z[0]; }).sort(function (c, d) { return d[0].index - c[0].index; });
        put.forEach(function (z) { u = u.slice(0, z[0].index) + z[1] + u.slice(z[0].index + z[0][0].length); });
        if (u !== '[G]' && u !== '[R]' && (r = D[hash(u)])) { g = x && D[hash(x[0])] || ''; n = y && D[hash(y[0])] || ''; r = r.split('[G]').join(g).split('[R]').join(n); break out; }
      }
    }
    return r ? r.replace(/\{(\d+)\}/g, function (a, i) { return i in v ? v[i] : a; }) : null;
  }
  function all(t, re) { var o = [], m; re.lastIndex = 0; while ((m = re.exec(t))) o.push(m); return o; }
  // 통째로 없으면 문장·가운뎃점·쌍점·꼬리표에서 끊어 조각마다 찾는다. 한 조각이라도 없으면 한국어로 둔다.
  function parts(k) {
    var cutAt = [0], re = /([.!?”"] )(?=\S)|( · |: |, | \+ | \/ )|( )(?=\(|쇼핑몰에서 보기|[①②])|(\) (?=\d)|\d개(?=\())|(<\/?\d+\/?>)/g, m, e = {};
    while ((m = re.exec(k))) { var a = m[2] || m[3] || m[5] ? m.index : m.index + m[0].length - 1, b = m.index + m[0].length; e[a] = e[b] = 1; if (m[4]) { delete e[a]; e[b] = 1; } }
    Object.keys(e).map(Number).sort(function (a, b) { return a - b; }).forEach(function (x) { if (x > 0 && x < k.length) cutAt.push(x); }); cutAt.push(k.length); if (cutAt.length < 3 || cutAt.length > 90) return null;
    var out = '', i = 0;
    while (i < cutAt.length - 1) {
      for (var j = cutAt.length - 1, hit = null; j > i; j--) { var raw = k.slice(cutAt[i], cutAt[j]), z = raw.trim(); if (!KO.test(raw)) { hit = raw; break; } if (i === 0 && j === cutAt.length - 1 || !z) continue; var rr = seg(z); if (rr) { hit = raw.replace(z, function () { return rr; }); break; } }
      if (hit === null) return null; out += hit; i = j;
    }
    return out;
  }
  function seg(z) {
    var id = [], bal = 0, y = z.replace(/<(\/?)(\d+)(\/?)>/g, function (a, c, n, s) { if (c) bal--; else { if (!s) bal++; id.push(n); } var q = id.indexOf(n); if (bal < 0 || q < 0) bal = -99; return '<' + c + q + s + '>'; }); if (bal) return null;
    var r = D[hash(y)] || tpl(y); return r ? r.replace(/<(\/?)(\d+)(\/?)>/g, function (a, c, n, s) { return '<' + c + id[n] + s + '>'; }) : null;
  }
  function ser(el, list) { var s = ''; el.childNodes.forEach(function (n) { if (n.nodeType === 3) s += n.data; else if (n.nodeType === 1) { var i = list.push(n) - 1; s += n.childNodes.length ? '<' + i + '>' + ser(n, list) + '</' + i + '>' : '<' + i + '/>'; } }); return s; }
  function build(el, t, list) {
    while (el.firstChild) el.removeChild(el.firstChild);
    list.forEach(function (n) { if (KO.test(n.textContent) || n.childElementCount || n.textContent) n.textContent = ''; });
    var st = [el], re = /<(\/?)(\d+)(\/?)>/g, p = 0, m, put = function (s) { if (s) st[st.length - 1].appendChild(document.createTextNode(s)); };
    while ((m = re.exec(t))) { put(t.slice(p, m.index)); p = re.lastIndex; var n = list[+m[2]]; if (m[1]) { if (st.length > 1) st.pop(); } else if (n) { st[st.length - 1].appendChild(n); if (!m[3]) st.push(n); } }
    put(t.slice(p));
  }
  function unit(el) { var ok = false; for (var c = el.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && c.data.trim()) ok = true; if (!ok) return false; return [].every.call(el.querySelectorAll('*'), function (n) { return INL.test(n.tagName) && !n.id; }); }
  function fit(el, w) { try { var g = el.closest('text'), n = g.getComputedTextLength(); if (w && n > w * 1.15) g.style.fontSize = Math.max(8, parseFloat(getComputedStyle(g).fontSize) * Math.max(.62, w * 1.15 / n)) + 'px'; } catch (e) {} }
  function attrs(el) { AT.forEach(function (a) { var v = el.getAttribute(a); if (v && KO.test(v)) { var r = look(norm(v)); if (r) el.setAttribute(a, r); } }); }
  function walk(el) {
    if (el.nodeType !== 1) return; attrs(el);
    if (SKIP.test(el.tagName) || el.closest('.lg')) return;
    if (!KO.test(el.textContent)) { if (el.childElementCount) [].forEach.call(el.children, walk); return; }
    if (unit(el)) { [].forEach.call(el.querySelectorAll('*'), attrs); var list = [], r = look(norm(ser(el, list))); if (r) build(el, r, list); return; }
    [].slice.call(el.childNodes).forEach(function (c) {
      if (c.nodeType === 1) walk(c);
      else if (c.nodeType === 3 && KO.test(c.data)) { var g = el.closest('text'), w = g && !keys && g.getComputedTextLength(), r = look(norm(c.data)); if (r) { c.data = c.data.replace(/\S[\s\S]*\S|\S/, function () { return r; }); if (g) fit(el, w); } }
    });
  }
  window.ammT = function (s) { return D && KO.test(s) && look(norm(s)) || s; };
  // 교육 사이트와 계산기를 오갈 때 고른 언어를 이어 준다
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a && a.host !== location.host && /atomy-master-maker\.pages|salesmaster-maker/.test(a.href)) { var u = new URL(a.href); u.searchParams.set('lang', lang); a.href = u.href; } }, true);
  function title() { if (KO.test(document.title)) { var r = look(norm(document.title)); if (r) document.title = r; } }
  function run() { title(); walk(document.body); }
  function mount() {
    var host = document.querySelector('header.top, .bar'); if (!host || document.querySelector('.lg')) return;
    var w = document.createElement('label'); w.className = 'lg'; w.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3.5 6 3.5 9s-.5 6-3.5 9c-3-3-3.5-6-3.5-9s.5-6 3.5-9z"/></svg><b></b><select aria-label="Language"></select>';
    var s = w.querySelector('select'); L.forEach(function (x) { var o = new Option(x[1], x[0]); o.lang = x[0]; s.add(o); }); s.value = lang; w.querySelector('b').textContent = lang === 'ko' ? 'Language' : L.filter(function (x) { return x[0] === lang; })[0][1];
    s.addEventListener('change', function () { try { localStorage.setItem('amm.lang', s.value); } catch (e) {} var u = new URL(location.href); u.searchParams.delete('lang'); if (u.href === location.href) location.reload(); else location.replace(u.href); });
    host.appendChild(w);
  }
  var root = document.documentElement, ready = function (f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); };
  if (lang !== 'ko') {
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr'; root.classList.add('tr', 'tr-wait');
    var show = function () { root.classList.remove('tr-wait'); }; setTimeout(show, 2500);
    var got = fetch(BASE + 'i18n/' + lang + '.json?v=' + VER).then(function (r) { return r.json(); });
    ready(function () { mount(); got.then(function (d) { D = d; run(); show(); try { var cb = navigator.clipboard, cw = cb.writeText.bind(cb); cb.writeText = function (t) { return cw(t.split('\n').map(window.ammT).join('\n')); }; } catch (e) {} new MutationObserver(function (ms, ob) { ms.forEach(function (m) { if (m.type === 'characterData') { var p = m.target.parentElement; if (p && KO.test(m.target.data)) walk(p); } else m.addedNodes.forEach(function (n) { if (!n.isConnected) return; if (n.nodeType === 1) walk(n); else if (n.nodeType === 3 && KO.test(n.data) && n.parentElement) walk(n.parentElement); }); }); ob.takeRecords(); /* 내가 바꾼 글은 다시 보지 않는다: 번역문에 한글이 남으면 끝없이 돌던 문제 */ }).observe(document.body, { childList: true, subtree: true, characterData: true }); }).catch(show); });
  } else ready(function () { mount(); if (keys) { window.__run = run; setTimeout(run, 1200); } });
})();
