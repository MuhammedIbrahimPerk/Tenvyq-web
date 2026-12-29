/* TenvyQ web — sağ paneldeki reklam kartı (Google AdSense).
   KAPALI gelir: alan adın onaylanınca enabled:true yap, client ve slot'u AdSense panelinden yaz.
   Önizleme (reklamsız): adresin sonuna ?adpreview=1 ekle.
   Davranış: onay yoksa, reklam engellenirse ya da reklam boş dönerse kart küçülüp kaybolur (sayfa düzeni bozulmaz).
   Reklam engelleyici açıksa yalnızca küçük bir "reklamsız destek" notu çıkar; kimse zorlanmaz. */
(function () {
  "use strict";
  var ADS = { enabled: false, client: "ca-pub-XXXXXXXXXXXXXXXX", slot: "XXXXXXXXXX" };
  var PREVIEW = /[?&]adpreview=1/.test(location.search);
  if (!ADS.enabled && !PREVIEW) return;
  var LS = "tenvyq_adconsent", loaded = false, blocked = false;
  var S = {
    tr: { ask: "Siteyi ücretsiz tutmak için küçük bir reklam gösteriyoruz. Reklam ağı çerez kullanabilir.", yes: "Kabul et", no: "Reddet" },
    en: { ask: "We show a small ad to keep the site free. The ad network may use cookies.", yes: "Accept", no: "Decline" }
  };
  function lang() { return (window.TQ && window.TQ.lang && window.TQ.lang()) || "tr"; }
  function T(k) { return window.TQ && window.TQ.t ? window.TQ.t(k) : k; }
  function consent() { try { return localStorage.getItem(LS); } catch (e) { return null; } }
  function setConsent(v) { try { localStorage.setItem(LS, v); } catch (e) {} }
  function okRoute() {
    var p = location.hash.replace(/^#\/?/, "").split("/")[0];
    return p === "" || p === "indir" || p === "l" || p === "test";   // soru ve yönetim ekranlarında reklam yok
  }
  function card() { return document.getElementById("railAd"); }
  function hide() { var c = card(); if (c) { c.hidden = true; c.innerHTML = ""; } }
  function noteBlocked() {                      // reklam engelleyici: boşluk bırakma, sadece nazik not
    var c = card(); if (!c) return;
    var url = window.TQ_SUPPORT;
    if (!url) return hide();
    var dup = document.querySelector(".supCard"); if (dup) dup.hidden = true;   // aynı mesajı iki kez gösterme
    c.hidden = false; c.className = "rc adCard adBlocked";
    c.innerHTML = '<h3>' + T("ad.bt") + '</h3><p>' + T("ad.bp") + '</p><a class="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer sponsored" href="' + url + '">' + T("ad.bg") + '</a>';
  }
  function loadScript() {
    if (loaded) return; loaded = true;
    var s = document.createElement("script"); s.async = true; s.crossOrigin = "anonymous";
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + ADS.client;
    s.onerror = function () { blocked = true; noteBlocked(); };
    document.head.appendChild(s);
  }
  function bait() {                              // kozmetik filtreleri yakalayan sahte reklam öğesi
    var b = document.createElement("div"); b.className = "adsbox ad-banner textads"; b.style.cssText = "position:absolute;left:-9999px;width:10px;height:10px";
    document.body.appendChild(b);
    setTimeout(function () { var hid = !b.offsetHeight || getComputedStyle(b).display === "none"; b.remove(); if (hid) { blocked = true; noteBlocked(); } }, 400);
  }
  function slot() {
    var c = card(); if (!c) return;
    if (!okRoute() || blocked) { if (!blocked) hide(); return; }
    if (PREVIEW) {
      c.hidden = false; c.className = "rc adCard";
      c.innerHTML = '<small class="adlab">' + T("ad.lab") + '</small><div class="adPrev">' + T("ad.pre") + '</div>'; return;
    }
    if (consent() !== "yes") { hide(); return; }
    if (c.querySelector("ins")) return;
    c.hidden = false; c.className = "rc adCard";
    c.innerHTML = '<small class="adlab">' + T("ad.lab") + '</small><ins class="adsbygoogle" style="display:block;min-height:100px" data-ad-client="' + ADS.client + '" data-ad-slot="' + ADS.slot + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
    loadScript(); bait();
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
    setTimeout(function () {                      // 3 sn sonra boşsa kartı kapat
      var ins = c.querySelector("ins");
      if (ins && (ins.getAttribute("data-ad-status") === "unfilled" || ins.offsetHeight < 20)) { if (blocked) noteBlocked(); else hide(); }
    }, 3000);
  }
  function bar() {
    if (PREVIEW || consent() || document.getElementById("adConsent")) return;
    var b = document.createElement("div"); b.id = "adConsent"; b.className = "adConsent";
    b.innerHTML = '<span></span><button type="button" class="btn" data-y></button><button type="button" class="btn ghost" data-n></button>';
    function fill() { var s = S[lang()] || S.tr; b.firstChild.textContent = s.ask; b.querySelector("[data-y]").textContent = s.yes; b.querySelector("[data-n]").textContent = s.no; }
    fill();
    b.querySelector("[data-y]").onclick = function () { setConsent("yes"); b.remove(); slot(); };
    b.querySelector("[data-n]").onclick = function () { setConsent("no"); b.remove(); hide(); };
    document.body.appendChild(b);
    if (window.TQ && window.TQ.onLang) window.TQ.onLang(fill);
  }
  function init() {
    bar(); slot();
    window.addEventListener("hashchange", function () { setTimeout(slot, 60); });
    if (window.TQ && window.TQ.onLang) window.TQ.onLang(function () { var c = card(); if (c && !c.hidden && !c.querySelector("ins")) { if (blocked) noteBlocked(); else slot(); } });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
