/* TenvyQ geri bildirim: tarayıcıda şifrele -> (Supabase) -> yönetici ekranında çöz.  Harici kütüphane yok. */
(function () {
  "use strict";
  /* ====== AYARLAR (Supabase -> Project Settings -> API) ====== */
  var FB = {
    supabaseUrl: "https://jsparvzgrgowmijxbwjx.supabase.co",
    anonKey: "sb_publishable_rnp4KE1mvp-FFN5KpXOjFA_XJ6RvIAW",
    table: "messages"
  };
  window.TQ_SUPA = FB;   // istatistik (stats.js) aynı Supabase ayarını kullanır
  var K = window.SYNTAXA_KEYS;
  var TQ = window.TQ, T = function (k, v) { return TQ ? TQ.t(k, v) : k; };
  var DEMO = "syntaxa_fb_demo", SENT = "syntaxa_fb_last", READ = "syntaxa_fb_read";
  var $ = function (id) { return document.getElementById(id); };
  var enc = new TextEncoder(), dec = new TextDecoder();
  function b64(buf) { var s = ""; new Uint8Array(buf).forEach(function (b) { s += String.fromCharCode(b); }); return btoa(s); }
  function unb64(s) { var r = atob(s), a = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) a[i] = r.charCodeAt(i); return a; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function auth(k) { return /^eyJ/.test(k) ? { Authorization: "Bearer " + k } : {}; }  // yeni sb_publishable anahtarı JWT değildir
  var live = function () { return !!(FB.supabaseUrl && FB.anonKey); };

  /* ----- şifreleme: AES-GCM (mesaj) + RSA-OAEP (AES anahtarı) ----- */
  async function encryptMsg(obj) {
    var pub = await crypto.subtle.importKey("jwk", K.pub, { name: "RSA-OAEP", hash: "SHA-256" }, false, ["encrypt"]);
    var aes = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt"]);
    var iv = crypto.getRandomValues(new Uint8Array(12));
    var ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, aes, enc.encode(JSON.stringify(obj)));
    var wrapped = await crypto.subtle.encrypt({ name: "RSA-OAEP" }, pub, await crypto.subtle.exportKey("raw", aes));
    return JSON.stringify({ k: b64(wrapped), iv: b64(iv), c: b64(ct) });
  }
  async function unlock(password) {
    var p = K.priv;
    var base = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
    var kek = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: unb64(p.salt), iterations: p.iter, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    var der = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(p.iv) }, kek, unb64(p.ct)); // yanlış şifre burada hata verir
    return crypto.subtle.importKey("pkcs8", der, { name: "RSA-OAEP", hash: "SHA-256" }, false, ["decrypt"]);
  }
  async function decryptMsg(priv, payload) {
    var o = JSON.parse(payload);
    var raw = await crypto.subtle.decrypt({ name: "RSA-OAEP" }, priv, unb64(o.k));
    var aes = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]);
    var pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(o.iv) }, aes, unb64(o.c));
    return JSON.parse(dec.decode(pt));
  }

  /* ----- depolama ----- */
  async function store(payload) {
    if (!live()) { var a = lsGet(DEMO, []); a.push({ id: Date.now(), created_at: new Date().toISOString(), payload: payload }); lsSet(DEMO, a); return; }
    var r = await fetch(FB.supabaseUrl + "/rest/v1/" + FB.table, {
      method: "POST",
      headers: { apikey: FB.anonKey, ...auth(FB.anonKey), "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ payload: payload })
    });
    if (!r.ok) throw new Error("http " + r.status);
  }
  async function fetchAll() {
    if (!live()) return lsGet(DEMO, []).slice().reverse();
    var r = await fetch(FB.supabaseUrl + "/rest/v1/" + FB.table + "?select=id,created_at,payload&order=created_at.desc&limit=200", {
      headers: { apikey: FB.anonKey, ...auth(FB.anonKey) }
    });
    if (!r.ok) throw new Error("http " + r.status);
    return r.json();
  }

  /* ----- gönderim formu ----- */
  function initForm() {
    var f = $("fbForm"), msg = $("fbMsg");
    $("fbDemo").hidden = live();
    function say(t, ok) { msg.textContent = t; msg.className = "msg " + (ok ? "ok" : "bad"); }
    f.addEventListener("submit", async function (e) {
      e.preventDefault();
      if (f.website.value) return;                                   // bal küpü: botlar doldurur
      var email = f.email.value.trim(), text = f.text.value.trim(), type = f.type.value;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return say(T("fb.errMail"), false);
      if (text.length < 10) return say(T("fb.errLen"), false);
      var last = lsGet(SENT, 0);
      if (Date.now() - last < 60000) return say(T("fb.errRate"), false);
      var btn = f.querySelector("button[type=submit]"); btn.disabled = true; say(T("fb.sending"), true);
      try {
        var payload = await encryptMsg({ type: type, email: email, text: text.slice(0, 2000), ua: navigator.language, lang: TQ ? TQ.lang() : "tr", ts: Date.now() });
        await store(payload);
        lsSet(SENT, Date.now()); f.reset(); if (window.TQStats) window.TQStats.track("feedback");
        say(T("fb.ok"), true);
      } catch (err) { say(T("fb.fail"), false); }
      btn.disabled = false;
    });
  }

  /* ----- yönetici ekranı (menülerde yok; adres: #/yonetim) ----- */
  function initAdmin() {
    var form = $("admForm"), out = $("admList"), note = $("admNote");
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      var btn = form.querySelector("button"); btn.disabled = true; note.textContent = T("adm.opening"); note.className = "msg";
      try {
        var priv = await unlock($("admPw").value);
        var rows = await fetchAll(), read = lsGet(READ, {}), items = [];
        for (var i = 0; i < rows.length; i++) {
          try { var m = await decryptMsg(priv, rows[i].payload); m.id = rows[i].id; m.at = rows[i].created_at; items.push(m); } catch (x) {}
        }
        $("admPw").value = ""; form.hidden = true; $("admBox").hidden = false;
        if (window.TQStats) window.TQStats.renderAdmin($("admStats"));
        $("admCount").textContent = T("adm.count", { n: items.length }) + (live() ? "" : T("adm.demo"));
        out.innerHTML = items.length ? items.map(function (m) {
          var label = T({ sorun: "fb.t1", oneri: "fb.t2" }[m.type] || "fb.t3");
          var ml = m.lang === "en" ? "en" : "tr";           /* yanıt, yazanın dilinde hazırlanır */
          var subj = TQ.dict(ml, "adm.subj");
          var body = TQ.dict(ml, "adm.body", { q: String(m.text).replace(/\n/g, "\n> ") });
          return '<article class="card fbitem' + (read[m.id] ? " seen" : "") + '" data-id="' + esc(m.id) + '">' +
            '<div class="fbmeta"><span class="chip">' + label + '</span><span class="muted small">' + esc(new Date(m.at).toLocaleString(TQ.lang() === "en" ? "en-GB" : "tr-TR")) + "</span></div>" +
            '<p class="fbtext">' + esc(m.text) + "</p>" +
            '<div class="fbact"><b>' + esc(m.email) + '</b>' +
            '<a class="btn btn-primary btn-sm" href="mailto:' + encodeURIComponent(m.email).replace(/%40/g, "@") + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(body) + '">' + esc(T("adm.reply")) + '</a>' +
            '<button type="button" class="btn btn-ghost btn-sm" data-seen="' + esc(m.id) + '">' + esc(T("adm.seen")) + '</button></div></article>';
        }).join("") : '<p class="muted">' + esc(T("adm.none")) + '</p>';
        out.onclick = function (ev) {
          var id = ev.target.getAttribute && ev.target.getAttribute("data-seen"); if (!id) return;
          read[id] = 1; lsSet(READ, read); ev.target.closest(".fbitem").classList.add("seen");
        };
      } catch (err) {
        note.textContent = (err && err.name === "OperationError") ? T("adm.wrong") : T("adm.net"); note.className = "msg bad";
      }
      btn.disabled = false;
    });
    $("admLock").addEventListener("click", function () { out.innerHTML = ""; $("admStats").innerHTML = ""; $("admBox").hidden = true; form.hidden = false; note.textContent = ""; });
  }
  window.SyntaxaFB = { initForm: initForm, initAdmin: initAdmin };
})();
