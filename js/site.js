(function () {
  "use strict";

  // Set here, not inline: if this script ever fails to load, content stays visible instead of hidden.
  document.documentElement.classList.add("js");

  var GH_USER = "hadhihavath";
  var EMAIL = "mrhavath@gmail.com";
  var WHATSAPP = "919207659510";
  var CACHE_KEY = "gh-cache-v1";
  var CACHE_TTL = 6 * 60 * 60 * 1000; // 6 hours — keeps well under GitHub's 60 req/hour limit
  var INITIAL_REPOS = 6;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Toast ---------------- */
  var toastTimer;
  function toast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-on"); }, 2200);
  }

  /* ---------------- Theme ---------------- */
  var root = document.documentElement;
  function paintThemeColor() {
    var c = getComputedStyle(root).getPropertyValue("--bg").trim();
    $$('meta[name="theme-color"]').forEach(function (m) { m.setAttribute("content", c); });
  }
  $("#themeToggle").addEventListener("click", function () {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    paintThemeColor();
  });
  try { if (localStorage.getItem("theme")) paintThemeColor(); } catch (e) {}

  /* ---------------- Top bar border on scroll ---------------- */
  var topbar = $("#topbar");
  function onScroll() { topbar.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- Active section in navs ---------------- */
  // The dock has fewer slots than there are sections, so some sections light up a neighbour.
  var DOCK_MAP = { top: "top", about: "top", work: "work", github: "github", stack: "github", path: "path", contact: "contact" };
  function setActive(id) {
    $$(".topnav a").forEach(function (a) { a.setAttribute("aria-current", a.dataset.nav === id ? "true" : "false"); });
    $$(".dock a").forEach(function (a) { a.setAttribute("aria-current", a.dataset.nav === DOCK_MAP[id] ? "true" : "false"); });
  }
  if ("IntersectionObserver" in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setActive(e.target.dataset.section); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("[data-section]").forEach(function (s) { secObs.observe(s); });
  }
  setActive("top");

  /* ---------------- Reveal on scroll ---------------- */
  function observeReveals(scope) {
    var els = $$(".reveal:not(.is-in)", scope);
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); obs.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (el) { obs.observe(el); });
  }
  observeReveals();

  /* ---------------- Local time in Kerala ---------------- */
  var timeEl = $("#localTime");
  function tick() {
    try {
      var t = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).format(new Date());
      timeEl.textContent = t.toLowerCase() + " IST";
    } catch (e) { /* keep static fallback text */ }
  }
  if (timeEl) { tick(); setInterval(tick, 30 * 1000); }

  /* ---------------- Year ---------------- */
  var y = $("#year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------------- Copy email ---------------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }
  var copyBtn = $("#copyEmail");
  if (copyBtn) copyBtn.addEventListener("click", function () {
    copyText(EMAIL).then(function () { toast("Email copied"); }, function () { toast(EMAIL); });
  });

  /* ---------------- Composer → WhatsApp / email ---------------- */
  var form = $("#composer");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var via = (e.submitter && e.submitter.value) || "whatsapp";
    var nameEl = form.elements.name, msgEl = form.elements.message;
    var name = nameEl.value.trim(), msg = msgEl.value.trim();
    [nameEl, msgEl].forEach(function (el) { el.closest(".field").classList.toggle("is-invalid", !el.value.trim()); });
    if (!name || !msg) {
      (!name ? nameEl : msgEl).focus();
      toast("Add your name and a message");
      return;
    }
    var body = "Hi Hadhi, I'm " + name + ".\n\n" + msg;
    if (via === "email") {
      location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Hello from " + name) + "&body=" + encodeURIComponent(body);
    } else {
      window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(body), "_blank", "noopener");
    }
  });

  /* =========================================================
     GitHub — live repositories
     ========================================================= */
  var LANG_COLORS = {
    HTML: "#e34c26", JavaScript: "#f1e05a", TypeScript: "#3178c6", PHP: "#4F5D95", Python: "#3572A5",
    Dart: "#00B4AB", CSS: "#663399", Kotlin: "#A97BFF", Java: "#b07219", C: "#555555", "C++": "#f34b7d", Shell: "#89e051"
  };
  var listEl = $("#repoList"), moreBtn = $("#repoMore"), statusEl = $("#ghStatus");
  var state = { repos: [], cat: "all", expanded: false };

  function notesMap() {
    var m = {};
    (window.REPO_NOTES || []).forEach(function (r) {
      m[r[0]] = { name: r[0], title: r[1], cat: r[2], blurb: r[3], lang: r[4], pushed: r[5], pages: r[6] };
    });
    return m;
  }

  function pretty(name) {
    return name.replace(/[-_]+/g, " ").replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }

  function liveUrl(name, homepage, pages) {
    if (homepage && !/github\.com/i.test(homepage)) return homepage;
    return pages ? "https://" + GH_USER + ".github.io/" + name + "/" : null;
  }

  function fromSnapshot() {
    var notes = notesMap();
    return Object.keys(notes).map(function (k) {
      var n = notes[k];
      return {
        name: n.name, title: n.title, cat: n.cat, blurb: n.blurb, lang: n.lang, pushed: n.pushed,
        url: "https://github.com/" + GH_USER + "/" + n.name, live: liveUrl(n.name, null, n.pages), stars: 0, isNew: false
      };
    });
  }

  function fromApi(api) {
    var notes = notesMap(), hidden = window.HIDDEN_REPOS || [];
    return api.filter(function (r) { return !r.fork && !r.archived && hidden.indexOf(r.name) === -1; })
      .map(function (r) {
        var n = notes[r.name];
        return {
          name: r.name,
          title: n ? n.title : pretty(r.name),
          cat: n ? n.cat : "other",
          blurb: (n && n.blurb) || r.description || "Fresh repository — details coming soon.",
          lang: r.language || (n && n.lang) || null,
          pushed: r.pushed_at,
          url: r.html_url,
          live: liveUrl(r.name, r.homepage, r.has_pages),
          stars: r.stargazers_count || 0,
          isNew: !n
        };
      });
  }

  function sortRepos(list) {
    return list.sort(function (a, b) { return new Date(b.pushed) - new Date(a.pushed); });
  }

  var rtf = window.Intl && Intl.RelativeTimeFormat ? new Intl.RelativeTimeFormat("en", { numeric: "auto" }) : null;
  function ago(date) {
    var diff = (new Date(date) - Date.now()) / 1000;
    var units = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]];
    for (var i = 0; i < units.length; i++) {
      if (Math.abs(diff) >= units[i][1] || units[i][0] === "minute") {
        var v = Math.round(diff / units[i][1]);
        return rtf ? rtf.format(v, units[i][0]) : Math.abs(v) + " " + units[i][0] + "s ago";
      }
    }
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  function repoCard(r, i) {
    var lang = r.lang ? '<span class="repo__lang"><i style="background:' + (LANG_COLORS[r.lang] || "var(--muted)") + '"></i>' + esc(r.lang) + "</span>" : "";
    var stars = r.stars ? "<span>★ " + r.stars + "</span>" : "";
    var live = r.live ? '<a class="link" href="' + esc(r.live) + '" target="_blank" rel="noopener">Live demo <span aria-hidden="true">↗</span></a>' : "";
    return '<li class="repo" style="animation-delay:' + Math.min(i, 8) * 40 + 'ms">' +
      '<div class="repo__top"><h3>' + esc(r.title) + "</h3>" + (r.isNew ? '<span class="repo__new">New</span>' : "") + "</div>" +
      '<div class="repo__meta">' + lang + "<span>Updated " + esc(ago(r.pushed)) + "</span>" + stars + "</div>" +
      "<p>" + esc(r.blurb) + "</p>" +
      '<div class="repo__links">' + live + '<a class="link" href="' + esc(r.url) + '" target="_blank" rel="noopener">Code <span aria-hidden="true">↗</span></a></div>' +
      "</li>";
  }

  function render() {
    var filtered = state.repos.filter(function (r) { return state.cat === "all" || r.cat === state.cat; });
    var limit = state.cat === "all" && !state.expanded ? INITIAL_REPOS : filtered.length;
    var shown = filtered.slice(0, limit);
    listEl.innerHTML = shown.length ? shown.map(repoCard).join("") : '<li class="repos__empty">Nothing here yet.</li>';
    var hiddenCount = filtered.length - shown.length;
    moreBtn.hidden = hiddenCount <= 0;
    moreBtn.textContent = "Show all " + filtered.length;
  }

  function renderCounts() {
    $$("#repoFilters .chip").forEach(function (chip) {
      var cat = chip.dataset.cat;
      var n = cat === "all" ? state.repos.length : state.repos.filter(function (r) { return r.cat === cat; }).length;
      var span = chip.querySelector(".n") || chip.appendChild(document.createElement("span"));
      span.className = "n";
      span.textContent = n;
      chip.hidden = n === 0 && cat !== "all";
    });
  }

  function renderLangBar() {
    var counts = {}, total = 0;
    state.repos.forEach(function (r) { if (r.lang) { counts[r.lang] = (counts[r.lang] || 0) + 1; total++; } });
    var langs = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
    if (!total) return;
    var track = langs.map(function (l) {
      return '<span class="langbar__seg" style="flex-grow:' + counts[l] + ";background:" + (LANG_COLORS[l] || "var(--muted)") + '" title="' + esc(l) + '"></span>';
    }).join("");
    var legend = langs.map(function (l) {
      return '<span><i style="background:' + (LANG_COLORS[l] || "var(--muted)") + '"></i>' + esc(l) + " " + Math.round(counts[l] / total * 100) + "%</span>";
    }).join("");
    $("#langBar").innerHTML = '<div class="langbar__track">' + track + '</div><div class="langbar__legend">' + legend + "</div>";
  }

  function apply(repos, user, note) {
    state.repos = sortRepos(repos);
    renderCounts();
    renderLangBar();
    render();
    if (user && typeof user.public_repos === "number") $("#statRepos").textContent = user.public_repos;
    if (statusEl) statusEl.textContent = note || "";
  }

  // Filters
  $("#repoFilters").addEventListener("click", function (e) {
    var chip = e.target.closest(".chip");
    if (!chip) return;
    state.cat = chip.dataset.cat;
    state.expanded = false;
    $$("#repoFilters .chip").forEach(function (c) {
      var on = c === chip;
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-pressed", on ? "true" : "false");
    });
    render();
  });
  moreBtn.addEventListener("click", function () { state.expanded = true; render(); });

  function readCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || "null"); } catch (e) { return null; }
  }
  function writeCache(data) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (e) {}
  }

  function getJSON(url) {
    return fetch(url, { headers: { Accept: "application/vnd.github+json" } }).then(function (res) {
      if (!res.ok) throw new Error("GitHub " + res.status);
      return res.json();
    });
  }

  function loadGitHub() {
    // Paint immediately from cache or the bundled snapshot, then refresh.
    var cached = readCache();
    if (cached && cached.repos) apply(fromApi(cached.repos), cached.user, "Synced " + ago(cached.t) + ".");
    else apply(fromSnapshot(), null, "");

    if (cached && Date.now() - cached.t < CACHE_TTL) return;

    Promise.all([
      getJSON("https://api.github.com/users/" + GH_USER + "/repos?per_page=100&sort=pushed"),
      getJSON("https://api.github.com/users/" + GH_USER)
    ]).then(function (res) {
      var slim = res[0].map(function (r) {
        return {
          name: r.name, description: r.description, language: r.language, pushed_at: r.pushed_at, homepage: r.homepage,
          has_pages: r.has_pages, stargazers_count: r.stargazers_count, html_url: r.html_url, fork: r.fork, archived: r.archived
        };
      });
      var user = { public_repos: res[1].public_repos };
      writeCache({ t: Date.now(), repos: slim, user: user });
      apply(fromApi(slim), user, "Synced just now.");
    }).catch(function () {
      if (statusEl && !(cached && cached.repos)) statusEl.textContent = "Showing a saved snapshot.";
    });
  }

  if (listEl) loadGitHub();
})();
