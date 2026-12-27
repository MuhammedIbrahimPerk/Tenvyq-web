/* TenvyQ web — küçük reklam bannerı (Google AdSense). Kapalı gelir; alan adı onaylanınca açılır.
   AÇMAK İÇİN: enabled:true yap, client ve slot değerlerini AdSense panelinden yaz. */
(function () {
  "use strict";
  var ADS = { enabled: false, client: "ca-pub-XXXXXXXXXXXXXXXX", slot: "XXXXXXXXXX" };
  if (!ADS.enabled) return;
  var LS = "tenvyq_adconsent", loaded = false;
  var S = {
    tr: { ask: "Siteyi ücretsiz tutmak için küçük bir reklam gösteriyoruz. Reklam ağı çerez kullanabilir.", yes: "Kabul et", no: "Reddet", lab: "Reklam", note: "Reklamlar yalnızca onay verirsen gösterilir." },
    en: { ask: "We show a small ad to keep the site free. The ad network may use cookies.", yes: "Accept", no: "Decline", lab: "Ad", note: "Ads are shown only if you accept." }
  };
  function L() { var l = (window.TQ && window.TQ.lang && window.TQ.lang()) || "tr"; return S[l] || S.tr; }
  function consent() { try { return localStorage.getItem(LS); } catch (e) { return null; } }
  function setConsent(v) { try { localStorage.setItem(LS, v); } catch (e) {} }
  function okRoute() {
    var p = location.hash.replace(/^#\/?/, "").split("/")[0];
    return p === "" || p === "indir" || p === "l";   // ana sayfa, indir, ders listesi. Soru ve yönetim ekranlarında yok.
  }
  function loadScript() {
    if (loaded) return; loaded = true;
    var s = document.createElement("script"); s.async = true; s.crossOrigin = "anonymous";
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + ADS.client;
    document.head.appendChild(s);
  }
  function slot() {
    var el = document.getElementById("adSlot");
    if (!okRoute() || consent() !== "yes") { if (el) el.remove(); return; }
    if (el) return;
    el = document.createElement("div"); el.id = "adSlot"; el.className = "adSlot";
    el.innerHTML = '<small>' + L().lab + '</small><ins class="adsbygoogle" style="display:block;min-height:50px" data-ad-client="' + ADS.client + '" data-ad-slot="' + ADS.slot + '" data-ad-format="horizontal" data-full-width-responsive="true"></ins>';
    var foot = document.querySelector(".foot"); if (foot && foot.parentNode) foot.parentNode.insertBefore(el, foot);
    loadScript();
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  }
  function bar() {
    if (consent() || document.getElementById("adConsent")) return;
    var b = document.createElement("div"); b.id = "adConsent"; b.className = "adConsent";
    b.innerHTML = '<span></span><button type="button" class="btn" data-y></button><button type="button" class="btn ghost" data-n></button>';
    function fill() { var s = L(); b.firstChild.textContent = s.ask; b.querySelector("[data-y]").textContent = s.yes; b.querySelector("[data-n]").textContent = s.no; }
    fill();
    b.querySelector("[data-y]").onclick = function () { setConsent("yes"); b.remove(); slot(); };
    b.querySelector("[data-n]").onclick = function () { setConsent("no"); b.remove(); };
    document.body.appendChild(b);
    if (window.TQ && window.TQ.onLang) window.TQ.onLang(fill);
  }
  function init() { bar(); slot(); window.addEventListener("hashchange", function () { setTimeout(slot, 50); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
