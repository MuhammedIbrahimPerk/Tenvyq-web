(function () {
  "use strict";
  var tr = (document.documentElement.lang || "tr").slice(0, 2) !== "en";
  try { tr = (localStorage.getItem("tenvyq_lang") || (navigator.language || "tr")).slice(0, 2) !== "en"; } catch (e) {}
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("./sw.js").catch(function () {}); });
  }
  var bar = document.getElementById("installBar"), txt = document.getElementById("installTxt"),
      btn = document.getElementById("installBtn"), x = document.getElementById("installX");
  if (!bar) return;
  var standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  var dismissed = false; try { dismissed = localStorage.getItem("tenvyq_pwa_x") === "1"; } catch (e) {}
  if (standalone || dismissed) return;
  var ev = null;
  function show(t, b, fn) { txt.textContent = t; btn.textContent = b; btn.onclick = fn; bar.hidden = false; }
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault(); ev = e;
    show(tr ? "TenvyQ'yu telefonuna / bilgisayarına yükle" : "Install TenvyQ on your device", tr ? "Yükle" : "Install", function () {
      ev.prompt(); ev.userChoice.finally(function () { bar.hidden = true; ev = null; });
    });
  });
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  if (ios) setTimeout(function () {
    show(tr ? "iPhone: Paylaş ⎙ → “Ana Ekrana Ekle”" : "iPhone: Share ⎙ → “Add to Home Screen”", "OK", function () { bar.hidden = true; });
  }, 2500);
  x.onclick = function () { bar.hidden = true; try { localStorage.setItem("tenvyq_pwa_x", "1"); } catch (e) {} };
  window.addEventListener("appinstalled", function () { bar.hidden = true; });
})();

/* Sağ panel viewport'tan uzunsa: sayfayla birlikte kayar, alt ucu görününce sabitlenir (hiçbir kart kesik kalmaz) */
(function () {
  var rail = document.querySelector(".rail"); if (!rail) return;
  function fit() {
    var over = rail.offsetHeight - window.innerHeight;
    var sh=document.querySelector(".shell"); if (sh) sh.style.setProperty("--railW", rail.offsetWidth + "px");
    rail.style.setProperty("--railTop", (over > 0 ? -over - 8 : 0) + "px");
  }
  window.addEventListener("resize", fit);
  if (window.ResizeObserver) new ResizeObserver(fit).observe(rail);
  window.addEventListener("load", fit); fit();
})();
