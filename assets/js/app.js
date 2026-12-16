(function () {
  "use strict";

  var games = Array.isArray(window.CODELV8_GAMES) ? window.CODELV8_GAMES : [];

  var STATUS = {
    live: { label: "เปิดให้เล่น", cls: "live" },
    dev: { label: "กำลังพัฒนา", cls: "dev" },
    prototype: { label: "ต้นแบบ", cls: "prototype" },
  };

  var FILTERS = [
    { key: "all", label: "ทั้งหมด" },
    { key: "live", label: "เปิดให้เล่น" },
    { key: "dev", label: "กำลังพัฒนา" },
    { key: "prototype", label: "ต้นแบบ" },
  ];

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function safeUrl(url) {
    return /^https?:\/\//i.test(url || "") ? url : "";
  }

  function statusBadge(game) {
    var s = STATUS[game.status] || STATUS.prototype;
    return '<span class="badge ' + s.cls + '">' + s.label + "</span>";
  }

  function coverHtml(game, cls) {
    if (game.cover) {
      return (
        '<img class="' + cls + '" src="' + esc(game.cover) + '" alt="ภาพจากเกม ' + esc(game.title) +
        '" loading="lazy" decoding="async" />'
      );
    }
    return (
      '<div class="' + cls + ' cover-fallback" style="--accent:' + esc(game.accent || "#7C5CFF") +
      '" role="img" aria-label="ภาพเกม ' + esc(game.title) + ' เร็ว ๆ นี้"><span>' + esc(game.title) +
      "</span><small>ภาพเกมเร็ว ๆ นี้</small></div>"
    );
  }

  function playButton(game, extraCls) {
    var url = safeUrl(game.playUrl);
    if (url) {
      return (
        '<a class="btn primary ' + (extraCls || "") + '" href="' + esc(url) +
        '" target="_blank" rel="noopener">เล่นเลย <span aria-hidden="true">→</span></a>'
      );
    }
    return '<span class="btn ghost disabled ' + (extraCls || "") + '" aria-disabled="true">เร็ว ๆ นี้</span>';
  }

  function chips(list) {
    return (list || []).map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("");
  }

  /* Hero */
  function renderHero() {
    var hero = document.getElementById("hero");
    var game = games.filter(function (g) { return g.featured; })[0] || games[0];
    if (!game) { hero.hidden = true; return; }
    hero.style.setProperty("--accent", game.accent || "#C9A227");
    hero.innerHTML =
      '<div class="hero-media">' + coverHtml(game, "hero-img") + '</div>' +
      '<div class="hero-shade"></div>' +
      '<div class="hero-content">' +
      '<p class="eyebrow">เกมแนะนำ · ' + esc(game.subtitle) + "</p>" +
      "<h1>" + esc(game.title) + "</h1>" +
      '<p class="hero-text">' + esc(game.summary) + "</p>" +
      '<div class="hero-meta">' + statusBadge(game) + chips(game.genre) + "</div>" +
      '<div class="hero-actions">' + playButton(game) +
      '<button class="btn ghost" type="button" data-open="' + esc(game.id) + '">รายละเอียด</button></div>' +
      "</div>";
  }

  /* Filters + Grid */
  var current = "all";

  function renderFilters() {
    var box = document.querySelector(".filters");
    box.innerHTML = FILTERS.map(function (f) {
      var count = f.key === "all" ? games.length : games.filter(function (g) { return g.status === f.key; }).length;
      return (
        '<button type="button" role="tab" class="filter' + (f.key === current ? " active" : "") +
        '" aria-selected="' + (f.key === current) + '" data-filter="' + f.key + '">' + f.label +
        ' <span class="count">' + count + "</span></button>"
      );
    }).join("");
  }

  function renderGrid() {
    var grid = document.getElementById("grid");
    var list = games.filter(function (g) { return current === "all" || g.status === current; });
    document.getElementById("empty").hidden = list.length > 0;
    grid.innerHTML = list.map(function (g) {
      return (
        '<article class="card" style="--accent:' + esc(g.accent || "#7C5CFF") + '">' +
        '<button type="button" class="card-hit" data-open="' + esc(g.id) + '" aria-label="ดูรายละเอียด ' + esc(g.title) + '"></button>' +
        '<div class="card-media">' + coverHtml(g, "card-img") + statusBadge(g) + "</div>" +
        '<div class="card-body">' +
        "<h3>" + esc(g.title) + "</h3>" +
        '<p class="card-sub">' + esc(g.subtitle) + "</p>" +
        '<p class="card-text">' + esc(g.summary) + "</p>" +
        '<div class="card-foot"><div class="chips">' + chips(g.genre) + "</div>" + playButton(g, "sm") + "</div>" +
        "</div></article>"
      );
    }).join("");
  }

  function renderStats() {
    var live = games.filter(function (g) { return g.status === "live"; }).length;
    var items = [
      { n: games.length, l: "เกมในโชว์เคส" },
      { n: live, l: "เปิดให้เล่นแล้ว" },
      { n: games.length - live, l: "กำลังสร้าง" },
    ];
    document.getElementById("stats").innerHTML = items.map(function (s) {
      return "<li><b>" + s.n + "</b><span>" + s.l + "</span></li>";
    }).join("");
  }

  /* Modal */
  var modal = document.getElementById("modal");

  function openGame(id) {
    var g = games.filter(function (x) { return x.id === id; })[0];
    if (!g) return;
    document.getElementById("modal-body").innerHTML =
      '<button class="modal-close" type="button" data-close aria-label="ปิด">×</button>' +
      '<div class="modal-media" style="--accent:' + esc(g.accent || "#7C5CFF") + '">' + coverHtml(g, "modal-img") + "</div>" +
      '<div class="modal-content">' +
      '<div class="hero-meta">' + statusBadge(g) + chips(g.genre) + "</div>" +
      '<h2 id="modal-title">' + esc(g.title) + "</h2>" +
      '<p class="card-sub">' + esc(g.subtitle) + "</p>" +
      "<p>" + esc(g.summary) + "</p>" +
      '<h4>จุดเด่น</h4><ul class="highlights">' +
      (g.highlights || []).map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" +
      '<dl class="specs"><div><dt>แพลตฟอร์ม</dt><dd>' + esc((g.platforms || []).join(", ")) + "</dd></div>" +
      "<div><dt>เทคโนโลยี</dt><dd>" + esc((g.tech || []).join(" · ")) + "</dd></div></dl>" +
      '<div class="hero-actions">' + playButton(g) + "</div></div>";
    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
    history.replaceState(null, "", "#game=" + encodeURIComponent(g.id));
  }

  function closeModal() {
    if (modal.open) modal.close();
    if (location.hash.indexOf("#game=") === 0) history.replaceState(null, "", location.pathname + location.search);
  }

  document.addEventListener("click", function (e) {
    var open = e.target.closest("[data-open]");
    if (open) { openGame(open.getAttribute("data-open")); return; }
    var filter = e.target.closest("[data-filter]");
    if (filter) { current = filter.getAttribute("data-filter"); renderFilters(); renderGrid(); return; }
    if (e.target.closest("[data-close]") || e.target === modal) closeModal();
  });
  modal.addEventListener("close", function () {
    if (location.hash.indexOf("#game=") === 0) history.replaceState(null, "", location.pathname + location.search);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
  renderHero();
  renderFilters();
  renderGrid();
  renderStats();

  var deep = /^#game=(.+)$/.exec(location.hash);
  if (deep) openGame(decodeURIComponent(deep[1]));
})();
