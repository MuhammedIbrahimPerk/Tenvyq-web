/* TenvyQ web — "Destek ol" düğmesi ve sponsor alanı. Bağlantı boşsa ilgili parça görünmez.
   DESTEK: Buy Me a Coffee / Patreon / GitHub Sponsors vb. sayfanın tam adresi. SPONSOR: e-posta adresi. */
(function () {
  "use strict";
  var CFG = { supportUrl: "https://buymeacoffee.com/tenvyq", sponsorMail: "" };
  window.TQ_SUPPORT = CFG.supportUrl;
  var S = {
    tr: { btn: "☕ Destek ol", t: "TenvyQ'yu ücretsiz tutmama yardım et", p: "Reklamsız, ücretsiz bir proje. Küçük bir destek yeni dersleri ve dilleri getirir.", sp: "Sponsor ol", spT: "Bu alanda yer almak ister misin?", spP: "Kodlama kursları, araçlar ve markalar için sponsor yeri.", subj: "TenvyQ sponsorluk" },
    en: { btn: "☕ Support us", t: "Help keep TenvyQ free", p: "A free project. A small tip brings new lessons and languages.", sp: "Become a sponsor", spT: "Want to be featured here?", spP: "Sponsor spot for coding courses, tools and brands.", subj: "TenvyQ sponsorship" }
  };
  function L() { var l = (window.TQ && window.TQ.lang && window.TQ.lang()) || "tr"; return S[l] || S.tr; }
  function ext(a) { a.target = "_blank"; a.rel = "noopener noreferrer sponsored"; }
  var rail, foot, spon;
  function fill() {
    var s = L();
    if (rail) { rail.querySelector("h3").textContent = s.t; rail.querySelector("p").textContent = s.p; rail.querySelector("a").textContent = s.btn; }
    if (foot) { foot.textContent = s.btn; }
    if (spon) { spon.querySelector("b").textContent = s.spT; spon.querySelector("span").textContent = s.spP; spon.querySelector("a").textContent = s.sp; spon.querySelector("a").href = "mailto:" + CFG.sponsorMail + "?subject=" + encodeURIComponent(s.subj); }
  }
  function init() {
    var f = document.querySelector(".foot");
    if (CFG.supportUrl) {
      var r = document.querySelector(".rail");
      if (r) { rail = document.createElement("section"); rail.className = "rc railmini supCard"; rail.innerHTML = '<h3></h3><p></p><a class="btn"></a>'; var a = rail.querySelector("a"); a.href = CFG.supportUrl; ext(a); r.insertBefore(rail, document.getElementById("railProgress") || null); }
      if (f) { foot = document.createElement("a"); foot.className = "supFoot"; foot.href = CFG.supportUrl; ext(foot); f.appendChild(document.createElement("br")); f.appendChild(foot); }
    }
    if (CFG.sponsorMail && f && f.parentNode) {
      spon = document.createElement("div"); spon.className = "sponsor";
      spon.innerHTML = '<div><b></b><span></span></div><a class="btn ghost"></a>';
      f.parentNode.insertBefore(spon, f);
    }
    fill();
    if (window.TQ && window.TQ.onLang) window.TQ.onLang(fill);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
