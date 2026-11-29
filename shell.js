/* Shared shell: header, sidebar, "on this page", footer, search, theme.
   Page content lives in each HTML file; edit a gem's docs only in its own file. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var PAGES = [
    { key: "home", href: "./", title: "Overview" },
    { key: "compare", href: "compare", title: "Which gem do I need?" },
    { key: "respondo", href: "respondo", title: "respondo", color: "var(--json)" },
    { key: "graphql", href: "respondo-graphql", title: "respondo-graphql", color: "var(--gql)" },
    { key: "grpc", href: "respondo-grpc", title: "respondo-grpc", color: "var(--grpc)" }
  ];
  var current = document.body.dataset.page, repo = document.body.dataset.repo;
  /* each gem page takes its own accent colour (see "per-gem accent" in styles.css) */
  var GEM = { respondo: "json", graphql: "gql", grpc: "grpc" }[current];
  if (GEM) document.documentElement.dataset.gem = GEM;

  var GH = '<svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';

  /* ---------- build the shell around the page's <article> ---------- */
  var article = $("article.page");
  var nav = function (k) { return PAGES.filter(function (p) { return p.key === k; })[0]; };
  function link(p, extra) {
    return '<a href="' + p.href + '" data-k="' + p.key + '"' + (p.key === current ? ' class="active" aria-current="page"' : "") + ">" + (extra || "") + p.title + "</a>";
  }
  function dot(p) { return '<span class="dot" style="background:' + p.color + '"></span>'; }

  var SEARCH = '<svg class="ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>', MENU = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="l1" d="M4 6h16"/><path class="l2" d="M4 12h16"/><path class="l3" d="M4 18h16"/></svg>', STAR = '<svg class="ico star" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>';
  var GHU = "https://github.com/spatelpatidar/", T = ' target="_blank" rel="noopener"';
  var footer = repo
    ? 'Respondo is open source. <a href="' + GHU + repo + '"' + T + '>GitHub</a> · <a href="https://rubygems.org/gems/' + repo + '"' + T + '>RubyGems</a> · Found a gap? Open an issue: <a href="' + GHU + repo + '/issues"' + T + '>' + repo + '</a>' +
      '<br>If <strong>' + repo + '</strong> is useful, give it a star ' + STAR + ' on <a href="' + GHU + repo + '"' + T + '>GitHub</a>.'
    : 'Respondo is open source. <a href="' + GHU.slice(0, -1) + '"' + T + '>GitHub</a> · <a href="https://rubygems.org/profiles/spatelpatidar"' + T + '>RubyGems</a>' +
      '<br>If Respondo is useful, give it a star ' + STAR + ' on <a href="' + GHU.slice(0, -1) + '"' + T + '>GitHub</a>.';

  var shell = document.createElement("div");
  shell.innerHTML =
    '<a class="skip" href="#main">Skip to content</a>' +
    '<header class="header"><div class="hdr-left">' +
      '<button class="icon-btn menu-btn" id="menuBtn" aria-label="Open navigation">' + MENU + '</button>' +
      '<a class="brand" href="./"><svg class="logo" viewBox="0 0 400 400" width="30" height="30" aria-hidden="true"><rect width="400" height="400" rx="80" fill="var(--surface-2)" stroke="var(--border)" stroke-width="4"/><g transform="translate(0 30)" fill="none" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M 128 280 L 128 80" stroke="var(--json)"/><path pathLength="1" d="M 128 80 H 215 C 265 80, 265 175, 215 175 H 146" stroke="var(--gql)"/><path pathLength="1" d="M 146 175 L 240 280" stroke="var(--grpc)"/></g></svg>Respondo</a>' +
      '</div><nav class="topnav" aria-label="Gems">' +
        ["respondo", "graphql", "grpc", "compare"].map(function (k) {
          var p = nav(k), label = { respondo: "respondo", graphql: "respondo-graphql", grpc: "respondo-grpc", compare: "Compare" }[k];
          return '<a href="' + p.href + '" data-k="' + k + '"' + (k === current ? ' class="active"' : "") + ">" + label + "</a>";
        }).join("") +
      "</nav>" +
      '<div class="hdr-right"><button class="search-btn" id="searchBtn" aria-label="Search docs">' + SEARCH + ' <span>Search docs</span><kbd>/</kbd></button>' +
      '<a class="icon-btn" href="https://github.com/spatelpatidar" aria-label="GitHub" title="GitHub" target="_blank" rel="noopener">' + GH + "</a>" +
      '<button class="icon-btn" id="themeBtn" aria-label="Toggle theme"><svg class="theme-ico" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18z" fill="var(--ic-cur)"/><path d="M12 3a9 9 0 0 1 0 18z" fill="var(--ic-oth)"/><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button></div>' +
    "</header>" +
    '<div class="scrim" id="scrim"></div>' +
    '<div class="layout">' +
      '<aside class="sidebar" id="sidebar" aria-label="Documentation">' +
        "<h4>Start</h4>" + link(nav("home")) + link(nav("compare")) +
        "<h4>Gems</h4>" +
        link(nav("respondo"), dot(nav("respondo"))).replace("</a>", ' <small style="color:var(--muted)">JSON</small></a>') +
        link(nav("graphql"), dot(nav("graphql"))) + link(nav("grpc"), dot(nav("grpc"))) +
        "<h4>Links</h4>" +
        '<a href="https://rubygems.org/profiles/spatelpatidar" target="_blank" rel="noopener">RubyGems ↗</a>' +
        '<a href="https://github.com/spatelpatidar" target="_blank" rel="noopener">GitHub ↗</a>' +
      "</aside>" +
      '<main id="main"></main>' +
      '<aside class="toc" id="toc" aria-label="On this page"></aside>' +
    "</div>" +
    '<div class="modal" id="modal" role="dialog" aria-modal="true" aria-label="Search"><div class="modal-box"><input id="q" type="search" placeholder="Search docs…" autocomplete="off"><div class="results" id="results"></div></div></div>';

  var main = $("#main", shell);
  main.appendChild(article);
  var foot = document.createElement("footer"); foot.innerHTML = footer; main.appendChild(foot);
  while (shell.firstChild) document.body.insertBefore(shell.firstChild, $("script[src='shell.js']"));

  document.documentElement.classList.remove("shell-pending"); // header, sidebar and content now appear together
  var toc = $("#toc"), modal = $("#modal");
  (function () {
    var h = $(".header"), seen = false;
    try { seen = sessionStorage.getItem("respondo-hdr") === "1"; sessionStorage.setItem("respondo-hdr", "1"); } catch (e) {}
    if (seen) { h.classList.add("no-anim"); document.documentElement.classList.add("shell-seen"); }
    // turn the glass effect on only after the first frames have been painted
    var on = function () { requestAnimationFrame(function () { requestAnimationFrame(function () { h.classList.add("glass"); }); }); };
    if (document.readyState === "complete") on(); else window.addEventListener("load", on);
  })();


  /* ---------- ambient glows, scroll progress bar, header elevation ---------- */
  (function () {
    var orbs = document.createElement("div"); orbs.className = "orbs"; orbs.setAttribute("aria-hidden", "true"); orbs.innerHTML = "<i></i><i></i><i></i>";
    var bar = document.createElement("div"); bar.id = "progress"; bar.setAttribute("aria-hidden", "true");
    document.body.insertBefore(orbs, document.body.firstChild);
    document.body.insertBefore(bar, document.body.firstChild);
    var hdr = $(".header"), ticking = false;
    function upd() {
      var max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
      orbs.style.setProperty("--sy", (300 * Math.sin(window.scrollY / 900)).toFixed(1) + "px");   // glows sway with the scroll
      hdr.classList.toggle("scrolled", window.scrollY > 8);
      ticking = false;
    }
    addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener("resize", upd); addEventListener("load", upd);
    upd();
  })();

  /* ---------- toast + clipboard ---------- */
  var TOAST_ICONS = {
    success: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    info: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    error: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>'
  };
  function toast(message, type, ms) {
    type = TOAST_ICONS[type] ? type : "success";
    var box = $("#toasts");
    if (!box) {
      box = document.createElement("div"); box.id = "toasts";
      box.setAttribute("role", "status"); box.setAttribute("aria-live", "polite");
      document.body.appendChild(box);
    }
    while (box.children.length >= 3) box.removeChild(box.firstChild);       // keep the stack short
    var t = document.createElement("div"); t.className = "toast toast-" + type; t.style.setProperty("--d", (ms || 2200) + "ms");
    t.innerHTML = TOAST_ICONS[type] + "<span></span>"; t.lastChild.textContent = message;
    box.appendChild(t);
    var timer = setTimeout(close, ms || 2200);
    function close() { clearTimeout(timer); t.classList.add("out"); setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 260); }
    t.addEventListener("click", close);
  }
  function legacyCopy(text) {
    var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:-1000px;opacity:0"; document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta); return ok;
  }
  function copyText(text) {      // resolves true / false; also works on http and file://
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  window.respondoToast = toast;

  /* ---------- syntax highlighter ---------- */
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  var RULES = {
    ruby: [["com", /#.*/], ["str", /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/], ["sym", /:[a-zA-Z_]\w*[?!]?|%i\[[^\]]*\]/],
           ["kw", /\b(?:class|def|end|if|else|unless|return|do|rescue|module|include|require|begin|nil|true|false|self)\b/], ["num", /\b\d[\d_]*\b/]],
    json: [["key", /"(?:[^"\\]|\\.)*"(?=\s*:)/], ["str", /"(?:[^"\\]|\\.)*"/], ["kw", /\b(?:true|false|null)\b/], ["num", /-?\b\d+(?:\.\d+)?\b/]],
    bash: [["com", /#.*/], ["str", /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/], ["kw", /\b(?:bundle|rails|gem|install|generate|git|cd|config|set)\b/]],
    proto: [["com", /\/\/.*/], ["str", /"(?:[^"\\]|\\.)*"/], ["kw", /\b(?:syntax|package|import|service|rpc|returns|message|optional|repeated|bool|string|int32)\b/], ["num", /\b\d+\b/]]
  };
  function highlight(code, lang) {
    var rules = RULES[lang]; if (!rules) return esc(code);
    var out = "", i = 0;
    while (i < code.length) {
      var best = null;
      for (var r = 0; r < rules.length; r++) {
        var re = new RegExp(rules[r][1].source, "g"); re.lastIndex = i;
        var m = re.exec(code);
        if (m && (!best || m.index < best.index)) best = { index: m.index, text: m[0], cls: rules[r][0] };
      }
      if (!best || !best.text) { out += esc(code.slice(i)); break; }
      out += esc(code.slice(i, best.index)) + '<span class="tk-' + best.cls + '">' + esc(best.text) + "</span>";
      i = best.index + best.text.length;
    }
    return out;
  }
  /* wrap every line in a span so the code can reveal line by line (open token spans are closed and reopened across lines; text is unchanged) */
  function wrapLines(html) {
    var open = "";
    return html.split("\n").map(function (line, i) {
      var s = open + line, re = /<span class="[^"]*">|<\/span>/g, m, o = open;
      while ((m = re.exec(line))) o = m[0] === "</span>" ? "" : m[0];
      open = o; if (o) s += "</span>";
      return '<span class="ln" style="--l:' + Math.min(i, 24) + '">' + s + "</span>";
    }).join("\n");
  }
  $$("pre[data-lang]").forEach(function (pre) {
    var lang = pre.dataset.lang, raw = pre.textContent, box = pre.parentNode;
    var bar = document.createElement("div"); bar.className = "bar"; bar.innerHTML = "<span>" + lang + "</span>";
    var btn = document.createElement("button"); btn.type = "button"; btn.textContent = "Copy";
    btn.addEventListener("click", function () {
      copyText(raw).then(function (ok) {
        if (ok) {
          btn.textContent = "Copied"; btn.classList.add("copied");
          setTimeout(function () { btn.textContent = "Copy"; btn.classList.remove("copied"); }, 1400);
          box.classList.remove("flash"); void box.offsetWidth; box.classList.add("flash");
          setTimeout(function () { box.classList.remove("flash"); }, 800);
          toast("Code copied to clipboard");
        } else toast("Couldn't copy. Select the code and press Ctrl+C", "error", 3200);
      });
    });
    bar.appendChild(btn); box.insertBefore(bar, pre);
    pre.innerHTML = REDUCE ? highlight(raw, lang) : wrapLines(highlight(raw, lang)); pre.setAttribute("tabindex", "0");
  });

  /* ---------- tabs ---------- */
  var tabPlacers = [];
  $$("[data-tabs]").forEach(function (t) {
    var btns = $$(".tab-list button", t), panels = $$(".tab-panel", t);
    var list = $(".tab-list", t), ind = document.createElement("span");
    ind.className = "tab-ind"; ind.setAttribute("aria-hidden", "true"); list.appendChild(ind); list.classList.add("has-ind");
    function place() {      // slide the underline under the selected tab
      var b = btns.filter(function (x) { return x.getAttribute("aria-selected") === "true"; })[0];
      if (!b || !b.offsetWidth) return;
      ind.style.width = b.offsetWidth + "px"; ind.style.transform = "translateX(" + b.offsetLeft + "px)";
    }
    tabPlacers.push(place);
    var curTab = 0;
    btns.forEach(function (b, i) {
      b.setAttribute("aria-selected", i === 0);
      b.addEventListener("click", function () {
        if (!REDUCE && i !== curTab) { panels[i].classList.add("dx"); panels[i].style.setProperty("--dx", (i > curTab ? 16 : -16) + "px"); }   // slide in from the side we moved toward
        curTab = i;
        btns.forEach(function (x, j) { x.setAttribute("aria-selected", j === i); panels[j].hidden = j !== i; });
        place();
      });
    });
    place();
    requestAnimationFrame(function () { requestAnimationFrame(function () { ind.classList.add("ready"); }); });
  });
  function placeTabs() { tabPlacers.forEach(function (p) { p(); }); }
  addEventListener("resize", placeTabs); addEventListener("load", placeTabs);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeTabs);
  $$("details").forEach(function (d) { d.addEventListener("toggle", placeTabs); });

  /* ---------- heading ids + "on this page" ---------- */
  var hs = article.classList.contains("nf") ? [] : $$("h2,h3", article);   // the 404 page has no sections
  hs.forEach(function (h) { if (!h.id) h.id = h.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); });
  toc.innerHTML = "<h4>On this page</h4>";
  hs.forEach(function (h) {
    var a = document.createElement("a"); a.textContent = h.textContent; a.href = "#" + h.id;
    if (h.tagName === "H3") a.className = "sub"; toc.appendChild(a);
  });
  if (!hs.length) toc.style.display = "none";
  /* one accent bar slides to whichever section is current */
  var tocInd = document.createElement("span"); tocInd.className = "toc-ind"; tocInd.setAttribute("aria-hidden", "true");
  if (hs.length) toc.appendChild(tocInd);
  function placeToc() {
    var a = $("a.active", toc);
    if (!a || !a.offsetHeight) { tocInd.style.opacity = "0"; return; }
    tocInd.style.left = a.offsetLeft + "px"; tocInd.style.height = a.offsetHeight + "px";
    tocInd.style.translate = "0 " + a.offsetTop + "px"; tocInd.style.opacity = "1";
    if (!tocInd.classList.contains("ready")) requestAnimationFrame(function () { requestAnimationFrame(function () { tocInd.classList.add("ready"); }); });
  }
  addEventListener("resize", placeToc); addEventListener("load", placeToc);
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { $$("a", toc).forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); }); placeToc(); }
      });
    }, { rootMargin: "-70px 0px -70% 0px" });
    hs.forEach(function (h) { io.observe(h); });
  }
  if (location.hash && document.getElementById(location.hash.slice(1))) document.getElementById(location.hash.slice(1)).scrollIntoView({ behavior: "instant" });   // instant on load; in-page clicks scroll smoothly


  /* ---------- scroll reveal ---------- */
  (function () {
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("js");
    var sel = ".lede,.badges,h2,h3,.code,.tbl,.cards .card,.callout,details,.tabs,.pager,.chips,article>p,article>ul";
    /* page title: split into words that rise in one by one (text is unchanged; the version pill is kept whole) */
    var h1 = $("h1", article);
    if (h1) {
      var wn = 0;
      $$("h1", article).slice(0, 1).forEach(function (h) {
        Array.prototype.slice.call(h.childNodes).forEach(function (n) {
          if (n.nodeType !== 3) return;
          var frag = document.createDocumentFragment();
          n.nodeValue.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var w = document.createElement("span"), s = document.createElement("span");
            w.className = "w"; s.textContent = part; s.style.setProperty("--w", wn++); w.appendChild(s); frag.appendChild(w);
          });
          h.replaceChild(frag, n);
        });
        h.style.setProperty("--wn", wn); h.classList.add("split");
      });
    }
    $$("article>ul", article).forEach(function (ul) { $$(":scope>li", ul).forEach(function (li, i) { li.style.setProperty("--i", Math.min(i, 8)); }); });
    $$(".tbl", article).forEach(function (t) { $$("tr", t).forEach(function (tr, i) { tr.style.setProperty("--r", Math.min(i, 10)); }); });
    $$(".chips", article).forEach(function (c) { $$("code", c).forEach(function (el, i) { el.style.setProperty("--i", Math.min(i, 14)); }); });
    var els = $$(sel, article).filter(function (el) {
      var inTabs = el.closest(".tabs") && !el.classList.contains("tabs");
      var inDetails = el.closest("details") && el.tagName !== "DETAILS";
      var inCard = el.closest(".card") && !el.classList.contains("card");
      return !inTabs && !inDetails && !inCard;
    });
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, d = parseFloat(el.style.transitionDelay) || 0;
        el.classList.add("in"); io2.unobserve(el);
        // once revealed, drop .reveal so normal hover transforms (cards, code, pager) work again
        setTimeout(function () { el.classList.remove("reveal"); el.style.transitionDelay = ""; }, 800 + d);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    els.push(foot);      // the footer settles in too
    els.forEach(function (el) {
      el.classList.add("reveal");
      if (el.matches(".cards .card")) el.style.transitionDelay = ($$(".card", el.parentNode).indexOf(el) * 90) + "ms";
      else if (el.matches(".lede")) el.style.transitionDelay = "260ms";     // after the title words
      else if (el.matches(".badges")) el.style.transitionDelay = "320ms";
      io2.observe(el);
    });
  })();


  /* ---------- copy-link buttons on headings ---------- */
  hs.forEach(function (h) {
    var b = document.createElement("button"); b.type = "button"; b.className = "anchor";
    b.setAttribute("aria-label", "Copy link to “" + h.textContent.trim() + "”");
    b.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7"/></svg>';
    b.addEventListener("click", function () {
      var url = location.href.split("#")[0] + "#" + h.id;
      try { history.replaceState(null, "", "#" + h.id); } catch (e) {}
      b.classList.remove("done"); void b.offsetWidth; b.classList.add("done");
      setTimeout(function () { b.classList.remove("done"); }, 1200);
      copyText(url).then(function (ok) { ok ? toast("Link to this section copied") : toast("Couldn't copy the link", "error"); });
    });
    h.appendChild(b);
  });

  /* ---------- theme + mobile nav ---------- */
  function label() {
    var root = document.documentElement, b = $("#themeBtn");
    var dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    var t = "Switch to " + (dark ? "light" : "dark") + " theme";
    b.setAttribute("aria-label", t); b.title = t;
  }
  label();
  $("#themeBtn").addEventListener("click", function () {
    var root = document.documentElement, btn = this;
    var dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    var next = dark ? "light" : "dark";
    var apply = function () {
      root.dataset.theme = next; root.style.colorScheme = next; label();
      try { localStorage.setItem("respondo-theme", next); } catch (e) {}
    };
    var announce = function () { toast("Switched to " + next + " theme", "info"); };
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { apply(); announce(); return; }
    btn.classList.remove("spin"); void btn.offsetWidth; btn.classList.add("spin");      // icon spins as the new theme sweeps in
    setTimeout(function () { btn.classList.remove("spin"); }, 700);
    if (!document.startViewTransition) {
      root.classList.add("theme-fade"); apply(); announce();
      setTimeout(function () { root.classList.remove("theme-fade"); }, 500);
      return;
    }
    var r = btn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    var end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add("theme-vt");
    var t = document.startViewTransition(apply);
    t.ready.then(function () {
      root.animate(
        { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + end + "px at " + x + "px " + y + "px)"] },
        { duration: 700, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(function () {});
    t.finished.finally(function () { root.classList.remove("theme-vt"); announce(); });
  });
  function setNav(open) { document.body.classList.toggle("nav-open", open); $("#menuBtn").setAttribute("aria-expanded", open); }
  $("#menuBtn").setAttribute("aria-expanded", "false");
  $("#menuBtn").addEventListener("click", function () { setNav(!document.body.classList.contains("nav-open")); });
  $("#scrim").addEventListener("click", function () { setNav(false); });

  /* ---------- search across all pages (pages are fetched on first open) ---------- */
  var index = null, indexP = null;
  function indexDoc(doc, p) {
    var out = [], art = doc.querySelector("article.page"); if (!art) return out;
    var cur = { href: p.href, title: p.title, head: p.title, text: "" }; out.push(cur);
    Array.prototype.forEach.call(art.children, function (el) {
      if (el.tagName === "H2") {
        var id = el.id || el.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        cur = { href: p.href + "#" + id, title: p.title, head: el.textContent, text: "" }; out.push(cur);
      } else cur.text += " " + el.textContent;
    });
    return out;
  }
  function loadIndex() {
    if (indexP) return indexP;
    index = nav(current) ? indexDoc(document, nav(current)) : [];
    indexP = Promise.all(PAGES.filter(function (p) { return p.key !== current; }).map(function (p) {
      return fetch(p.href).then(function (r) { return r.text(); }).then(function (t) {
        index = index.concat(indexDoc(new DOMParser().parseFromString(t, "text/html"), p));
      }).catch(function () { index.push({ href: p.href, title: p.title, head: p.title, text: "" }); });
    }));
    return indexP;
  }
  var q = $("#q"), results = $("#results"), sel = -1, fresh = false, hadHits = false, resInd = null;
  function placeRes(a) {      // slide the highlight to a result (or hide it)
    if (!resInd) return;
    if (!a) { resInd.style.opacity = "0"; return; }
    resInd.style.height = a.offsetHeight + "px"; resInd.style.translate = "0 " + a.offsetTop + "px"; resInd.style.opacity = "1";
    if (!resInd.classList.contains("ready")) { var r = resInd; requestAnimationFrame(function () { requestAnimationFrame(function () { r.classList.add("ready"); }); }); }
  }   // fresh: stagger the first list after the modal opens
  function render(term) {
    var t = term.trim().toLowerCase(), hits = [];
    if (t) {
      (index || []).forEach(function (e) {
        var h = e.head.toLowerCase().indexOf(t), x = e.text.toLowerCase().indexOf(t);
        if (h > -1 || x > -1) hits.push({ e: e, score: h > -1 ? 0 : 1, pos: x });
      });
      hits.sort(function (a, b) { return a.score - b.score; });
    } else hits = (index || []).filter(function (e) { return e.href.indexOf("#") > -1; }).slice(0, 8).map(function (e) { return { e: e, pos: -1 }; });
    results.innerHTML = ""; sel = -1; resInd = null; results.classList.remove("has-ind");
    if (!hits.length) { results.innerHTML = '<div class="none' + (hadHits ? " shk" : "") + '">No results</div>'; hadHits = false; return; }
    hadHits = true;
    hits.slice(0, 12).forEach(function (h, i) {
      var a = document.createElement("a"); a.setAttribute("href", h.e.href);
      if (fresh) { a.className = "stag"; a.style.setProperty("--i", i); }
      var snip = t && h.pos > -1 ? "…" + h.e.text.slice(Math.max(0, h.pos - 30), h.pos + 80).trim() + "…" : "";
      var b = document.createElement("strong"); b.textContent = h.e.head;
      var s = document.createElement("small"); s.textContent = h.e.title + (snip ? " · " + snip : "");
      a.appendChild(b); a.appendChild(s); results.appendChild(a);
    });
    if (!REDUCE) { resInd = document.createElement("span"); resInd.className = "res-ind"; resInd.setAttribute("aria-hidden", "true"); results.insertBefore(resInd, results.firstChild); results.classList.add("has-ind"); }
    fresh = false;
  }
  var closeT = null;
  function openSearch() {
    clearTimeout(closeT); modal.classList.remove("closing");
    fresh = true; hadHits = false; modal.classList.add("open"); q.value = ""; q.focus();
    var done = false;
    // pages still loading: show a shimmering skeleton instead of an empty box
    if (!REDUCE) setTimeout(function () { if (!done) results.innerHTML = '<div class="skel"></div><div class="skel"></div><div class="skel"></div>'; }, 120);
    loadIndex().then(function () { done = true; render(q.value); });
  }
  function closeSearch() {
    if (!modal.classList.contains("open") || modal.classList.contains("closing")) return;
    if (REDUCE) { modal.classList.remove("open"); return; }
    modal.classList.add("closing");        // play the exit animation, then hide
    closeT = setTimeout(function () { modal.classList.remove("open", "closing"); }, 180);
  }
  $("#searchBtn").addEventListener("click", openSearch);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeSearch(); });
  q.addEventListener("input", function () { render(q.value); });
  results.addEventListener("mouseover", function (e) { var a = e.target.closest && e.target.closest("a"); if (a) placeRes(a); });
  results.addEventListener("mouseleave", function () { placeRes($$("a", results)[sel]); });
  q.addEventListener("keydown", function (e) {
    var items = $$("a", results);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items.forEach(function (a, i) { a.classList.toggle("sel", i === sel); });
      placeRes(items[sel]); if (items[sel]) items[sel].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && items.length) { location.href = items[Math.max(sel, 0)].href; }
  });
  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if ((e.key === "/" && tag !== "input") || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault(); openSearch();
      var sbtn = $("#searchBtn"); sbtn.classList.remove("hit"); void sbtn.offsetWidth; sbtn.classList.add("hit");      // the button acknowledges the shortcut
      setTimeout(function () { sbtn.classList.remove("hit"); }, 500);
    }
    if (e.key === "Escape") closeSearch();
  });

  /* ---------- motion: nav pill, ripples, card spotlight, page-to-page fade ---------- */
  (function () {
    var reduce = REDUCE;

    /* continuity: remember which page we came from, so the pills start on the old page's link and glide to the new one */
    var prevKey = null;
    try { prevKey = sessionStorage.getItem("respondo-cur"); sessionStorage.setItem("respondo-cur", current); } catch (e) {}
    var glide = !reduce && prevKey && prevKey !== current;

    // one pill slides between the top navigation links (rests on the current page)
    var tn = $(".topnav");
    if (tn) {
      var pill = document.createElement("span"); pill.className = "nav-pill"; pill.setAttribute("aria-hidden", "true");
      tn.insertBefore(pill, tn.firstChild);
      var act = $("a.active", tn);
      var moveTo = function (a) {
        if (!a || !tn.offsetWidth) { pill.style.opacity = "0"; return; }
        var hidden = pill.style.opacity !== "1";
        if (hidden) pill.classList.remove("ready");        // appear in place instead of sliding in from the left
        pill.style.width = a.offsetWidth + "px"; pill.style.transform = "translateX(" + a.offsetLeft + "px)";
        if (hidden) { void pill.offsetWidth; pill.classList.add("ready"); }
        pill.style.opacity = "1";
      };
      var rest = function () { moveTo(act); };
      $$("a", tn).forEach(function (l) {
        l.addEventListener("mouseenter", function () { moveTo(l); });
        l.addEventListener("focus", function () { moveTo(l); });
        l.addEventListener("blur", rest);
      });
      tn.addEventListener("mouseleave", rest);
      var from = glide && act && tn.offsetWidth ? $('a[data-k="' + prevKey + '"]', tn) : null;
      if (from) {      // start under the previous page's tab, then glide to this one
        pill.style.width = from.offsetWidth + "px"; pill.style.transform = "translateX(" + from.offsetLeft + "px)"; pill.style.opacity = "1";
        void pill.offsetWidth; pill.classList.add("ready"); void pill.offsetWidth;
        rest();
      } else {
        rest();
        requestAnimationFrame(function () { requestAnimationFrame(function () { pill.classList.add("ready"); }); });
      }
      addEventListener("resize", rest); addEventListener("load", rest);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(rest);
    }

    $$("#sidebar > *").forEach(function (el, i) { el.style.setProperty("--i", i); });   // sidebar entrance stagger
    if (reduce) return;

    // sidebar: one highlight pill that glides from the previous page's link to the current one
    var sb = $("#sidebar"), sAct = sb && $("a.active", sb);
    if (sAct) {
      var sp = document.createElement("span"); sp.className = "side-pill"; sp.setAttribute("aria-hidden", "true");
      sb.appendChild(sp); sb.classList.add("has-pill");
      var putSide = function (a) {
        sp.style.width = a.offsetWidth + "px"; sp.style.height = a.offsetHeight + "px";
        sp.style.translate = a.offsetLeft + "px " + a.offsetTop + "px";
      };
      var sFrom = glide ? $('a[data-k="' + prevKey + '"]', sb) : null;
      if (sFrom) { putSide(sFrom); void sp.offsetWidth; sp.classList.add("ready"); void sp.offsetWidth; putSide(sAct); }
      else { putSide(sAct); requestAnimationFrame(function () { requestAnimationFrame(function () { sp.classList.add("ready"); }); }); }
      var sRest = function () { putSide(sAct); };
      addEventListener("resize", sRest); addEventListener("load", sRest);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(sRest);
    }

    // arrows (← → ↗) nudge in their direction on hover
    $$(".pager a, .sidebar a[target]").forEach(function (a) {
      if (a.closest(".sidebar")) {       // keep flex layout: label + arrow stay in one box
        var box = document.createElement("span");
        while (a.firstChild) box.appendChild(a.firstChild);
        a.appendChild(box); a = box;
      }
      Array.prototype.slice.call(a.childNodes).forEach(function (n) {
        if (n.nodeType !== 3 || !/[←→↗]/.test(n.nodeValue)) return;
        var frag = document.createDocumentFragment();
        n.nodeValue.split(/([←→↗])/).forEach(function (part) {
          if (!part) return;
          if (/^[←→↗]$/.test(part)) { var s = document.createElement("span"); s.className = "arr"; s.textContent = part; frag.appendChild(s); }
          else frag.appendChild(document.createTextNode(part));
        });
        a.replaceChild(frag, n);
      });
    });

    // tables with 3+ columns: highlight the column under the pointer
    $$(".tbl table", article).forEach(function (t) {
      if (!t.rows.length || t.rows[0].cells.length < 3) return;
      var cur = -1;
      var setCol = function (c) {
        if (c === cur) return; cur = c;
        Array.prototype.forEach.call(t.rows, function (r) {
          Array.prototype.forEach.call(r.cells, function (cell, i) { cell.classList.toggle("col-hl", i === c && c > 0); });
        });
      };
      t.addEventListener("mouseover", function (e) { var c = e.target.closest && e.target.closest("td,th"); if (c) setCol(c.cellIndex); });
      t.addEventListener("mouseleave", function () { setCol(-1); });
    });

    // 404: the big number leans toward the pointer
    var nf = $(".nf-code");
    if (nf && matchMedia("(hover:hover)").matches) {
      var raf = 0, px = 0, py = 0;
      addEventListener("pointermove", function (e) {
        px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5;
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          nf.style.setProperty("--nx", (px * 28).toFixed(1) + "px"); nf.style.setProperty("--ny", (py * 18).toFixed(1) + "px"); nf.style.setProperty("--nr", (px * 5).toFixed(2) + "deg");
        });
      }, { passive: true });
    }

    // ripple on buttons
    document.addEventListener("pointerdown", function (e) {
      var b = e.target.closest && e.target.closest(".btn,.icon-btn,.search-btn,.code button,.tab-list button");
      if (!b || e.button) return;
      var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2, sp = document.createElement("span");
      sp.className = "ripple";
      sp.style.cssText = "width:" + s + "px;height:" + s + "px;left:" + (e.clientX - r.left - s / 2) + "px;top:" + (e.clientY - r.top - s / 2) + "px";
      b.appendChild(sp);
      setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 650);
    });

    // spotlight that follows the pointer across cards
    $$("a.card").forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });

    // fade the page out before following an internal link (the shell stays put)
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download") || a.origin !== location.origin) return;
      if (a.pathname === location.pathname && a.search === location.search) return;   // same page or just an #anchor
      e.preventDefault();
      document.documentElement.classList.add("leaving");
      if (!$("#navbar")) { var nb = document.createElement("div"); nb.id = "navbar"; nb.setAttribute("aria-hidden", "true"); document.body.appendChild(nb); }   // loading bar
      setTimeout(function () { location.href = a.href; }, 200);
    });
    addEventListener("pageshow", function () {      // back button / bfcache
      document.documentElement.classList.remove("leaving");
      var nb = $("#navbar"); if (nb) nb.parentNode.removeChild(nb);
    });

    // desktop pointer effects (skipped on touch screens)
    if (matchMedia("(hover:hover)").matches) {
      // magnetic buttons: pulled slightly toward the pointer, springing back on leave
      $$(".btn,.icon-btn,.search-btn").forEach(function (el) {
        var last = "0px 0px";
        el.addEventListener("pointermove", function (e) {
          var r = el.getBoundingClientRect();
          last = ((e.clientX - r.left - r.width / 2) * .22).toFixed(1) + "px " + ((e.clientY - r.top - r.height / 2) * .3).toFixed(1) + "px";
          el.style.translate = last;
        });
        el.addEventListener("pointerleave", function () {
          el.style.translate = "";
          if (el.animate) el.animate({ translate: [last, "0px 0px"] }, { duration: 450, easing: "cubic-bezier(.34,1.56,.64,1)" });
          last = "0px 0px";
        });
      });
      // code blocks: soft light follows the pointer
      $$(".code").forEach(function (c) {
        c.addEventListener("pointermove", function (e) {
          var r = c.getBoundingClientRect();
          c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px");
        });
      });
      // cards: tilt in 3D toward the pointer
      $$("a.card").forEach(function (c) {
        c.addEventListener("pointermove", function (e) {
          var r = c.getBoundingClientRect();
          c.style.setProperty("--rx", (-((e.clientY - r.top) / r.height - .5) * 7).toFixed(2) + "deg");
          c.style.setProperty("--ry", (((e.clientX - r.left) / r.width - .5) * 9).toFixed(2) + "deg");
        });
        c.addEventListener("pointerleave", function () { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
      });
    }
  })();
   /* ---------- live gem versions ----------
     <span class="pill" data-gem-version="respondo" data-label="JSON">JSON · v2.2.0</span>
     The text inside is only a fallback. The real version comes from a small Cloudflare Worker that asks
     RubyGems (browsers cannot call RubyGems directly: it sends no CORS headers). If the Worker cannot
     be reached the fallback text stays. */
  (function () {
    var VERSIONS_URL = "https://respondo.shailendrapatidar00.workers.dev";   // <- your Worker URL
    var pills = $$("[data-gem-version]");
    if (!pills.length || typeof fetch !== "function") return;
    var VERSION = /^\d+(\.\d+)*([.-][0-9A-Za-z.]+)?$/;

    // The Worker already knows the newest versions (RubyGems tells it through a webhook), so the browser
    // only needs to ask now and then. The answer and the time of the last check are kept in localStorage,
    // which all tabs and pages of the site share: once any page has asked, every other page and tab
    // reuses that answer without calling the Worker, until CHECK_MS has passed. After that the next
    // page load or visible tab asks again (the browser sends the ETag, so an unchanged answer is a 304
    // with no body).
    var CACHE_KEY = "respondo-docs:gem-versions";
    var CHECK_MS = 5 * 60 * 1000;   // how long one check is reused across pages and tabs
    var inflight = false;

    function readCache() {
      try {
        var c = JSON.parse(localStorage.getItem(CACHE_KEY));
        if (c && typeof c.t === "number" && c.v && typeof c.v === "object") return c;
      } catch (e) {}
      return null;
    }
    function writeCache(versions) {
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), v: versions })); } catch (e) {}
    }
    function isFresh(c) { return !!c && c.t <= Date.now() && Date.now() - c.t < CHECK_MS; }

    function render(versions) {
      pills.forEach(function (el) {
        var v = versions && versions[el.dataset.gemVersion];
        if (v && VERSION.test(String(v))) el.textContent = (el.dataset.label ? el.dataset.label + " \u00b7 " : "") + "v" + v;
      });
    }

    function load() {
      if (inflight) return;
      inflight = true;
      fetch(VERSIONS_URL)
        .then(function (r) { if (!r.ok) throw new Error("versions " + r.status); return r.json(); })
        .then(function (versions) { writeCache(versions); render(versions); })
        .catch(function (err) { if (window.console) console.warn("[respondo-docs] could not load gem versions, showing the fallback text.", err); })
        .then(function () { inflight = false; });
    }

    function refreshIfStale() {
      if (document.hidden) return;                // inactive tab: do nothing
      if (!isFresh(readCache())) load();          // fresh answer from any page or tab: no call
    }

    var cached = readCache();
    if (cached) render(cached.v);   // show the last known versions right away
    refreshIfStale();

    setInterval(refreshIfStale, CHECK_MS);                           // a tab left open and visible
    document.addEventListener("visibilitychange", refreshIfStale);   // coming back to a tab
  })();
})();
