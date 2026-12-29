/* TenvyQ isimsiz sayaçlar: ad, e-posta, çerez YOK. IP adresi saklanmaz; yalnızca tuzlanmış tek yönlü özeti (hash) tutulur, tekil ziyaretçi sayısı için.
   Supabase bağlı değilse yalnızca bu tarayıcıda (demo) sayılır. */
(function () {
  "use strict";
  var DEMO = "tenvyq_stats_demo", VID = "tenvyq_vid";
  var S = function () { return window.TQ_SUPA || {}; };
  function auth(k) { return /^eyJ/.test(k) ? { Authorization: "Bearer " + k } : {}; }  // yeni sb_publishable anahtarı JWT değildir
  var live = function () { return !!(S().supabaseUrl && S().anonKey); };
  function ls(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function vid() {
    var v = ls(VID, null);
    if (!v) { v = Math.random().toString(36).slice(2, 10) + Date.now().toString(36); lsSet(VID, v); }
    return v;
  }
  function siteLang() { return window.TQ && window.TQ.lang ? window.TQ.lang() : "tr"; }
  function isBot() { return /bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent); }

  function track(kind, lang, extra) {
    if (isBot()) return;
    var ev = { kind: kind, visitor: vid(), lang: lang || (kind === "visit" ? siteLang() : null), extra: extra || null };
    if (!live()) {
      var a = ls(DEMO, []); ev.created_at = new Date().toISOString(); a.push(ev);
      lsSet(DEMO, a.slice(-3000)); return;
    }
    try {
      fetch(S().supabaseUrl + "/rest/v1/events", {
        method: "POST", keepalive: true,
        headers: { apikey: S().anonKey, ...auth(S().anonKey), "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify(ev)
      }).catch(function () {});
    } catch (e) {}
  }
  function trackOnce(kind, lang) {          // aynı sekmede aynı olayı tekrar sayma
    var k = "tq_once_" + kind + "_" + (lang || "");
    try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, "1"); } catch (e) {}
    track(kind, lang);
  }

  async function getStats() {
    if (live()) {
      var r = await fetch(S().supabaseUrl + "/rest/v1/rpc/stats", {
        method: "POST", headers: { apikey: S().anonKey, ...auth(S().anonKey), "Content-Type": "application/json" }, body: "{}"
      });
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    }
    var a = ls(DEMO, []), tot = {}, uq = {}, days = {}, langs = {}, dl = {};
    a.forEach(function (e) {
      tot[e.kind] = (tot[e.kind] || 0) + 1;
      (uq[e.kind] = uq[e.kind] || {})[e.visitor] = 1;
      var d = e.created_at.slice(0, 10), key = d + "|" + e.kind;
      var o = days[key] || (days[key] = { d: d, kind: e.kind, c: 0, u: {} }); o.c++; o.u[e.visitor] = 1;
      if (e.kind === "lesson_done" && e.lang) langs[e.lang] = (langs[e.lang] || 0) + 1;
      if (e.kind === "download" && e.extra) dl[e.extra] = (dl[e.extra] || 0) + 1;
    });
    var u2 = {}; Object.keys(uq).forEach(function (k) { u2[k] = Object.keys(uq[k]).length; });
    return { totals: tot, uniq: u2, days: Object.keys(days).map(function (k) { var o = days[k]; return { d: o.d, kind: o.kind, c: o.c, u: Object.keys(o.u).length }; }), langs: langs, dl: dl };
  }

  var L = {
    tr: { title: "Site istatistikleri", demo: "Demo: Supabase bağlı değil, yalnızca bu tarayıcıdaki sayaçlar.", visitors: "Tekil ziyaretçi", visits: "Toplam ziyaret", today: "Bugün", week: "Son 7 gün", testers: "Test eden kişi", started: "Ders açan", done: "Tamamlanan ders", dl: "İndirme tıklaması", inst: "Uygulama olarak yükleyen", fb: "Geri bildirim", chart: "Günlük ziyaret (son 14 gün)", perLang: "Dile göre tamamlanan ders", perDl: "Platforma göre indirme", none: "Henüz veri yok.", err: "İstatistik alınamadı.", note: "Tekil ziyaretçi = farklı IP adresi. Aynı IP'den gelenler bir kez sayılır (aynı evdeki cihazlar tek sayılabilir). Demo modunda tarayıcıya göre sayılır." },
    en: { title: "Site statistics", demo: "Demo: Supabase not connected, counters from this browser only.", visitors: "Unique visitors", visits: "Total visits", today: "Today", week: "Last 7 days", testers: "People who tried a lesson", started: "Opened a lesson", done: "Lessons completed", dl: "Download clicks", inst: "Installed as app", fb: "Feedback sent", chart: "Daily visits (last 14 days)", perLang: "Completed lessons by language", perDl: "Downloads by platform", none: "No data yet.", err: "Could not load stats.", note: "A unique visitor = a different IP address. Visitors from the same IP count once (devices in one home may count as one). Demo mode counts per browser." }
  };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ymd(dt) { var z = new Date(dt.getTime() - dt.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); }

  async function renderAdmin(box) {
    var T = L[siteLang() === "en" ? "en" : "tr"];
    box.innerHTML = '<p class="muted">…</p>';
    var st;
    try { st = await getStats(); } catch (e) { box.innerHTML = '<p class="msg bad">' + T.err + "</p>"; return; }
    var tot = st.totals || {}, uq = st.uniq || {}, days = st.days || [];
    var today = ymd(new Date()), wk = ymd(new Date(Date.now() - 6 * 864e5));
    function sum(kind, from) { return days.filter(function (x) { return x.kind === kind && x.d >= from; }).reduce(function (a, x) { return a + x.c; }, 0); }
    var cards = [
      [T.visitors, uq.visit || 0], [T.visits, tot.visit || 0], [T.today, sum("visit", today)], [T.week, sum("visit", wk)],
      [T.testers, uq.lesson_open || 0], [T.started, tot.lesson_open || 0], [T.done, tot.lesson_done || 0], [T.dl, tot.download || 0],
      [T.inst, tot.install || 0], [T.fb, tot.feedback || 0]
    ];
    var h = '<h3 class="stTitle">' + T.title + "</h3>" + (live() ? "" : '<p class="muted small">' + T.demo + "</p>") +
      '<div class="stGrid">' + cards.map(function (c) { return '<div class="stCard"><small>' + esc(c[0]) + "</small><b>" + esc(c[1]) + "</b></div>"; }).join("") + "</div>";
    // 14 günlük çubuk grafik
    var series = [], max = 1;
    for (var i = 13; i >= 0; i--) {
      var d = ymd(new Date(Date.now() - i * 864e5)), v = days.filter(function (x) { return x.kind === "visit" && x.d === d; }).reduce(function (a, x) { return a + x.c; }, 0);
      series.push([d, v]); if (v > max) max = v;
    }
    h += '<div class="stBox"><small>' + T.chart + '</small><div class="stBars">' + series.map(function (s) {
      return '<div class="stBar" title="' + s[0] + ": " + s[1] + '"><i style="height:' + Math.round(s[1] / max * 100) + '%"></i><span>' + s[0].slice(8) + "</span></div>";
    }).join("") + "</div></div>";
    function list(title, obj) {
      var ks = Object.keys(obj || {}).sort(function (a, b) { return obj[b] - obj[a]; });
      if (!ks.length) return '<div class="stBox"><small>' + title + '</small><p class="muted small">' + T.none + "</p></div>";
      var m = obj[ks[0]];
      return '<div class="stBox"><small>' + title + "</small>" + ks.map(function (k) {
        return '<div class="stRow"><span>' + esc(k) + '</span><div><i style="width:' + Math.round(obj[k] / m * 100) + '%"></i></div><b>' + obj[k] + "</b></div>";
      }).join("") + "</div>";
    }
    h += list(T.perLang, st.langs) + list(T.perDl, st.dl) + '<p class="muted small">' + T.note + "</p>";
    box.innerHTML = h;
  }

  // olaylar
  trackOnce("visit");
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-dl]"); if (a) track("download", null, a.getAttribute("data-dl"));
  });
  window.addEventListener("appinstalled", function () { track("install"); });
  window.TQStats = { track: track, trackOnce: trackOnce, renderAdmin: renderAdmin };
})();
