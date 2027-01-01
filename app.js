/* TenvyQ web — tanıtım ve interaktif deneme.  Saf JS, harici kütüphane yok. */
(function () {
  "use strict";

  /* ====== AYARLAR: kendi bağlantılarını buraya yaz ====== */
  var CONFIG = {
    downloadUrl: "",      // örn. "https://github.com/KULLANICI/syntaxa/releases/latest"
    virusTotalUrl: "",    // örn. "https://www.virustotal.com/gui/file/..."
    githubUrl: "",        // örn. "https://github.com/KULLANICI/syntaxa"
    // İndirme sayfasındaki bağlantılar (boş bırakılan "Yakında" görünür)
    downloads: { windows: "", macos: "", linux: "", android: "", ios: "" }
  };
  var PLATFORMS = [
    { id: "windows", name: "Windows", icon: "M3 5.5 11 4.4v7H3zm9-1.2L21 3v8.4h-9zM3 12.6h8v7l-8-1.1zm9 0h9V21l-9-1.3z" },
    { id: "macos", name: "macOS", icon: "M16.4 12.6c0-2.4 2-3.5 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.6.9s-1.9-.9-3.1-.8c-1.6 0-3.1.9-3.9 2.4-1.7 2.9-.4 7.2 1.2 9.5.8 1.2 1.7 2.4 2.9 2.4 1.2 0 1.6-.8 3-.8s1.8.8 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.2-.9-2.2-3.9zM14.1 5.6c.6-.8 1.1-1.8.9-2.9-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2.1-.5 2.8-1.3z" },
    { id: "linux", name: "Linux", icon: "M12 2C9.8 2 9 4 9 6c0 1.6-.3 2.6-1.4 4.4C6.4 12.3 5 14.5 5 17c0 1.6.8 2.4 1.8 2.8.7.3 1.3.9 1.7 1.7.3.6 1 .5 1.6.5h3.8c.6 0 1.3.1 1.6-.5.4-.8 1-1.4 1.7-1.7 1-.4 1.8-1.2 1.8-2.8 0-2.5-1.4-4.7-2.6-6.6C15.3 8.6 15 7.6 15 6c0-2-.8-4-3-4z" },
    { id: "android", name: "Android", icon: "M6 18c0 .6.4 1 1 1h1v3.5c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5V19h2v3.5c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5V19h1c.6 0 1-.4 1-1V8H6zM3.5 8C2.7 8 2 8.7 2 9.500v6c0 .8.7 1.500 1.500 1.500S5 16.300 5 15.500v-6C5 8.700 4.300 8 3.500 8zm17 0c-.8 0-1.500.7-1.500 1.500v6c0 .8.7 1.500 1.500 1.500s1.500-.7 1.500-1.500v-6c0-.8-.7-1.500-1.500-1.500zM15.500 2.200l1.100-1.500-.4-.3L15 1.900C14.100 1.400 13 1.200 12 1.200s-2.100.2-3 .7L7.800.4l-.4.300 1.100 1.500C6.800 3.200 6 4.900 6 7h12c0-2.100-.8-3.800-2.500-4.800zM9.500 5.500a.5.5 0 1 1 0-1 .5.5 0 0 1 0 1zm5 0a.5.5 0 1 1 0-1 .5.5 0 0 1 0 1z" },
    { id: "ios", name: "iOS / iPadOS", icon: "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm5 17.500a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM7.500 5v11h9V5z" }
  ];

  var COURSES = window.SYNTAXA_COURSES || [];
  var TQ = window.TQ, t = TQ.t;
  var EN = window.TENVYQ_LESSONS_EN || {};
  /* ders metni: İngilizce seçiliyse çeviri, yoksa Türkçe orijinal */
  var OUT = window.TENVYQ_OUT_EN || {};
  function outOf(l) {
    if (l.quizAnswer) return TQ.lang() === "tr" ? (l.quizAnswerTr || l.quizAnswer) : l.quizAnswer;
    return (TQ.lang() === "en" && OUT[l.id]) || l.expectedOutput;
  }
  var UEN = window.TENVYQ_UNITS_EN || {};
  function unitOf(l) { return TQ.lang() === "en" ? (UEN[l.unit] || l.unit) : l.unit; }
  function LT(l) { var e = TQ.lang() === "en" && EN[l.id]; return e ? { title: e.title, theory: e.theory, hint: e.hint } : { title: l.title, theory: l.theory, hint: l.hint }; }
  var KEY = "syntaxa_web_v1";
  var $ = function (id) { return document.getElementById(id); };
  var views = ["home", "download", "feedback", "admin", "test", "lessons", "q"];
  var FILE = { cpp: "main.cpp", csharp: "Program.cs", python: "main.py", javascript: "main.js", java: "Main.java", php: "index.php", html: "index.html", css: "style.css" };
  var BADGE = { cpp: "C++", csharp: "C#", python: "Py", javascript: "JS", java: "Jv", php: "PHP", html: "HT", css: "CS" };

  /* ====== Kayıt (localStorage) ====== */
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.done) return s; } catch (e) {}
    return { last: null, done: {} };
  }
  var state = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function course(code) { return COURSES.filter(function (c) { return c.code === code; })[0]; }
  function doneList(code) { return state.done[code] || (state.done[code] = []); }
  function totalDone() { return COURSES.reduce(function (n, c) { return n + doneList(c.code).length; }, 0); }
  function totalAll() { return COURSES.reduce(function (n, c) { return n + c.lessons.length; }, 0); }

  /* ====== XP · seri · günlük görev (yalnızca bu cihazda) ====== */
  var XP_PER = 10, XP_LEVEL = 150;
  function dayKey(d) { d = d || new Date(); var m = d.getMonth() + 1, x = d.getDate(); return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (x < 10 ? "0" : "") + x; }
  function markDay() { var k = dayKey(); state.days = state.days || {}; var o = state.days[k] || (state.days[k] = { n: 0 }); o.n++; save(); }
  function todayN() { return (state.days && state.days[dayKey()] && state.days[dayKey()].n) || 0; }
  function streak() {
    var days = state.days || {}, n = 0, d = new Date();
    if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);          // bugün henüz ders yoksa dünden say
    while (days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function pct(v, m) { return Math.max(0, Math.min(1, m ? v / m : 0)); }

  function toast(t) {
    var el = $("toast"); el.textContent = t; el.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove("show"); }, 2400);
  }
  var MP = "mascot/";
  var LPOSE = { python: "lang_python_snake_a", javascript: "code9_bulb_a", cpp: "lang_gear_a", csharp: "lang_puzzle_a",
                java: "lang_java_mug_a", php: "lang_globe_a", html: "code10_window_b", css: "lang_palette_a" };
  function mimg(name, cls) { return '<img class="' + cls + '" src="' + MP + name + '.png" alt="" width="96" height="96" decoding="async">'; }
  function say(pose, text, good) {
    var el = $("msg"); if (!el) return;
    el.className = "msg qmascot" + (good ? " good" : "");
    el.innerHTML = mimg(pose, "qm") + "<span>" + esc(text) + "</span>";
  }
  function railSay(pose, text) {
    var el = $("railMascot"); if (!el) return;
    el.innerHTML = mimg(pose, "rm") + '<div class="bubble" aria-live="polite">' + esc(text) + "</div>";
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function setBar(el, ratio) { el.style.setProperty("--p", Math.max(0, Math.min(1, ratio))); }

  /* ====== İndirme sayfası ====== */
  function detectPlatform() {
    var ua = navigator.userAgent || "";
    if (/android/i.test(ua)) return "android";
    if (/iphone|ipad|ipod/i.test(ua)) return "ios";
    if (/mac/i.test(ua)) return "macos";
    if (/linux|x11/i.test(ua)) return "linux";
    return "windows";
  }
  function renderDownload() {
    var mine = detectPlatform();
    $("dlGrid").innerHTML = PLATFORMS.map(function (p, i) {
      var url = (CONFIG.downloads || {})[p.id];
      var btn = url
        ? '<a class="btn btn-primary btn-sm" data-dl="' + p.id + '" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(t("dl.get")) + '</a>'
        : '<span class="btn btn-ghost btn-sm" aria-disabled="true">' + esc(t("dl.soon")) + '</span>';
      return '<div class="card dl' + (p.id === mine ? " mine" : "") + '" style="--i:' + i + '">' +
        (p.id === mine ? '<span class="chip">' + esc(t("dl.mine")) + '</span>' : "") +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p.icon + '"/></svg>' +
        "<h3>" + esc(p.name) + "</h3><small>" + esc(t("plat." + p.id)) + "</small>" + btn + "</div>";
    }).join("") +
      '<a class="card dl" style="--i:' + PLATFORMS.length + '" href="#/test"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 17.900A8 8 0 0 1 4.100 13H8c.1 2.300.7 4.500 1.700 6.300.4.200.9.400 1.300.6zM4.100 11A8 8 0 0 1 11 4.100C10 6 9.300 8.400 9.100 11zm5 2h5.800c-.2 3-1.300 5.600-2.900 7-1.600-1.400-2.700-4-2.900-7zm0-2c.2-3 1.300-5.600 2.900-7 1.600 1.400 2.700 4 2.900 7zm5.200 8.300c1-1.800 1.600-4 1.700-6.300h3.900a8 8 0 0 1-5.600 6.300zM16 11c-.1-2.600-.8-5-1.800-6.900A8 8 0 0 1 19.900 11z"/></svg><h3>' + esc(t("dl.web")) + '</h3><small>' + esc(t("dl.webs")) + '</small><span class="btn btn-ghost btn-sm">' + esc(t("dl.webb")) + '</span></a>';
  }

  /* ====== "Kaldığın yerden devam et" kartı ====== */
  function resumeCard() {
    var l = state.last; if (!l) return "";
    var c = course(l.lang); if (!c || !c.lessons[l.lesson]) return "";
    return '<a class="resume" href="#/q/' + l.lang + "/" + l.lesson + "/" + l.q + '">' +
      '<div><small>' + esc(t("resume.small")) + '</small><strong>' + esc(t("resume.item", { name: c.name, l: l.lesson + 1, q: l.q + 1 })) + '</strong></div>' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></a>';
  }

  /* ====== Ekranlar ====== */
  function renderHome() {
    $("resumeHome").innerHTML = resumeCard();
    $("popList").innerHTML = ["python", "javascript", "cpp"].map(function (code, i) {
      var c = course(code); if (!c) return ""; var d = doneList(code).length;
      return '<a class="pop c' + (i + 1) + '" href="#/l/' + code + '"><img src="./diller/' + code + '.png" alt="" loading="lazy"><b>' + esc(c.name) + "</b><small>" + esc(t("lang.card", { d: d, a: c.lessons.length })) + '</small><div class="bar"><i style="--p:' + (d / c.lessons.length) + '"></i></div></a>';
    }).join("");
    var py = course("python"), dn = doneList("python"), nxt = -1;
    var first = 0; if (py) { while (first < py.lessons.length && dn.indexOf(first) >= 0) first++; }
    var from = Math.max(0, first - 1), to = Math.min(py ? py.lessons.length : 0, from + 5);
    $("nextList").innerHTML = py ? py.lessons.map(function (l, i) {
      if (i < from || i >= to) { if (dn.indexOf(i) < 0 && nxt < 0) nxt = i; return ""; }
      var done = dn.indexOf(i) >= 0; if (!done && nxt < 0) nxt = i;
      var cls = done ? "done" : (i === nxt ? "" : "lock");
      var ic = done ? '<path d="M9 16.200 4.800 12l-1.400 1.400L9 19 21 7l-1.400-1.400z"/>' : (cls === "lock" ? '<path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5zm-3 8V7a3 3 0 0 1 6 0v3z"/>' : '<path d="M8 5v14l11-7z"/>');
      return '<a class="nrow ' + cls + '" href="#/q/python/' + i + '/0"><span class="pl"><svg viewBox="0 0 24 24" aria-hidden="true">' + ic + '</svg></span><span class="t">' + esc(LT(l).title) + "</span><small>" + (i + 1) + "/" + py.lessons.length + "</small></a>";
    }).join("") : "";
  }

  function renderTest() {
    $("resumeTest").innerHTML = resumeCard();
    var tot = totalDone(), a = totalAll();
    $("totalText").textContent = t("test.total", { d: tot, a: a });
    requestAnimationFrame(function () { setBar($("totalBar"), a ? tot / a : 0); });
    var q = ($("search") && $("search").value || "").trim().toLowerCase();
    var list = COURSES.filter(function (c) { return !q || c.name.toLowerCase().indexOf(q) >= 0 || c.code.indexOf(q) >= 0; });
    if (!list.length) { $("langGrid").innerHTML = '<p class="muted">' + esc(t("search.none")) + "</p>"; return; }
    var GR = [{ k: "web", codes: ["html", "css", "javascript", "php"] }, { k: "prog", codes: ["python", "java", "csharp", "cpp"] }], n = 0, out = "";
    function card(c, i) {
      var d = doneList(c.code).length, all = c.lessons.length, lab = d >= all ? t("lang.fin") : (d ? t("lang.cont") : t("lang.go"));
      return '<a class="card lang" style="--i:' + i + '" href="#/l/' + c.code + '">' +
        '<div class="badge"><img src="./diller/' + c.code + '.png" alt="' + esc(c.name) + '" loading="lazy"></div>' +
        '<div class="lt"><h3>' + esc(c.name) + "</h3><small>" + esc(t("lang.card", { d: d, a: all })) + '</small><div class="bar"><i style="--p:' + (all ? d / all : 0) + '"></i></div></div><span class="go">' + esc(lab) + "</span></a>";
    }
    GR.forEach(function (g) {
      var items = g.codes.map(function (k) { return list.filter(function (c) { return c.code === k; })[0]; }).filter(Boolean);
      if (!items.length) return;
      out += '<div class="grp"><h3>' + esc(t("grp." + g.k)) + "</h3><p>" + esc(t("grp." + g.k + "d")) + '</p></div><div class="lgrid">' + items.map(function (c) { return card(c, n++); }).join("") + "</div>";
    });
    var rest = list.filter(function (c) { return !GR.some(function (g) { return g.codes.indexOf(c.code) >= 0; }); });
    if (rest.length) out += '<div class="lgrid">' + rest.map(function (c) { return card(c, n++); }).join("") + "</div>";
    $("langGrid").innerHTML = out;
  }

  function renderLessons(code) {
    var c = course(code); if (!c) return go("#/test");
    $("langTitle").textContent = c.name;
    var lm = $("lessonsMascot"); if (lm) lm.src = MP + (LPOSE[code] || "scene_path_a") + ".png";
    var d = doneList(code).length;
    $("langProgText").textContent = t("les.prog", { d: d, a: c.lessons.length });
    requestAnimationFrame(function () { setBar($("langBar"), d / c.lessons.length); });
    var curL = c.lessons[Math.min((function () { var k = 0, dd = doneList(code); while (k < c.lessons.length && dd.indexOf(k) >= 0) k++; return k; })(), c.lessons.length - 1)];
    $("unitName").textContent = t("les.crumb") + " › " + c.name + (curL && curL.unit ? " › " + unitOf(curL) : "");
    var n = c.lessons.length, H = 150, dl = doneList(code), cur = 0;
    while (cur < n && dl.indexOf(cur) >= 0) cur++;
    var EX = 104, Y = [], ex = 0;
    c.lessons.forEach(function (l, i) { if (l.unit && (i === 0 || c.lessons[i - 1].unit !== l.unit)) ex += EX; Y.push(H * i + ex); });
    var total = H * n + ex;
    var pts = c.lessons.map(function (l, i) { return [50 + Math.round(24 * Math.sin(i * 1.15)), Y[i] + 56]; });
    var line = pts.map(function (p, i) { return (i ? "L" : "M") + p[0] + " " + p[1]; }).join(" ");
    var box = $("lessonList"); box.style.height = total + "px";
    box.innerHTML = '<svg viewBox="0 0 100 ' + total + '" preserveAspectRatio="none" aria-hidden="true"><path d="' + line + '"/></svg>' +
      c.lessons.map(function (l, i) {
        var ulab = (l.unit && (i === 0 || c.lessons[i - 1].unit !== l.unit)) ? '<div class="ulab" style="top:' + (Y[i] - 98) + 'px"><span>' + esc(unitOf(l)) + "</span></div>" : "";
        var done = dl.indexOf(i) >= 0, state = done ? "done" : i === cur ? "cur" : "lock";
        var lastU = !!(l.unit && (i === n - 1 || c.lessons[i + 1].unit !== l.unit));
        var TROPHY = '<svg viewBox="0 0 24 24"><path d="M7 3h10v2h3a1 1 0 0 1 1 1v1a5 5 0 0 1-4.200 4.900A5 5 0 0 1 13 14.900V17h3v2h1v2H7v-2h1v-2h3v-2.100a5 5 0 0 1-3.800-3A5 5 0 0 1 3 7V6a1 1 0 0 1 1-1h3zm0 4H5a3 3 0 0 0 2.100 2.900A9 9 0 0 1 7 8zm10 0v1.900A3 3 0 0 0 19 7z"/></svg>';
        var LOCK = '<svg viewBox="0 0 24 24"><path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5zm-3 8V7a3 3 0 0 1 6 0v3z"/></svg>';
        var inner = lastU ? TROPHY : state === "lock" ? LOCK : state === "done" ? "✓" : i + 1;
        var side = pts[i][0] < 50 ? "r" : "l";
        return ulab + '<a class="node ' + state + (lastU ? " trophy" : "") + '" style="left:' + pts[i][0] + "%;top:" + Y[i] + 'px;--i:' + i + '" href="#/q/' + code + "/" + i + '/0" data-lock="' + (state === "lock" ? 1 : 0) + '">' +
          '<span class="hx"><span class="dot">' + inner + "</span></span>" + (state === "cur" ? '<span class="pop ' + side + '"><strong>' + esc(LT(l).title) + "</strong><u>" + esc(t("les.start")) + "</u></span>" : "<em>" + esc(LT(l).title) + "</em>") + "</a>";
      }).join("");
    if (cur > 4) setTimeout(function () { var cn = box.querySelector(".node.cur"); if (cn && cn.scrollIntoView) cn.scrollIntoView({ block: "center" }); }, 80);
    Array.prototype.forEach.call(box.querySelectorAll(".node"), function (el) {
      el.addEventListener("click", function (ev) { if (el.getAttribute("data-lock") === "1") { ev.preventDefault(); toast(t("les.locked")); } });
    });
  }

  /* Çıktı tahmini şıkları: yanlışlar aynı dildeki diğer derslerin gerçek çıktılarından gelir */
  function options(c, li) {
    var right = outOf(c.lessons[li]);
    var wrong = [];
    var ql = c.lessons[li];
    if (ql.quizWrong) {
      var qw = (TQ.lang() === "tr" && ql.quizWrongTr) ? ql.quizWrongTr : ql.quizWrong;
      wrong = qw.filter(function (x, i) { return x !== right && qw.indexOf(x) === i; }).slice(0, 3);
      var all0 = wrong.concat([right]), sh0 = (li * 2 + 1) % all0.length;
      return all0.slice(sh0).concat(all0.slice(0, sh0));
    }
    for (var k = 1; k < c.lessons.length && wrong.length < 3; k++) {
      var o = outOf(c.lessons[(li + k) % c.lessons.length]);
      if (o !== right && wrong.indexOf(o) < 0) wrong.push(o);
    }
    var all = wrong.concat([right]);
    var shift = (li * 2 + 1) % all.length;
    return all.slice(shift).concat(all.slice(0, shift));
  }

  function toRegex(p) {
    var flags = "ms";
    if (p.indexOf("(?i)") === 0) { p = p.slice(4); flags += "i"; }
    try { return new RegExp(p, flags); } catch (e) { return null; }
  }
  function passes(l, code) {
    var bare = function (x) { return x.replace(/\s/g, ""); };
    if (bare(code) === bare(l.codeSnippet)) return true;
    return l.solutionPatterns.every(function (p) { var r = toRegex(p); return r ? r.test(code) : true; });
  }

  /* silik satır kaldıysa kod tamam sayılmaz */
  function complete(l, code) {
    function lines(s) { return s.split("\n").filter(function (x) { return x.trim(); }).length; }
    function chars(s) { return s.replace(/\s/g, "").length; }
    function count(s, re) { return (s.match(re) || []).length; }
    var ref = l.codeSnippet;
    return lines(code) >= lines(ref) && chars(code) >= chars(ref) * 0.85 &&
      [/\}/g, /\)/g, /<\/[a-z][a-z0-9]*>/gi].every(function (re) { return count(code, re) >= count(ref, re); });
  }

  function renderQ(code, li, qi) {
    if (window.TQStats) window.TQStats.trackOnce("lesson_open", code);
    var c = course(code), l = c && c.lessons[li];
    if (!l) return go("#/test");
    qi = qi === 1 ? 1 : 0;
    state.last = { lang: code, lesson: li, q: qi }; save();
    $("qBack").href = "#/l/" + code;
    $("qLang").textContent = c.name;
    $("qStep").textContent = t("q.step", { l: li + 1, q: qi + 1 });
    var lt = LT(l);
    $("qTitle").textContent = lt.title;
    requestAnimationFrame(function () { setBar($("qBar"), qi === 0 ? 0.15 : 0.6); });
    $("qTheory").innerHTML = "<p>" + esc(lt.theory) + '</p><div class="hint"><b>' + esc(t("q.hint")) + "</b> " + esc(lt.hint) + "</div>";
    var body = $("qBody");
    if (qi === 0) questionChoice(body, c, li, l, code); else questionCode(body, c, li, l, code);
  }

  function questionChoice(body, c, li, l, code) {
    var isWeb = code === "html" || code === "css";
    var opts = options(c, li);
    body.innerHTML = "<h3>" + esc(isWeb ? t("q.chooseWeb") : t("q.choose")) + '</h3>' +
      '<div class="code"><div class="codebar"><i></i><i></i><i></i><span>' + (FILE[code] || "") + '</span></div><pre style="margin:0;padding:14px 16px;font:14px/1.6 var(--mono);overflow:auto;color:var(--text)">' + esc(l.codeSnippet) + "</pre></div>" +
      '<div class="opts">' + opts.map(function (o, i) { return '<button type="button" class="opt" data-i="' + i + '">' + esc(o) + "</button>"; }).join("") + '</div><div class="msg" id="msg"></div>';
    Array.prototype.forEach.call(body.querySelectorAll(".opt"), function (b) {
      b.addEventListener("click", function () {
        var ok = opts[+b.dataset.i] === outOf(l);
        if (ok) {
          b.classList.add("ok");
          say("prog_thumbs_up_a", t("q.right"), true);
          setBar($("qBar"), 0.5);
          setTimeout(function () { go("#/q/" + code + "/" + li + "/1"); }, 900);
        } else {
          b.classList.remove("bad"); void b.offsetWidth; b.classList.add("bad");
          say("code10_magnifier_b", t("q.retry"), false);
        }
      });
    });
  }

  function questionCode(body, c, li, l, code) {
    var last = li >= c.lessons.length - 1;
    body.innerHTML = "<h3>" + esc(t("q.write")) + "</h3><p class=\"muted\">" + esc(t("q.writeSub")) + "</p>" +
      '<div class="code" id="codeBox"><div class="codebar"><i></i><i></i><i></i><span>' + (FILE[code] || "") + '</span></div>' +
      '<div class="editor"><pre id="ghost" aria-hidden="true"></pre><textarea id="ta" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="' + esc(t("q.editor")) + '"></textarea></div></div>' +
      '<div class="btns"><button class="btn btn-primary" type="button" id="check">' + esc(t("q.check")) + '</button>' +
      '<button class="btn btn-ghost" type="button" id="sol" hidden>' + esc(t("q.solution")) + '</button></div>' +
      '<div class="msg" id="msg"></div><div class="term" id="term"><b>$</b> </div>' +
      '<div class="btns" id="nextRow" hidden></div>';
    var ta = $("ta"), ghost = $("ghost"), fails = 0;
    function paint() {
      var typed = ta.value, rest = l.codeSnippet.slice(Math.min(typed.length, l.codeSnippet.length));
      ghost.innerHTML = '<span class="typed">' + esc(typed) + '</span><span class="rest">' + esc(rest) + "</span>​";
      ghost.scrollTop = ta.scrollTop; ghost.scrollLeft = ta.scrollLeft;
    }
    ta.addEventListener("input", paint);
    ta.addEventListener("scroll", function () { ghost.scrollTop = ta.scrollTop; ghost.scrollLeft = ta.scrollLeft; });
    ta.addEventListener("keydown", function (e) {
      if (e.key === "Tab") { e.preventDefault(); var s = ta.selectionStart; ta.setRangeText("    ", s, ta.selectionEnd, "end"); paint(); }
    });
    paint();
    ta.focus({ preventScroll: true });
    $("sol").addEventListener("click", function () { ta.value = l.codeSnippet; paint(); });
    $("check").addEventListener("click", function () {
      var box = $("codeBox");
      if (passes(l, ta.value) && complete(l, ta.value)) {
        box.classList.remove("glow"); void box.offsetWidth; box.classList.add("glow");
        say(last ? "prog_trophy_a" : "prog_confetti_a", t("q.great"), true);
        $("term").innerHTML = "<b>$</b> " + esc(l.expectedOutput);
        setBar($("qBar"), 1);
        var d = doneList(code); if (d.indexOf(li) < 0) { d.push(li); markDay(); if (window.TQStats) window.TQStats.track("lesson_done", code); }
        state.last = { lang: code, lesson: Math.min(li + 1, c.lessons.length - 1), q: 0 }; save();
        var row = $("nextRow"); row.hidden = false;
        row.innerHTML = last
          ? '<a class="btn btn-primary" href="#/l/' + code + '">' + esc(t("q.backLessons")) + '</a><a class="btn btn-ghost" href="#/test">' + esc(t("q.otherLang")) + '</a>'
          : '<a class="btn btn-primary" href="#/q/' + code + "/" + (li + 1) + '/0">' + esc(t("q.next")) + '</a><a class="btn btn-ghost" href="#/l/' + code + '">' + esc(t("q.list")) + '</a>';
        $("check").disabled = true;
      } else {
        fails++;
        box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake");
        say("code10_magnifier_b", t(passes(l, ta.value) ? "q.missing" : "q.notYet"), false);
        if (fails >= 2) $("sol").hidden = false;
      }
    });
  }

  /* ====== Yönlendirme (hash) — yenileyince 404 olmaz ====== */
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  function show(name, keep) {
    views.forEach(function (v) {
      var el = $("view-" + v);
      if (v === name) { el.hidden = false; if (!keep) { el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; } }
      else el.hidden = true;
    });
    if (!keep) window.scrollTo(0, 0);
    document.body.setAttribute("data-view", name);
    var nav = { home: "home", test: "learn", lessons: "learn", q: "learn", download: "download", feedback: "feedback", admin: "feedback" }[name];
    Array.prototype.forEach.call(document.querySelectorAll(".menu a[data-nav]"), function (m) { m.classList.toggle("on", m.getAttribute("data-nav") === nav); });
  }
  var QUICK = [
    ['name = "Ada"\nprint("Hello, " + name + "!")', "Hello, Ada!", "Hello, name!", "Hello, + name!", "name"],
    ['print(2 + 3 * 4)', "14", "20", "24", "2 + 3 * 4"],
    ['print("2" + "3")', "23", "5", "2 3", "6"],
    ['x = 10\nx = x - 4\nprint(x)', "6", "10", "14", "x"],
    ['print(len("kod"))', "3", "4", "kod", "1"],
    ['print("ha" * 3)', "hahaha", "ha3", "ha ha ha", "ha*3"],
    ['nums = [4, 8, 15]\nprint(nums[1])', "8", "4", "15", "1"],
    ['print(7 // 2)', "3", "3.5", "4", "1"],
    ['print(7 % 2)', "1", "3", "0", "3.5"],
    ['for i in range(3):\n    print(i, end="")', "012", "123", "0123", "3"],
    ['age = 20\nif age >= 18:\n    print("A")\nelse:\n    print("B")', "A", "B", "AB", "20"],
    ['word = "Python"\nprint(word[0])', "P", "y", "n", "Python"],
    ['print(10 > 3)', "True", "False", "10", "3"],
    ['a = [1, 2]\na.append(3)\nprint(len(a))', "3", "2", "6", "1"],
    ['def twice(n):\n    return n * 2\nprint(twice(6))', "12", "6", "8", "66"],
    ['console.log(5 + "5");', "55", "10", "5 5", "undefined"],
    ['let a = [1, 2, 3];\nconsole.log(a.length);', "3", "2", "1", "6"],
    ['console.log(typeof "hi");', "string", "text", "hi", "char"],
    ['let n = 4;\nn++;\nconsole.log(n);', "5", "4", "6", "n"],
    ['console.log("abc".toUpperCase());', "ABC", "abc", "Abc", "toUpperCase"]
  ];
  var quickI = Math.floor(Math.random() * QUICK.length);
  function renderQuick() {
    var q = QUICK[quickI], right = q[1];
    var ops = q.slice(1), sh = (quickI * 3 + 1) % 4; ops = ops.slice(sh).concat(ops.slice(0, sh));
    $("railQuick").innerHTML = "<h3>" + esc(t("quick.t")) + '</h3><p class="muted small">' + esc(t("quick.q")) + '</p><pre class="qq">' + esc(q[0]) + "</pre>" +
      ops.map(function (o) { return '<button type="button" class="qo" data-v="' + esc(o) + '"><i></i><span>' + esc(o) + "</span></button>"; }).join("") + '<div class="qmsg" aria-live="polite"></div>' +
      '<button type="button" class="btn btn-ghost qnext">' + esc(t("quick.next")) + "</button>";
    $("railQuick").querySelector(".qnext").addEventListener("click", function () { quickI = (quickI + 1) % QUICK.length; renderQuick(); });
    Array.prototype.forEach.call($("railQuick").querySelectorAll(".qo"), function (b) {
      b.addEventListener("click", function () {
        var ok = b.getAttribute("data-v") === right;
        Array.prototype.forEach.call($("railQuick").querySelectorAll(".qo"), function (x) { x.classList.remove("ok", "no"); });
        b.classList.add(ok ? "ok" : "no");
        $("railQuick").querySelector(".qmsg").textContent = t(ok ? "quick.ok" : "quick.bad");
        railSay(ok ? "prog_thumbs_up_a" : "code10_magnifier_b", t(ok ? "quick.ok" : "quick.bad"));
      });
    });
  }
  function renderRail() {
    var tot = totalDone(), a = totalAll(), xp = tot * XP_PER, lv = Math.floor(xp / XP_LEVEL) + 1, into = xp % XP_LEVEL;
    var tn = todayN(), txp = tn * XP_PER, sk = streak();
    renderQuick();
    $("railStats").innerHTML =
      '<span class="st" title="' + esc(t("rail.streak")) + '"><i class="ic fire"></i><b>' + sk + '</b></span>' +
      '<span class="st" title="' + esc(t("rail.xp")) + '"><i class="ic bolt"></i><b>' + xp + '</b></span>' +
      '<span class="st lvl" title="' + esc(t("rail.level", { n: lv })) + '"><i class="ic star"></i><b>' + lv + '</b></span>';
    $("railLevel").innerHTML = '<div class="lvrow"><b>' + esc(t("rail.level", { n: lv })) + '</b><small>' + esc(t("rail.next", { x: XP_LEVEL - into })) + '</small></div>' +
      '<div class="bar"><i style="--p:' + pct(into, XP_LEVEL) + '"></i></div>';
    function mis(label, v, m) { var ok = v >= m; return '<div class="mis' + (ok ? " ok" : "") + '"><span>' + esc(label) + '</span><em>' + Math.min(v, m) + "/" + m + '</em><div class="bar"><i style="--p:' + pct(v, m) + '"></i></div></div>'; }
    $("railMissions").innerHTML = "<h3>" + esc(t("mis.t")) + "</h3>" + mis(t("mis.1"), tn, 1) + mis(t("mis.2"), txp, 50) + (tn >= 1 && txp >= 50 ? '<p class="misdone">' + esc(t("mis.done")) + "</p>" : "");
    $("railProgress").innerHTML = "<h3>" + esc(t("rail.prog")) + '</h3><div class="tiles"><div class="tile"><small>' + esc(t("rail.done")) + "</small><b>" + tot + '</b></div><div class="tile"><small>' + esc(t("rail.left")) + "</small><b>" + (a - tot) + "</b></div></div>" +
      '<div class="bar"><i style="--p:' + (a ? tot / a : 0) + '"></i></div><p>' + esc(tot ? t("les.prog", { d: tot, a: a }) : t("rail.none")) + "</p><p class=\"muted small warnp\">" + esc(t("rail.warn")) + "</p>" + resumeCard();
  }
  function route(keep) {
    keep = keep === true;
    var h = location.hash.replace(/^#\/?/, ""), p = h.split("/");
    if (p[0] === "indir") { show("download", keep); renderDownload(); }
    else if (p[0] === "geri-bildirim") show("feedback", keep);
    else if (p[0] === "yonetim") show("admin", keep);
    else if (p[0] === "test") { show("test", keep); renderTest(); }
    else if (p[0] === "l" && p[1]) { show("lessons", keep); renderLessons(p[1]); }
    else if (p[0] === "q" && p[1]) { show("q", keep); renderQ(p[1], parseInt(p[2], 10) || 0, parseInt(p[3], 10) || 0); }
    else { show("home", keep); renderHome(); }
    var tk = p[0] === "indir" ? "title.download" : p[0] === "geri-bildirim" ? "title.feedback" : p[0] === "yonetim" ? "title.admin" : p[0] === "test" ? "title.test" : "meta.title";
    document.title = t(tk);
    try { var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute("content", t("meta.desc")); } catch (e) {}
    renderRail();
  }
  try { history.scrollRestoration = "manual"; } catch (e) {}
  window.addEventListener("hashchange", function () { route(); });

  $("resetBtn").addEventListener("click", function () {
    if (!confirm(t("test.confirm"))) return;
    state = { last: null, done: {} }; save(); renderTest(); toast(t("test.cleared"));
  });

  /* ekran görüntüsü büyütme */
  (function () {
    var box = $("lightbox"), img = $("lbImg");
    function close() { box.hidden = true; img.removeAttribute("src"); document.body.style.overflow = ""; }
    Array.prototype.forEach.call(document.querySelectorAll(".shot"), function (b) {
      b.addEventListener("click", function () {
        img.src = b.getAttribute("data-src"); img.alt = b.querySelector("img").alt; $("lbCap").textContent = t(b.getAttribute("data-capkey"));
        box.hidden = false; document.body.style.overflow = "hidden"; $("lbClose").focus();
      });
    });
    box.addEventListener("click", function (e) { if (e.target !== img) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) close(); });
  })();
  /* dil değişince açık ekranı yeniden çiz; yazılmakta olan kod kaybolmasın */
  TQ.onLang(function () {
    var ta = $("ta"), typed = ta ? ta.value : null;
    route(true);
    if (typed != null && $("ta")) { $("ta").value = typed; $("ta").dispatchEvent(new Event("input")); }
  });
  $("search").addEventListener("input", function () {
    if (location.hash.indexOf("#/test") !== 0) location.hash = "#/test"; else renderTest();
  });
  TQ.init();
  window.SyntaxaFB.initForm(); window.SyntaxaFB.initAdmin();
  route();
})();
