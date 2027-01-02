(function () {
  "use strict";

  var DATA = window.SAGE_UPDATES_DATA || { auditRecords: {}, wire: [], wireCategories: [], ticker: [] };
  var app = document.getElementById("app");
  var menuBtn = document.getElementById("menuBtn");
  var mobileMenu = document.getElementById("mobileMenu");
  var modalWrap = document.getElementById("modalWrap");
  var modalBackdrop = document.getElementById("modalBackdrop");
  var modal = document.getElementById("modal");
  var tickerTrack = document.getElementById("tickerTrack");
  var siteFooter = document.querySelector(".site-footer");
  var readingProgress = document.getElementById("readingProgress");

  var MIN_YEAR = 2027;

  var ICONS = {
    arrowRight: '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12"/><path d="M11.5 5.5L16 10l-4.5 4.5"/></svg>',
    arrowLeft: '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4"/><path d="M8.5 5.5L4 10l4.5 4.5"/></svg>',
    heart: '<svg class="ico ico-sm" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 16.5s-6-3.7-6-8a3.4 3.4 0 0 1 6-2.1 3.4 3.4 0 0 1 6 2.1c0 4.3-6 8-6 8z"/></svg>',
    check: '<svg class="ico ico-sm" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8"/></svg>',
    share: '<svg class="ico ico-sm" viewBox="0 0 20 20" aria-hidden="true"><circle cx="15" cy="4.5" r="2.2"/><circle cx="5" cy="10" r="2.2"/><circle cx="15" cy="15.5" r="2.2"/><path d="M7 9l6-3.4M7 11l6 3.4"/></svg>',
    external: '<svg class="ico ico-sm" viewBox="0 0 20 20" aria-hidden="true"><path d="M8 5h7v7"/><path d="M15 5L5 15"/></svg>',
    close: '<svg class="ico ico-sm" viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 5.5l9 9M14.5 5.5l-9 9"/></svg>'
  };

  var state = {
    hacks: [],
    hf: {
      search: "",
      year: currentYearGMT1(),
      metric: "cumulative",
      cause: "All",
      sector: "All",
      audit: "All",
      chain: "All",
      sort: "date-desc",
      limit: 50
    },
    wireCat: "All",
    wirePriority: "All",
    wireSearch: ""
  };

  /* ---------- helpers ---------- */
  function escHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function priorityInfo(value) {
    var key = String(value || "standard").toLowerCase();
    if (key !== "critical" && key !== "important") key = "standard";
    var labels = { critical: "Critical read", important: "Important", standard: "Standard" };
    return { key: key, label: labels[key] };
  }

  var PRIORITY_RANK = { critical: 0, important: 1, standard: 2 };
  var WIRE_INDEX = {};
  (DATA.wire || []).forEach(function (post, i) { WIRE_INDEX[post.id] = i; });

  function compareWirePosts(a, b) {
    var ua = Date.parse(String(a.updated || a.date || ""));
    var ub = Date.parse(String(b.updated || b.date || ""));
    if (isFinite(ua) && isFinite(ub) && ua !== ub) return ub - ua;
    var ia = WIRE_INDEX[a.id];
    var ib = WIRE_INDEX[b.id];
    if (ia != null && ib != null && ia !== ib) return ib - ia;
    var pa = Date.parse(String(a.published || a.date || ""));
    var pb = Date.parse(String(b.published || b.date || ""));
    if (isFinite(pa) && isFinite(pb) && pa !== pb) return pb - pa;
    var ra = PRIORITY_RANK[priorityInfo(a.priority).key];
    var rb = PRIORITY_RANK[priorityInfo(b.priority).key];
    if (ra !== rb) return ra - rb;
    return String(a.id).localeCompare(String(b.id));
  }

  function GMT1_OFFSET_MS() {
    return 60 * 60 * 1000;
  }

  function yearGMT1(ms) {
    return new Date(ms + GMT1_OFFSET_MS()).getUTCFullYear();
  }

  function currentYearGMT1() {
    var y = yearGMT1(Date.now());
    return y >= MIN_YEAR ? y : MIN_YEAR;
  }

  function yearStartMs(year) {
    return Date.UTC(year, 0, 1) - GMT1_OFFSET_MS();
  }

  function formatDate(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T00:00:00Z");
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  }

  function formatDateMs(ms, short) {
    var d = new Date(ms + GMT1_OFFSET_MS());
    if (short) return d.toLocaleDateString("en-GB", { month: "short", year: "2-digit", timeZone: "UTC" });
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  }

  function fmtUsd(n) {
    if (!isFinite(n) || n <= 0) return "$0";
    if (n >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(1) + "M";
    if (n >= 1e3) return "$" + (n / 1e3).toFixed(1) + "K";
    return "$" + Math.round(n);
  }

  function fmtUsdAxis(n) {
    if (n === 0) return "$0";
    if (n >= 1e9) return "$" + (n / 1e9).toFixed(n % 1e9 === 0 ? 0 : 1) + "B";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(n % 1e6 === 0 ? 0 : 1) + "M";
    if (n >= 1e3) return "$" + (n / 1e3).toFixed(0) + "K";
    return "$" + Math.round(n);
  }

  function normalizeAuditStatus(value) {
    var s = String(value || "unknown").toLowerCase();
    if (s === "yes" || s === "audited") return "yes";
    if (s === "no" || s === "unaudited") return "no";
    if (s === "partial") return "partial";
    return "unknown";
  }

  function auditInfo(item) {
    var status = normalizeAuditStatus(item.audited);
    var labels = { yes: "Audited", no: "Unaudited", partial: "Partial", unknown: "Unknown" };
    return {
      status: status,
      label: labels[status],
      auditor: item.auditor || "",
      report: item.report || item.sourceUrl || ""
    };
  }

  function reportHref(item) {
    var info = auditInfo(item);
    if (info.report) return { href: info.report, label: "Report" };
    if (item.sourceUrl) return { href: item.sourceUrl, label: item.source || "Source" };
    return {
      href: "https://www.google.com/search?q=" + encodeURIComponent(item.name + " hack postmortem"),
      label: "Find report"
    };
  }

  function normalizeHacks(rows) {
    var out = [];
    (rows || []).forEach(function (row, index) {
      if (!row || typeof row !== "object") return;
      var ms = Date.parse(String(row.date || ""));
      if (!isFinite(ms)) ms = Number(row.date) * 1000;
      if (!isFinite(ms) || ms <= 0) return;
      if (yearGMT1(ms) < MIN_YEAR) return;
      var amount = Number(row.amount);
      if (!isFinite(amount) || amount < 0) amount = 0;
      var chains = Array.isArray(row.chain) ? row.chain.filter(Boolean) : (row.chain ? [String(row.chain)] : []);
      out.push({
        id: "hack-" + index,
        name: String(row.project || row.name || "Unknown project"),
        dateMs: ms,
        year: yearGMT1(ms),
        amount: amount,
        classification: row.cause || row.classification || "Unclassified",
        sector: row.sector || row.targetType || "Unknown",
        technique: row.technique || "",
        chainText: chains.length ? chains.join(", ") : "Unknown",
        chains: chains,
        audited: normalizeAuditStatus(row.audited),
        auditor: row.auditor || "",
        report: row.report || "",
        source: row.source || "",
        sourceUrl: row.sourceUrl || "",
        description: row.notes || row.description || "",
        returnedFunds: typeof row.returnedFunds === "number" ? row.returnedFunds : null
      });
    });
    out.sort(function (a, b) { return b.dateMs - a.dateMs; });
    return out;
  }

  function availableYears() {
    var set = {};
    set[String(currentYearGMT1())] = true;
    set[String(MIN_YEAR)] = true;
    state.hacks.forEach(function (h) { set[String(h.year)] = true; });
    return Object.keys(set).sort(function (a, b) { return Number(b) - Number(a); });
  }

  /* ---------- ticker ---------- */
  function initTicker() {
    if (!tickerTrack) return;
    var items = (DATA.ticker || []).map(function (item) {
      return '<a class="ticker-item" href="' + escHtml(item.url) + '">' + escHtml(item.text) + "</a>";
    }).join("");
    tickerTrack.innerHTML = items + items;

    function setTickerSpeed() {
      var half = tickerTrack.scrollWidth / 2;
      if (!half) return;
      var speed = 30;
      var duration = Math.max(70, half / speed);
      tickerTrack.style.animationDuration = duration.toFixed(1) + "s";
    }

    setTickerSpeed();
    window.addEventListener("resize", setTickerSpeed);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(setTickerSpeed).catch(function () {});
    }
  }

  /* ---------- routing ---------- */
  function currentRoute() {
    var raw = location.hash || "#/";
    var m = raw.match(/^#\/wire\/(.+)$/);
    if (m) return { view: "wirepost", id: decodeURIComponent(m[1]) };
    if (raw.indexOf("#/wire") === 0) return { view: "wire" };
    if (raw.indexOf("#/hacks") === 0) return { view: "hacks" };
    return { view: "wire" };
  }

  function syncNavIndicator() {
    var pill = document.querySelector(".nav-pill");
    if (!pill) return;
    var active = pill.querySelector("a[data-nav].active");
    var indicator = pill.querySelector(".nav-indicator");
    if (!active || !indicator) return;
    var pillRect = pill.getBoundingClientRect();
    var activeRect = active.getBoundingClientRect();
    indicator.style.width = activeRect.width + "px";
    indicator.style.height = activeRect.height + "px";
    var x = activeRect.left - pillRect.left - pill.clientLeft;
    var y = activeRect.top - pillRect.top - pill.clientTop;
    indicator.style.transform = "translate(" + x + "px," + y + "px)";
    indicator.classList.add("ready");
  }

  function updateNav(route) {
    var active = route.view === "hacks" ? "hacks" : "wire";
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === active);
    });
    syncNavIndicator();
  }

  function openWireSearch() {
    setMenu(false);
    function focusSearch() {
      var input = document.getElementById("wireSearch");
      if (!input) return;
      input.focus();
      if (input.select) input.select();
    }
    if (currentRoute().view === "wire") {
      focusSearch();
    } else {
      location.hash = "#/wire";
      setTimeout(focusSearch, 60);
    }
  }

  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    mobileMenu.classList.toggle("open", open);
    mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  menuBtn.addEventListener("click", function () {
    setMenu(!document.body.classList.contains("menu-open"));
  });
  mobileMenu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  var headerSearch = document.getElementById("headerSearch");
  var mobileSearch = document.getElementById("mobileSearch");
  if (headerSearch) headerSearch.addEventListener("click", openWireSearch);
  if (mobileSearch) mobileSearch.addEventListener("click", openWireSearch);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setMenu(false);
      closeModal();
    }
  });

  /* ---------- modal ---------- */
  function openModal(item) {
    var info = auditInfo(item);
    var link = reportHref(item);
    var returned = item.returnedFunds && item.returnedFunds > 0 ? fmtUsd(item.returnedFunds) : "None recorded";
    modal.innerHTML =
      '<button class="modal-close" type="button" aria-label="Close">' + ICONS.close + "</button>" +
      '<div class="modal-kicker">' + escHtml(item.classification) + (item.technique ? " &middot; " + escHtml(item.technique) : "") + "</div>" +
      '<h2 id="modalTitle">' + escHtml(item.name) + "</h2>" +
      '<div class="modal-meta">' +
        '<span class="badge ' + info.status + '">' + escHtml(info.label) + "</span>" +
        '<span class="badge">' + escHtml(item.sector) + "</span>" +
        '<span class="badge">' + escHtml(item.chainText) + "</span>" +
        (item.bridgeHack ? '<span class="badge partial">Bridge</span>' : "") +
        (item.targetType ? '<span class="badge">' + escHtml(item.targetType) + "</span>" : "") +
      "</div>" +
      '<div class="modal-stats">' +
        '<div class="modal-stat"><div class="ms-label">Lost</div><div class="ms-value">' + fmtUsd(item.amount) + "</div></div>" +
        '<div class="modal-stat"><div class="ms-label">Date</div><div class="ms-value">' + formatDateMs(item.dateMs) + "</div></div>" +
        '<div class="modal-stat"><div class="ms-label">Sector</div><div class="ms-value">' + escHtml(item.sector) + "</div></div>" +
        '<div class="modal-stat"><div class="ms-label">Chain</div><div class="ms-value">' + escHtml(item.chainText) + "</div></div>" +
        '<div class="modal-stat"><div class="ms-label">Audit</div><div class="ms-value">' + escHtml(info.label) + (info.auditor ? " &middot; " + escHtml(info.auditor) : "") + "</div></div>" +
        '<div class="modal-stat"><div class="ms-label">Returned funds</div><div class="ms-value">' + escHtml(returned) + "</div></div>" +
      "</div>" +
      '<p class="modal-desc">' + escHtml(item.description || "No description was provided by the feed. Open the source to read the full report.") + "</p>" +
      '<div class="modal-links">' +
        '<a class="report-link" href="' + escHtml(link.href) + '" target="_blank" rel="noopener">' + escHtml(link.label) + " " + ICONS.external + "</a>" +
        (item.source ? '<span class="h-sub">Source: ' + escHtml(item.source) + (item.sourceUrl ? ' <a class="report-link" href="' + escHtml(item.sourceUrl) + '" target="_blank" rel="noopener">link ' + ICONS.external + "</a>" : "") + "</span>" : "") +
      "</div>";
    modalWrap.hidden = false;
    document.body.classList.add("modal-open");
    var closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
  }

  function closeModal() {
    modalWrap.hidden = true;
    document.body.classList.remove("modal-open");
  }
  modalBackdrop.addEventListener("click", closeModal);

  /* ---------- hacks page ---------- */
  function renderHacks() {
    if (!state.hf.year || state.hf.year < MIN_YEAR) state.hf.year = currentYearGMT1();
    app.innerHTML =
      '<section class="page-hero">' +
        '<div class="page-hero-inner">' +
          "<h1>What broke. <em>In numbers.</em></h1>" +
          '<p class="lead">A hand-curated ledger of Web3 hacks from 2027 onward. Plot losses, filter by cause, audit status, or chain, and open the report for the full story.</p>' +
        "</div>" +
      "</section>" +
      '<div class="page-wrap">' +
        '<div class="kpi-row" id="kpiRow"></div>' +
        '<section class="chart-card" aria-label="Hacks over time">' +
          '<div class="chart-head">' +
            "<div>" +
              '<div class="chart-title" id="chartTitle">Cumulative losses</div>' +
              '<div class="chart-sub" id="chartSub"></div>' +
            "</div>" +
            '<div class="chart-controls">' +
              '<div class="seg" role="group" aria-label="Chart metric">' +
                '<button type="button" data-metric="cumulative" class="active">Cumulative</button>' +
                '<button type="button" data-metric="monthly">Monthly</button>' +
                '<button type="button" data-metric="incidents">Incidents</button>' +
              "</div>" +
              '<div class="chart-range"><select id="yearFilter" aria-label="Year"></select></div>' +
            "</div>" +
          "</div>" +
          '<div class="chart-box" id="chartBox"></div>' +
          '<div class="chart-foot">' +
            '<span class="feed-status"><span class="dot"></span>Curated ledger &middot; 2027 onward</span>' +
            '<span>Hand-curated from SlowMist, CertiK, and project postmortems</span>' +
          "</div>" +
        "</section>" +
        '<div class="filters">' +
          '<input class="search-input" id="hackSearch" type="search" placeholder="Search project, sector, cause, chain..." aria-label="Search hacks">' +
          '<select class="filter-select" id="sectorFilter" aria-label="Sector"></select>' +
          '<select class="filter-select" id="causeFilter" aria-label="Root cause"></select>' +
          '<select class="filter-select" id="auditFilter" aria-label="Audit status">' +
            '<option value="All">Audit: All</option>' +
            '<option value="yes">Audited</option>' +
            '<option value="partial">Partial</option>' +
            '<option value="no">Unaudited</option>' +
            '<option value="unknown">Unknown</option>' +
          "</select>" +
          '<select class="filter-select" id="chainFilter" aria-label="Chain"></select>' +
          '<select class="filter-select" id="sortFilter" aria-label="Sort order">' +
            '<option value="date-desc">Newest first</option>' +
            '<option value="date-asc">Oldest first</option>' +
            '<option value="amount-desc">Largest loss</option>' +
            '<option value="amount-asc">Smallest loss</option>' +
          "</select>" +
        "</div>" +
        '<div class="filter-note" id="auditNote">Audit status is curated by hand; incidents without a verified record show Unknown.</div>' +
        '<div class="table-card">' +
          '<table class="hacks-table" aria-label="Web3 hacks">' +
            "<thead><tr><th>Project</th><th>Sector</th><th>Root cause</th><th class=\"col-audit\">Audit</th><th>Lost</th><th>Report</th></tr></thead>" +
            '<tbody id="hacksBody"></tbody>' +
          "</table>" +
          '<div class="table-empty" id="tableEmpty" hidden></div>' +
        "</div>" +
        '<div style="display:flex;justify-content:center;margin-top:18px"><button class="btn btn-ghost" id="loadMore" type="button" hidden>Show more</button></div>' +
      "</div>";

    var search = document.getElementById("hackSearch");
    search.addEventListener("input", function () {
      state.hf.search = search.value;
      state.hf.limit = 50;
      updateHacks();
    });
    [
      ["sectorFilter", "sector"],
      ["causeFilter", "cause"],
      ["auditFilter", "audit"],
      ["chainFilter", "chain"],
      ["sortFilter", "sort"]
    ].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      el.addEventListener("change", function () {
        state.hf[pair[1]] = el.value;
        if (pair[1] !== "sort") state.hf.limit = 50;
        updateHacks();
      });
    });
    var yearSel = document.getElementById("yearFilter");
    yearSel.addEventListener("change", function () {
      state.hf.year = Number(yearSel.value);
      state.hf.limit = 50;
      updateHacks();
    });
    document.querySelectorAll("[data-metric]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.hf.metric = btn.getAttribute("data-metric");
        document.querySelectorAll("[data-metric]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        updateHacks();
      });
    });
    document.getElementById("hacksBody").addEventListener("click", function (e) {
      if (e.target.closest("a")) return;
      var tr = e.target.closest("[data-hack-id]");
      if (!tr) return;
      var item = state.hacks.filter(function (h) { return h.id === tr.getAttribute("data-hack-id"); })[0];
      if (item) openModal(item);
    });
    var loadMore = document.getElementById("loadMore");
    loadMore.addEventListener("click", function () {
      state.hf.limit += 50;
      updateHacks();
    });
    updateHacks();
  }

  function filteredHacks() {
    var q = state.hf.search.trim().toLowerCase();
    var rows = state.hacks.filter(function (h) {
      if (h.year !== state.hf.year) return false;
      if (state.hf.sector !== "All" && h.sector !== state.hf.sector) return false;
      if (state.hf.cause !== "All" && h.classification !== state.hf.cause) return false;
      if (state.hf.chain !== "All" && h.chainText !== state.hf.chain) return false;
      if (state.hf.audit !== "All" && auditInfo(h).status !== state.hf.audit) return false;
      if (q) {
        var hay = (h.name + " " + h.sector + " " + h.classification + " " + h.technique + " " + h.chainText + " " + h.description).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    if (state.hf.sort === "date-asc") rows.sort(function (a, b) { return a.dateMs - b.dateMs; });
    else if (state.hf.sort === "amount-desc") rows.sort(function (a, b) { return b.amount - a.amount; });
    else if (state.hf.sort === "amount-asc") rows.sort(function (a, b) { return a.amount - b.amount; });
    else rows.sort(function (a, b) { return b.dateMs - a.dateMs; });
    return rows;
  }

  function populateFilters() {
    var causeSel = document.getElementById("causeFilter");
    var sectorSel = document.getElementById("sectorFilter");
    var chainSel = document.getElementById("chainFilter");
    var yearSel = document.getElementById("yearFilter");
    if (!causeSel || !chainSel || !yearSel || !sectorSel) return;
    var years = availableYears();
    if (yearSel.options.length !== years.length || Array.from(yearSel.options).some(function (o, i) { return o.value !== years[i]; })) {
      yearSel.innerHTML = years.map(function (y) {
        return '<option value="' + y + '">Year: ' + y + "</option>";
      }).join("");
    }
    yearSel.value = String(state.hf.year);
    var causes = {}, chains = {}, sectors = {};
    (DATA.sectors || []).forEach(function (c) { sectors[c] = 0; });
    state.hacks.filter(function (h) { return h.year === state.hf.year; }).forEach(function (h) {
      causes[h.classification] = (causes[h.classification] || 0) + 1;
      chains[h.chainText] = (chains[h.chainText] || 0) + 1;
      sectors[h.sector] = (sectors[h.sector] || 0) + 1;
    });
    var causeList = Object.keys(causes).sort();
    var chainList = Object.keys(chains).sort();
    var sectorList = Object.keys(sectors);
    if (sectorSel.getAttribute("data-year") !== String(state.hf.year)) {
      sectorSel.setAttribute("data-year", String(state.hf.year));
      sectorSel.innerHTML = '<option value="All">Sector: All</option>' + sectorList.map(function (c) {
        return '<option value="' + escHtml(c) + '">' + escHtml(c) + "</option>";
      }).join("");
      if (sectorList.indexOf(state.hf.sector) === -1) state.hf.sector = "All";
      sectorSel.value = state.hf.sector;
    }
    if (causeSel.getAttribute("data-year") !== String(state.hf.year)) {
      causeSel.setAttribute("data-year", String(state.hf.year));
      causeSel.innerHTML = '<option value="All">Cause: All</option>' + causeList.map(function (c) {
        return '<option value="' + escHtml(c) + '">' + escHtml(c) + "</option>";
      }).join("");
      if (causeList.indexOf(state.hf.cause) === -1) state.hf.cause = "All";
      causeSel.value = state.hf.cause;
    }
    if (chainSel.getAttribute("data-year") !== String(state.hf.year)) {
      chainSel.setAttribute("data-year", String(state.hf.year));
      chainSel.innerHTML = '<option value="All">Chain: All</option>' + chainList.map(function (c) {
        return '<option value="' + escHtml(c) + '">' + escHtml(c) + "</option>";
      }).join("");
      if (chainList.indexOf(state.hf.chain) === -1) state.hf.chain = "All";
      chainSel.value = state.hf.chain;
    }
  }

  function updateHacks() {
    var route = currentRoute();
    if (route.view !== "hacks") return;
    var body = document.getElementById("hacksBody");
    if (!body) return;
    populateFilters();

    var rows = filteredHacks();
    var totalLost = rows.reduce(function (sum, h) { return sum + h.amount; }, 0);
    var largest = rows.reduce(function (best, h) { return (!best || h.amount > best.amount) ? h : best; }, null);
    var auditKnown = rows.filter(function (h) { return auditInfo(h).status !== "unknown"; }).length;

    document.getElementById("kpiRow").innerHTML =
      '<div class="kpi"><div class="k-label">Total lost</div><div class="k-value">' + fmtUsd(totalLost) + '</div><div class="k-note">' + state.hf.year + " tracked window</div></div>" +
      '<div class="kpi"><div class="k-label">Incidents</div><div class="k-value">' + rows.length.toLocaleString() + '</div><div class="k-note">' + (auditKnown ? auditKnown + " with audit record" : "Audit records curated") + "</div></div>" +
      '<div class="kpi"><div class="k-label">Largest</div><div class="k-value">' + (largest ? fmtUsd(largest.amount) : "$0") + '</div><div class="k-note">' + (largest ? escHtml(largest.name) : "No incidents yet") + "</div></div>";

    var title = document.getElementById("chartTitle");
    var sub = document.getElementById("chartSub");
    if (title) {
      title.textContent = state.hf.metric === "cumulative" ? "Cumulative losses"
        : state.hf.metric === "monthly" ? "Monthly losses" : "Incidents over time";
    }
    if (sub) {
      sub.textContent = rows.length.toLocaleString() + " incidents in " + state.hf.year +
        (state.hf.sector !== "All" ? " · " + state.hf.sector : "") +
        (state.hf.cause !== "All" ? " · " + state.hf.cause : "") +
        (state.hf.chain !== "All" ? " · " + state.hf.chain : "");
    }

    renderChart(rows);

    var visible = rows.slice(0, state.hf.limit);
    var empty = document.getElementById("tableEmpty");
    if (!rows.length) {
      empty.hidden = false;
      empty.textContent = "No incidents are listed for " + state.hf.year + " yet. New verified entries will appear here as they are curated.";
      body.innerHTML = "";
    } else {
      empty.hidden = true;
      body.innerHTML = visible.map(function (h) {
        var info = auditInfo(h);
        var link = reportHref(h);
        return (
          '<tr data-hack-id="' + h.id + '">' +
            '<td class="col-project"><div class="h-name">' + escHtml(h.name) + '</div><div class="h-sub">' + formatDateMs(h.dateMs) + " &middot; " + escHtml(h.chainText) + "</div></td>" +
            '<td class="col-sector" data-label="Sector"><span class="badge">' + escHtml(h.sector) + "</span></td>" +
            '<td class="col-cause" data-label="Cause"><div><div class="h-cause">' + escHtml(h.classification) + '</div><div class="h-tech">' + escHtml(h.technique || "") + "</div></div></td>" +
            '<td class="col-audit" data-label="Audit"><div><span class="badge ' + info.status + '">' + escHtml(info.label) + "</span>" + (info.auditor ? '<div class="h-auditor">' + escHtml(info.auditor) + "</div>" : "") + "</div></td>" +
            '<td class="col-amount" data-label="Lost"><span class="h-amount">' + fmtUsd(h.amount) + "</span></td>" +
            '<td class="col-report" data-label="Report"><a class="report-link" href="' + escHtml(link.href) + '" target="_blank" rel="noopener">' + escHtml(link.label) + " " + ICONS.external + "</a></td>" +
          "</tr>"
        );
      }).join("");
    }
    var loadMore = document.getElementById("loadMore");
    if (loadMore) {
      loadMore.hidden = rows.length <= state.hf.limit;
      loadMore.textContent = "Show more (" + Math.min(50, Math.max(0, rows.length - state.hf.limit)) + ")";
    }
  }

  /* ---------- chart ---------- */
  function buildSeries(rows, metric, year) {
    var start = yearStartMs(year);
    var end = yearStartMs(year + 1);
    if (!rows.length) return [];
    if (metric === "cumulative") {
      var sorted = rows.slice().sort(function (a, b) { return a.dateMs - b.dateMs; });
      var points = [{ t: start, v: 0 }];
      var cum = 0;
      sorted.forEach(function (h) { cum += h.amount; points.push({ t: h.dateMs, v: cum }); });
      points.push({ t: end, v: cum });
      return points;
    }
    if (metric === "incidents") {
      var sorted2 = rows.slice().sort(function (a, b) { return a.dateMs - b.dateMs; });
      var pts = [{ t: start, v: 0 }];
      sorted2.forEach(function (h, i) { pts.push({ t: h.dateMs, v: i + 1 }); });
      pts.push({ t: end, v: sorted2.length });
      return pts;
    }
    var buckets = {};
    rows.forEach(function (h) {
      var d = new Date(h.dateMs + GMT1_OFFSET_MS());
      var key = d.getUTCFullYear() * 12 + d.getUTCMonth();
      buckets[key] = (buckets[key] || 0) + h.amount;
    });
    var points2 = [];
    for (var m = 0; m < 12; m++) {
      var k = year * 12 + m;
      points2.push({ t: Date.UTC(year, m, 1) - GMT1_OFFSET_MS(), v: buckets[k] || 0 });
    }
    return points2;
  }

  function niceMax(value) {
    if (!isFinite(value) || value <= 0) return 1;
    var mag = Math.pow(10, Math.floor(Math.log10(value)));
    var norm = value / mag;
    var nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
    return nice * mag;
  }

  function renderChart(rows) {
    var box = document.getElementById("chartBox");
    if (!box) return;
    var metric = state.hf.metric;
    var year = state.hf.year;
    var points = buildSeries(rows, metric, year);
    if (!points.length) {
      box.innerHTML = '<div class="table-empty">No hacks recorded for ' + year + ' yet. The chart will fill as incidents arrive.</div>';
      return;
    }
    var W = 800, H = 240, padL = 58, padR = 14, padT = 16, padB = 28;
    var plotW = W - padL - padR, plotH = H - padT - padB;
    var xMin = yearStartMs(year), xMax = yearStartMs(year + 1);
    var maxV = Math.max.apply(null, points.map(function (p) { return p.v; }));
    if (metric === "incidents") maxV = Math.max(4, maxV);
    var yMax = niceMax(maxV);

    function xOf(t) { return padL + ((t - xMin) / (xMax - xMin)) * plotW; }
    function yOf(v) { return padT + plotH - (v / yMax) * plotH; }

    var svg = '<svg class="chart-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Hack trend line chart">';
    for (var i = 0; i <= 4; i++) {
      var val = (yMax / 4) * i;
      var y = yOf(val);
      svg += '<line class="grid" x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '"/>';
      var label = metric === "incidents" ? String(Math.round(val)) : fmtUsdAxis(val);
      svg += '<text class="axis-text" x="' + (padL - 8) + '" y="' + (y + 3) + '" text-anchor="end">' + escHtml(label) + "</text>";
    }
    for (var j = 0; j < 5; j++) {
      var t = xMin + ((xMax - xMin) * j) / 4;
      var dt = new Date(t);
      var label2 = dt.toLocaleDateString("en-GB", { month: "short", year: "2-digit", timeZone: "UTC" });
      var anchor = j === 0 ? "start" : j === 4 ? "end" : "middle";
      svg += '<text class="axis-text" x="' + xOf(t) + '" y="' + (H - 8) + '" text-anchor="' + anchor + '">' + escHtml(label2) + "</text>";
    }
    var coords = points.map(function (p) { return { x: xOf(p.t), y: yOf(p.v), t: p.t, v: p.v }; });
    var d = coords.map(function (p, idx) { return (idx === 0 ? "M" : "L") + p.x.toFixed(1) + " " + p.y.toFixed(1); }).join(" ");
    var area = d + " L" + coords[coords.length - 1].x.toFixed(1) + " " + (padT + plotH) + " L" + coords[0].x.toFixed(1) + " " + (padT + plotH) + " Z";
    svg += '<path class="loss-area" d="' + area + '"/>';
    svg += '<path class="loss-line" d="' + d + '"/>';
    svg += '<circle class="dot" id="chartDot" r="4" cx="0" cy="0"/>';
    svg += "</svg>";
    box.innerHTML = svg + '<div class="chart-tip" id="chartTip"></div>';

    var svgEl = box.querySelector(".chart-svg");
    var dot = document.getElementById("chartDot");
    var tip = document.getElementById("chartTip");
    function onMove(e) {
      var rect = svgEl.getBoundingClientRect();
      if (!rect.width) return;
      var mx = ((e.clientX - rect.left) / rect.width) * W;
      var best = coords[0], bestDist = Infinity;
      coords.forEach(function (p) {
        var dist = Math.abs(p.x - mx);
        if (dist < bestDist) { bestDist = dist; best = p; }
      });
      dot.setAttribute("cx", best.x.toFixed(1));
      dot.setAttribute("cy", best.y.toFixed(1));
      dot.classList.add("show");
      tip.style.left = ((best.x / W) * 100).toFixed(2) + "%";
      tip.style.top = ((best.y / H) * 100).toFixed(2) + "%";
      tip.textContent = formatDateMs(best.t) + " · " + (metric === "incidents" ? Math.round(best.v).toLocaleString() + " incidents" : fmtUsd(best.v));
      tip.classList.add("show");
    }
    svgEl.addEventListener("mousemove", onMove);
    svgEl.addEventListener("mouseleave", function () {
      dot.classList.remove("show");
      tip.classList.remove("show");
    });
  }

  /* ---------- Wire list ---------- */
  var READ_KEY = "sage-updates-read-v1";

  function loadRead() {
    try {
      var raw = JSON.parse(localStorage.getItem(READ_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (e) { return []; }
  }

  function markRead(id) {
    var list = loadRead();
    if (list.indexOf(id) === -1) {
      list.push(id);
      try { localStorage.setItem(READ_KEY, JSON.stringify(list)); } catch (e) {}
    }
  }

  function wireSearchText(x) {
    return [
      x.title, x.summary, x.category, priorityInfo(x.priority).label,
      (x.sources || []).map(function (src) { return src.label || ""; }).join(" "),
      String(x.body || "").replace(/<[^>]+>/g, " ")
    ].join(" ").toLowerCase();
  }

  function filteredWireItems() {
    var items = (DATA.wire || []).slice().sort(compareWirePosts);
    var cats = ["All"].concat(DATA.wireCategories || []);
    var active = state.wireCat;
    if (cats.indexOf(active) === -1) active = "All";
    var prioritiesList = ["All", "critical", "important", "standard"];
    var activePriority = state.wirePriority;
    if (prioritiesList.indexOf(activePriority) === -1) activePriority = "All";
    var query = String(state.wireSearch || "").trim().toLowerCase();
    var tokens = query ? query.split(/\s+/) : [];
    return items.filter(function (x) {
      if (active !== "All" && x.category !== active) return false;
      if (activePriority !== "All" && priorityInfo(x.priority).key !== activePriority) return false;
      if (tokens.length) {
        var hay = wireSearchText(x);
        if (!tokens.every(function (t) { return hay.indexOf(t) !== -1; })) return false;
      }
      return true;
    });
  }

  function wireCardsHtml(shown, query) {
    var readList = loadRead();
    if (!shown.length) {
      return '<div class="wire-empty">' + (query ? "No posts match your search yet. Try another keyword." : "No posts match this filter yet. New updates will appear here.") + "</div>";
    }
    return '<div class="wire-cards">' + shown.map(function (x) {
      var source = (x.sources && x.sources[0] && x.sources[0].label) || x.source || "The Sage Updates";
      var pi = priorityInfo(x.priority);
      var wasRead = readList.indexOf(x.id) !== -1;
      return (
        '<a class="wire-card priority-' + pi.key + (wasRead ? " is-read" : "") + '" href="#/wire/' + encodeURIComponent(x.id) + '"' +
          (wasRead ? ' aria-label="' + escHtml(x.title) + ' (already read)"' : "") + '>' +
          '<div class="wire-card-top"><span class="wire-card-cat">' + escHtml(x.category) + "</span>" +
            '<span class="priority-badge ' + pi.key + '">' + pi.label + "</span>" +
            (wasRead ? '<span class="read-badge">' + ICONS.check + ' Read</span>' : "") +
          "</div>" +
          "<h2>" + escHtml(x.title) + "</h2>" +
          "<p>" + escHtml(x.summary) + "</p>" +
          '<div class="wire-card-foot">' +
            '<span class="wire-card-source">' + escHtml(source) + "</span>" +
            '<span class="wire-card-read">' + (wasRead ? "Read again " : "Read post ") + ICONS.arrowRight + "</span>" +
          "</div>" +
        "</a>"
      );
    }).join("") + "</div>";
  }

  function updateWireResults() {
    var query = String(state.wireSearch || "").trim();
    var shown = filteredWireItems();
    var results = document.getElementById("wireResults");
    if (results) results.innerHTML = wireCardsHtml(shown, query.toLowerCase());
    var status = document.getElementById("wireSearchStatus");
    if (status) {
      if (query) {
        status.textContent = shown.length + " post" + (shown.length === 1 ? "" : "s") + " match \"" + query + "\"";
        status.hidden = false;
      } else {
        status.textContent = "";
        status.hidden = true;
      }
    }
  }

  function syncPillIndicators() {
    app.querySelectorAll(".wire-filters, .priority-filters").forEach(function (container) {
      var active = container.querySelector(".pill.active");
      if (!active) return;
      var indicator = container.querySelector(".pill-indicator");
      var fresh = false;
      if (!indicator) {
        indicator = document.createElement("span");
        indicator.setAttribute("aria-hidden", "true");
        container.insertBefore(indicator, container.firstChild);
        fresh = true;
      }
      var cls = "pill-indicator";
      if (active.classList.contains("critical")) cls += " critical";
      else if (active.classList.contains("important")) cls += " important";
      if (indicator.classList.contains("ready")) cls += " ready";
      indicator.className = cls;
      indicator.style.width = active.offsetWidth + "px";
      indicator.style.height = active.offsetHeight + "px";
      indicator.style.transform = "translate(" + active.offsetLeft + "px," + active.offsetTop + "px)";
      if (fresh) {
        requestAnimationFrame(function () { indicator.classList.add("ready"); });
      } else {
        indicator.classList.add("ready");
      }
    });
  }

  function renderWire() {
    var cats = ["All"].concat(DATA.wireCategories || []);
    var active = state.wireCat;
    if (cats.indexOf(active) === -1) active = "All";
    var prioritiesList = ["All", "critical", "important", "standard"];
    var activePriority = state.wirePriority;
    if (prioritiesList.indexOf(activePriority) === -1) activePriority = "All";

    app.innerHTML =
      '<section class="page-hero">' +
        '<div class="page-hero-inner">' +
          "<h1>Signals, <em>not noise.</em></h1>" +
          '<p class="lead">Plain-English breakdowns of post-quantum updates, bug bounty stories, research, and the Web3 gists people miss.</p>' +
        "</div>" +
      "</section>" +
      '<div class="page-wrap">' +
        '<div class="wire-toolbar">' +
          '<input class="wire-search" id="wireSearch" type="search" placeholder="Search posts..." aria-label="Search Wire posts" aria-controls="wireResults" autocomplete="off" value="' + escHtml(state.wireSearch) + '">' +
          '<div class="wire-filter-scroll">' +
            '<div class="wire-filters" id="wireFilters">' +
              cats.map(function (c) {
                return '<button type="button" class="pill' + (c === active ? " active" : "") + '" data-cat="' + escHtml(c) + '">' + escHtml(c) + "</button>";
              }).join("") +
            "</div>" +
            '<span class="filter-divider" aria-hidden="true"></span>' +
            '<div class="priority-filters" id="priorityFilters" aria-label="Priority filter">' +
              '<span class="filter-inline-label">Priority</span>' +
              prioritiesList.map(function (pr) {
                var label = pr === "All" ? "All" : priorityInfo(pr).label.replace(" read", "");
                return '<button type="button" class="pill priority-pill ' + pr + (pr === activePriority ? " active" : "") + '" data-priority="' + pr + '">' + escHtml(label) + "</button>";
              }).join("") +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="wire-search-status" id="wireSearchStatus" aria-live="polite" hidden></div>' +
        '<div id="wireResults"></div>' +
      "</div>";

    var searchInput = document.getElementById("wireSearch");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.wireSearch = searchInput.value;
        updateWireResults();
      });
    }
    updateWireResults();
    syncPillIndicators();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncPillIndicators).catch(function () {});
    }

    app.querySelectorAll("[data-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.wireCat = btn.getAttribute("data-cat");
        app.querySelectorAll("[data-cat]").forEach(function (b) { b.classList.toggle("active", b === btn); });
        syncPillIndicators();
        updateWireResults();
      });
    });
    app.querySelectorAll("[data-priority]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.wirePriority = btn.getAttribute("data-priority");
        app.querySelectorAll("[data-priority]").forEach(function (b) { b.classList.toggle("active", b === btn); });
        syncPillIndicators();
        updateWireResults();
      });
    });
  }

  /* ---------- Wire post ---------- */
  var LIKE_KEY = "sage-updates-likes-v1";
  var LIKE_API = "https://abacus.jasoncameron.dev";
  var LIKE_NS = "sir-shaedy.github.io/sage-updates";

  function likeUrl(action, id) {
    return LIKE_API + "/" + action + "/" + LIKE_NS + "/" + encodeURIComponent(id);
  }

  function loadLikes() {
    try {
      var raw = JSON.parse(localStorage.getItem(LIKE_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (e) { return []; }
  }

  function saveLikes(list) {
    try { localStorage.setItem(LIKE_KEY, JSON.stringify(list)); } catch (e) {}
  }

  function renderWirePost(id) {
    var items = (DATA.wire || []).slice().sort(compareWirePosts);
    var idx = items.findIndex(function (x) { return x.id === id; });
    if (idx === -1) { location.hash = "#/wire"; return; }
    var p = items[idx];
    markRead(p.id);
    var prev = idx > 0 ? items[idx - 1] : null;
    var next = idx < items.length - 1 ? items[idx + 1] : null;

    var relatedPosts = (p.related || []).map(function (rid) {
      return items.find(function (x) { return x.id === rid; });
    }).filter(Boolean);
    var related = relatedPosts.length
      ? '<div class="wire-related"><h4>Related posts</h4><div class="wire-related-list">' +
          relatedPosts.map(function (r) {
            return '<a class="wire-related-card" href="#/wire/' + encodeURIComponent(r.id) + '">' +
              '<span class="wire-related-cat">' + escHtml(r.category) + '</span>' +
              '<span class="wire-related-title">' + escHtml(r.title) + '</span>' +
            '</a>';
          }).join("") +
        '</div></div>'
      : "";

    var sources = (p.sources || []).map(function (s) {
      var href = s.url;
      var label = s.label;
      var isSearch = false;
      if (!href) {
        href = "https://www.google.com/search?q=" + encodeURIComponent(s.label + " " + (p.title || ""));
        label = label + " (web search)";
        isSearch = true;
      }
      return '<a href="' + escHtml(href) + '" target="_blank" rel="noopener"' +
        (isSearch ? ' title="No direct link was saved; opens a web search"' : "") + ">" +
        escHtml(label) + " " + ICONS.external + "</a>";
    }).join("");

    app.innerHTML =
      '<div class="wire-post-shell">' +
        '<a class="wire-back" href="#/wire">' + ICONS.arrowLeft + " The Wire</a>" +
        '<article class="wire-post priority-' + priorityInfo(p.priority).key + '">' +
          '<header class="wire-post-head">' +
            '<div class="wire-post-meta"><span class="cat">' + escHtml(p.category) + "</span>" +
              '<span class="priority-badge ' + priorityInfo(p.priority).key + '">' + priorityInfo(p.priority).label + "</span>" +
              "<span>Uploaded " + formatDate(p.date) + "</span>" +
              (p.published && p.published !== p.date ? "<span>Originally posted " + formatDate(p.published) + "</span>" : "") +
            "</div>" +
            "<h1>" + escHtml(p.title) + "</h1>" +
          "</header>" +
          '<p class="wire-post-summary">' + escHtml(p.summary) + "</p>" +
          '<div class="md">' + p.body + "</div>" +
          '<div class="post-reactions">' +
            '<button class="like-btn" type="button" id="likeBtn" aria-pressed="false">' + ICONS.heart + ' <span class="like-label">Like this post</span><span class="like-count" id="likeCount"></span></button>' +
            '<button class="share-btn" type="button" id="shareBtn" aria-label="Share this post">' + ICONS.share + ' <span class="share-label">Share</span></button>' +
          "</div>" +
          related +
          (sources ? '<div class="wire-sources"><h4>Read more</h4>' + sources + "</div>" : "") +
          '<nav class="wire-post-nav" aria-label="More Wire posts">' +
            (prev
              ? '<a class="prev" href="#/wire/' + encodeURIComponent(prev.id) + '"><span class="pn-label">' + ICONS.arrowLeft + ' Newer</span><span class="pn-title">' + escHtml(prev.title) + "</span></a>"
              : '<a class="prev" href="#/wire"><span class="pn-label">' + ICONS.arrowLeft + ' The Wire</span><span class="pn-title">All posts</span></a>') +
            (next
              ? '<a class="next" href="#/wire/' + encodeURIComponent(next.id) + '"><span class="pn-label">Older ' + ICONS.arrowRight + '</span><span class="pn-title">' + escHtml(next.title) + "</span></a>"
              : '<a class="next" href="#/wire"><span class="pn-label">Back ' + ICONS.arrowRight + '</span><span class="pn-title">The Wire</span></a>') +
          "</nav>" +
        "</article>" +
      "</div>";

    var shareBtn = document.getElementById("shareBtn");
    if (shareBtn) {
      var shareLabel = shareBtn.querySelector(".share-label");
      var shareTimer = null;

      function showShared(text) {
        if (shareLabel) shareLabel.textContent = text;
        shareBtn.classList.add("copied");
        if (shareTimer) clearTimeout(shareTimer);
        shareTimer = setTimeout(function () {
          if (shareLabel) shareLabel.textContent = "Share";
          shareBtn.classList.remove("copied");
        }, 2200);
      }

      function fallbackCopy(text) {
        var area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.left = "-9999px";
        document.body.appendChild(area);
        area.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(area);
        showShared(ok ? "Link copied" : "Copy failed");
      }

      function copyShareLink(url) {
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(url).then(function () {
            showShared("Link copied");
          }).catch(function () {
            fallbackCopy(url);
          });
        } else {
          fallbackCopy(url);
        }
      }

      function sharePageUrl(id) {
        var shortLinks = window.SAGE_SHORT_LINKS || {};
        if (shortLinks[id]) return shortLinks[id];
        try {
          var url = new URL("share/" + encodeURIComponent(id) + "/", location.href);
          if (url.protocol === "http:" || url.protocol === "https:") return url.href;
        } catch (e) {}
        return location.origin + location.pathname + location.search + "#/wire/" + encodeURIComponent(id);
      }

      shareBtn.addEventListener("click", function () {
        copyShareLink(sharePageUrl(p.id));
      });
    }

    var likeBtn = document.getElementById("likeBtn");
    if (likeBtn) {
      var likes = loadLikes();
      var liked = likes.indexOf(p.id) !== -1;
      var liveCount = null;
      var likePending = false;
      var labelEl = likeBtn.querySelector(".like-label");
      var countEl = document.getElementById("likeCount");

      function paintLike() {
        likeBtn.classList.toggle("liked", liked);
        likeBtn.setAttribute("aria-pressed", liked ? "true" : "false");
        if (labelEl) labelEl.textContent = liked ? "Liked" : "Like this post";
        if (countEl) countEl.textContent = typeof liveCount === "number" ? " · " + liveCount : "";
      }

      function markLiked() {
        var list = loadLikes();
        if (list.indexOf(p.id) === -1) list.push(p.id);
        saveLikes(list);
        liked = true;
        paintLike();
      }

      paintLike();

      fetch(likeUrl("get", p.id), { cache: "no-store" })
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (data) {
          if (data && typeof data.value === "number") {
            liveCount = data.value;
            paintLike();
          }
        })
        .catch(function () {});

      likeBtn.addEventListener("click", function () {
        if (liked || likePending) return;
        likePending = true;
        likeBtn.disabled = true;
        fetch(likeUrl("hit", p.id), { cache: "no-store" })
          .then(function (res) { return res.ok ? res.json() : Promise.reject(new Error("HTTP " + res.status)); })
          .then(function (data) {
            if (data && typeof data.value === "number") liveCount = data.value;
            markLiked();
          })
          .catch(function () {
            markLiked();
          })
          .then(function () {
            likePending = false;
            likeBtn.disabled = false;
          });
      });
    }
  }

  /* ---------- reading progress + footer latest ---------- */
  function updateReadingProgress() {
    if (!readingProgress || !document.body.classList.contains("reading-active")) return;
    var root = document.documentElement;
    var max = root.scrollHeight - window.innerHeight;
    var progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    readingProgress.style.transform = "scaleX(" + progress.toFixed(4) + ")";
  }

  function initFooterLatest() {
    var link = document.getElementById("footerLatest");
    if (!link) return;
    var latest = (DATA.wire || []).slice().sort(compareWirePosts)[0];
    if (!latest) return;
    link.href = "#/wire/" + encodeURIComponent(latest.id);
    var title = document.getElementById("footerLatestTitle");
    var cat = document.getElementById("footerLatestCat");
    if (cat) cat.textContent = latest.category;
    if (title) title.textContent = latest.title;
  }

  /* ---------- router ---------- */
  function render() {
    closeModal();
    setMenu(false);
    var route = currentRoute();
    updateNav(route);
    if (route.view === "wirepost") renderWirePost(route.id);
    else if (route.view === "wire") renderWire();
    else renderHacks();
    document.body.classList.toggle("reading-active", route.view === "wirepost");
    app.removeAttribute("aria-busy");
    document.body.classList.remove("app-loading");
    if (siteFooter) siteFooter.hidden = false;
    window.scrollTo(0, 0);
    updateReadingProgress();
  }

  state.hacks = normalizeHacks(DATA.hacks || []);
  initTicker();
  initFooterLatest();
  window.addEventListener("hashchange", render);
  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", function () {
    syncNavIndicator();
    syncPillIndicators();
    updateReadingProgress();
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      syncNavIndicator();
      syncPillIndicators();
    }).catch(function () {});
  }
  render();
})();
