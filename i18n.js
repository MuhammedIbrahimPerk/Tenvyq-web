/* TenvyQ web — dil (TR/EN) ve tema yönetimi. Harici kütüphane yok. */
(function () {
  "use strict";
  var LS_LANG = "tenvyq_lang", LS_THEME = "tenvyq_theme";
  var THEMES = [
    { id: "purple", color: "#0B0720" },
    { id: "mono", color: "#0B0B0B" }
  ];

  var D = {
    tr: {
      "skip": "İçeriğe geç",
      "nav.menu": "Menü",
      "search.ph": "Dil ara…", "search.none": "Eşleşen dil yok.", "top.hi": "Hoş geldin",
      "home.popular": "Popüler diller", "home.seeall": "Tümünü gör", "home.upcoming": "Yakında", "up.free": "Ücretsiz",
      "prev.t": "Kendin yaz", "prev.p": "Silik örneğin üstüne yazarsın. İlk dersi hemen dene.", "prev.go": "Derse başla",
      "next.t": "Sıradaki dersler", "pl.lessons": "{n} ders",
      "rail.hello": "Hadi bir soru çözelim!", "quick.t": "Hızlı soru", "quick.q": "Bu kod ne yazdırır?", "quick.ok": "Doğru!", "quick.bad": "Tekrar dene.",
      "rail.done": "Biten ders", "rail.left": "Kalan ders",
      "les.crumb": "Müfredat", "rail.streak": "Seri", "rail.xp": "XP", "rail.level": "Seviye {n}", "rail.next": "Sonraki seviyeye {x} XP", "rail.days": "{n} gün", "mis.t": "Günlük görevler", "mis.1": "Bir ders bitir", "mis.2": "50 XP kazan", "mis.done": "Bugünkü görevler tamam!",
      "grp.web": "Web", "grp.webd": "Web sitesi ve sayfa tasarımı", "grp.prog": "Programlama dilleri", "grp.progd": "Uygulama, oyun ve sunucu için genel diller", "lang.go": "Başla", "lang.cont": "Devam et", "lang.fin": "Bitti",
      "ad.lab": "Reklam", "ad.pre": "Reklam alanı (önizleme)", "ad.bt": "Reklamsız destek", "ad.bp": "Reklam engelleyici sorun değil. İstersen bir kahve ısmarlayarak TenvyQ'yu ücretsiz tutmama yardım edebilirsin.", "ad.bg": "Destek ol",
      "meta.desc": "TenvyQ ile C++, C#, Python, JavaScript, Java, PHP, HTML ve CSS öğren. Her dilde 150 ders. Kodu kendin yaz, anında dene, kaldığın yerden devam et.",
      "menu.home": "Ana sayfa", "menu.learn": "Öğren", "menu.download": "İndir", "menu.feedback": "Geri bildirim",
      "theme.purple": "Mor",
      "home.try": "Ücretsiz dene", "home.vt": "VirusTotal", "home.gh": "GitHub",
      "dl.lead2": "Tüm sürümler yakında burada olacak.", "shots.soon": "Uygulama ekran görüntüleri çok yakında burada.",
      "feat.1t": "Kendin yaz", "feat.1": "Silik örnek kodun üstüne yazarsın; ezberlemek yerine parmakların öğrenir.",
      "feat.2t": "Ders yolu", "feat.2": "Dersler sırayla açılır. Her ders önce kısa bir test, sonra kod yazma.",
      "feat.3t": "Hesap yok", "feat.3": "Kayıt yok. İlerlemen cihazında saklanır; yalnızca isimsiz kullanım sayaçları tutulur.",
      "feat.4t": "8 dil", "feat.4": "C++, C#, Python, JavaScript, Java, PHP, HTML ve CSS.",
      "rail.prog": "İlerlemen", "rail.none": "Henüz ders bitirmedin. Bir dil seçip başla.",
      "rail.dlT": "Uygulamayı indir", "rail.dl": "Windows, macOS, Linux, Android ve iOS sürümleri.",
      "rail.fbT": "Bir fikrin mi var?", "rail.fb": "Hata ve önerilerini şifreli olarak bize ilet.",
      "nav.home": "TenvyQ ana sayfa",
      "nav.try": "Dene",
      "theme.label": "Tema",
      "theme.lavender": "Lavanta",
      "theme.aqua": "Tropikal Aqua",
      "theme.toxic": "Zehirli Lime",
      "theme.mono": "Siyah",
      "lang.label": "Dil",
      "meta.title": "TenvyQ — Programlamayı oyun gibi öğren",
      "meta.desc": "TenvyQ ile C++, C#, Python, JavaScript, Java, PHP, HTML ve CSS öğren. Kodu kendin yaz, anında dene, kaldığın yerden devam et.",
      "meta.ogdesc": "8 dil, kısa dersler, kodu kendin yaz. Tarayıcıda hemen dene.",
      "title.download": "İndir — TenvyQ",
      "title.feedback": "Sorun / Öneri — TenvyQ",
      "title.admin": "Yönetim — TenvyQ",
      "title.test": "Tarayıcıda dene — TenvyQ",
      "noscript": "TenvyQ'nun tarayıcı sürümü JavaScript gerektirir. Lütfen JavaScript'i etkinleştir.",

      "home.eyebrow": "8 dil · 150 ders · hesap yok",
      "home.h1": "Programlamayı <em>oyun gibi</em> öğren.",
      "home.lead": "TenvyQ, kısa derslerle kod yazmayı öğreten bir uygulamadır. Örnek kod silik görünür, sen kendi elinle yazarsın. İlerlemen kaybolmaz, kaldığın yerden devam edersin.",
      "home.download": "İndir",
      "home.stat1": "dil",
      "home.stat2": "ders / dil",
      "home.priv1": "İlerlemen cihazında kalır,", "home.priv2": "sayaç için yalnızca IP'nin tek yönlü özeti tutulur.",
      "home.stat3": "sunucu masrafı*",
      "home.fnote": "* İlerlemen ve kodların cihazında kalır. Yalnızca isimsiz sayaçlar (kaç ziyaret, kaç ders) tutulur; ad, e-posta ya da IP kaydedilmez.",
      "home.feedback": "Sorun / Öneri Bildir",
      "shots.title": "Uygulama içinden",
      "shots.sub": "Masaüstü sürümünden gerçek ekranlar. Büyütmek için dokun.",
      "shots.1": "Dilini seç", "shots.1alt": "Dil seçme ekranı",
      "shots.2": "Seviyeni belirle", "shots.2alt": "Seviye seçme ekranı",
      "shots.3": "Ders yolu", "shots.3cap": "Ders yolu: kilitler sırayla açılır", "shots.3alt": "Ders yolu ekranı",
      "shots.4": "Kodu kendin yaz", "shots.4cap": "Silik örneğin üstüne kendin yazarsın", "shots.4alt": "Kod yazma ekranı",
      "lb.close": "Kapat",
      "lb.label": "Ekran görüntüsü",

      "back.home": "← Ana sayfa",
      "back.langs": "← Diller",
      "back.lessons": "← Dersler",
      "dl.title": "İndir: TenvyQ",
      "dl.lead": "Cihazına uygun sürümü seç. Tüm sürümler ücretsizdir ve ilerlemen sunucuya gönderilmez.",
      "dl.note": "İlerlemeni telefonla bilgisayar arasında taşımak için uygulamadaki \"QR ile Aktar\" veya yedek dosyası özelliğini kullanabilirsin.",
      "dl.get": "İndir",
      "dl.soon": "Yakında",
      "dl.mine": "Senin cihazın",
      "dl.web": "Tarayıcıda dene",
      "dl.webs": "Kurulum gerekmez · ilk 5 ders",
      "dl.webb": "Test Et",
      "plat.windows": "Windows 10 / 11 · .exe kurulum",
      "plat.macos": "macOS 12 ve üstü · .dmg",
      "plat.linux": "Ubuntu, Debian, Fedora · .AppImage / .deb",
      "plat.android": "Android 8 ve üstü · .apk",
      "plat.ios": "iPhone ve iPad · TestFlight",
      "link.missing": "Bu bağlantı henüz eklenmedi.",

      "fb.title": "Sorun / Öneri bildir",
      "fb.lead": "Bir hata mı buldun, bir fikrin mi var? Yaz; ekibimiz okuyup e-postana cevap verecek.",
      "fb.topic": "Konu",
      "fb.t1": "Sorun", "fb.t2": "Öneri", "fb.t3": "Diğer",
      "fb.email": "E-posta adresin",
      "fb.msg": "Mesajın",
      "fb.ph": "Ne oldu ya da ne olsun istersin?",
      "fb.priv": "🔒 Mesajın tarayıcında şifrelenir; yalnızca yetkili ekip okuyabilir. E-postan sadece sana cevap vermek için kullanılır. Cevabımız spam / gereksiz klasörüne düşebilir, arada oraya da bak.",
      "fb.demo": "Demo modu: sunucu bağlı değil, mesaj yalnızca bu tarayıcıda saklanır.",
      "fb.send": "Gönder",
      "fb.errMail": "Geçerli bir e-posta adresi yaz.",
      "fb.errLen": "Mesajın en az 10 karakter olsun.",
      "fb.errRate": "Çok hızlı gönderiyorsun, bir dakika sonra tekrar dene.",
      "fb.sending": "Şifrelenip gönderiliyor…",
      "fb.ok": "Teşekkürler! Mesajın şifreli olarak ulaştı. Ekip cevap verince e-postana yazacak. Cevabı göremezsen spam / gereksiz klasörüne de bak.",
      "fb.fail": "Gönderilemedi. İnternetini kontrol edip tekrar dene.",

      "adm.title": "Gelen mesajlar",
      "adm.pw": "Yönetici şifresi",
      "adm.unlock": "Kilidi Aç",
      "adm.lock": "Kilitle",
      "adm.opening": "Kilit açılıyor…",
      "adm.wrong": "Şifre yanlış.",
      "adm.net": "Bağlantı hatası. Tekrar dene.",
      "adm.count": "{n} mesaj",
      "adm.demo": " (demo: yalnızca bu tarayıcıda)",
      "adm.none": "Henüz mesaj yok.",
      "adm.reply": "Yanıtla",
      "adm.seen": "Okundu",
      "adm.subj": "TenvyQ geri bildirimin hakkında",
      "adm.body": "Merhaba,\n\nŞu mesajını aldık:\n\n> {q}\n\n",

      "test.eyebrow": "Tarayıcıda dene",
      "test.title": "Bir dil seç",
      "test.sub": "8 dil, her birinde 150 ders. Kodu kendin yaz; ilerlemen bu cihazda saklanır.",
      "test.total": "{d} / {a} Ders",
      "test.reset": "İlerlemeyi Sıfırla",
      "test.confirm": "Tüm ilerlemen silinsin mi? Bu işlem geri alınamaz.", "test.warn": "İlerlemen bu cihazda, tarayıcının site verisinde saklanır. Tarayıcı geçmişini veya site verilerini silersen ilerlemen gider.", "rail.warn": "Tarayıcı geçmişini/site verilerini silersen ilerlemen gider.",
      "test.cleared": "İlerleme sıfırlandı.",
      "lang.card": "{d} / {a} Ders",
      "lang.all": "Tüm dersler uygulamada",
      "resume.small": "Kaldığın Yerden Devam Et",
      "resume.item": "{name} - Ders {l} (Soru {q})",

      "les.prog": "{d} / {a} Ders tamamlandı",
      "les.unit": "1. ÜNİTE: {name} Temelleri",
      "les.start": "BAŞLAT",
      "les.locked": "Önce önceki dersi bitir.",

      "q.step": "Ders {l} · Soru {q} / 2",
      "q.hint": "İpucu:",
      "q.choose": "Bu kod çalışınca ekrana ne yazar?",
      "q.chooseWeb": "Bu kodun sonucu hangisidir?",
      "q.right": "Doğru! Şimdi kodu kendin yaz.",
      "q.retry": "Tekrar dene.",
      "q.write": "Kodu kendin yaz",
      "q.writeSub": "Silik örnek kodun üstüne yaz; yazdığın harfler silik harflerin yerini alır.",
      "q.editor": "Kod editörü",
      "q.check": "Kontrol Et",
      "q.solution": "Çözümü Göster",
      "q.great": "Harika, doğru!", "q.missing": "Kod eksik: silik kalan yerleri de yaz.", "quick.next": "Sonraki soru →",
      "q.notYet": "Henüz tam değil. İpucuna bak ve silik kodu takip et.",
      "q.next": "Sonraki ders →",
      "q.list": "Ders listesi",
      "q.backLessons": "Derslere dön",
      "q.otherLang": "Başka dil seç",

      "foot": "© TenvyQ · İlerlemen yalnızca bu cihazda saklanır."
    },
    en: {
      "skip": "Skip to content",
      "nav.menu": "Menu",
      "search.ph": "Search language…", "search.none": "No matching language.", "top.hi": "Welcome",
      "home.popular": "Popular languages", "home.seeall": "See all", "home.upcoming": "Coming soon", "up.free": "Free",
      "prev.t": "Type it yourself", "prev.p": "You type over the faded example. Try the first lesson now.", "prev.go": "Start lesson",
      "next.t": "Next lessons", "pl.lessons": "{n} lessons",
      "rail.hello": "Let's solve a question!", "quick.t": "Quick question", "quick.q": "What does this code print?", "quick.ok": "Correct!", "quick.bad": "Try again.",
      "rail.done": "Done", "rail.left": "Remaining",
      "les.crumb": "Syllabus", "rail.streak": "Streak", "rail.xp": "XP", "rail.level": "Level {n}", "rail.next": "{x} XP to next level", "rail.days": "{n} days", "mis.t": "Daily missions", "mis.1": "Finish one lesson", "mis.2": "Earn 50 XP", "mis.done": "Today's missions complete!",
      "grp.web": "Web", "grp.webd": "Websites and page design", "grp.prog": "Programming languages", "grp.progd": "General-purpose languages for apps, games and servers", "lang.go": "Start", "lang.cont": "Continue", "lang.fin": "Done",
      "ad.lab": "Ad", "ad.pre": "Ad space (preview)", "ad.bt": "Ad-free support", "ad.bp": "An ad blocker is fine. If you like, you can help keep TenvyQ free by buying us a coffee.", "ad.bg": "Support us",
      "meta.desc": "Learn C++, C#, Python, JavaScript, Java, PHP, HTML and CSS with TenvyQ. 150 lessons per language. Write the code yourself, run it instantly, pick up where you left off.",
      "menu.home": "Home", "menu.learn": "Learn", "menu.download": "Download", "menu.feedback": "Feedback",
      "theme.purple": "Purple",
      "home.try": "Try it free", "home.vt": "VirusTotal", "home.gh": "GitHub",
      "dl.lead2": "All versions will be available here soon.", "shots.soon": "App screenshots will be here very soon.",
      "feat.1t": "Write it yourself", "feat.1": "You type over faded example code; your fingers learn instead of you memorizing.",
      "feat.2t": "Lesson path", "feat.2": "Lessons unlock in order. Each lesson is a short quiz, then writing code.",
      "feat.3t": "No account", "feat.3": "No sign-up. Your progress stays on your device; only anonymous usage counters are kept.",
      "feat.4t": "8 languages", "feat.4": "C++, C#, Python, JavaScript, Java, PHP, HTML and CSS.",
      "rail.prog": "Your progress", "rail.none": "You haven't finished a lesson yet. Pick a language and start.",
      "rail.dlT": "Get the app", "rail.dl": "Windows, macOS, Linux, Android and iOS versions.",
      "rail.fbT": "Got an idea?", "rail.fb": "Send bugs and ideas to us, encrypted.",
      "nav.home": "TenvyQ home",
      "nav.try": "Try",
      "theme.label": "Theme",
      "theme.lavender": "Lavender",
      "theme.aqua": "Tropical Aqua",
      "theme.toxic": "Toxic Fallout",
      "theme.mono": "Black",
      "lang.label": "Language",
      "meta.title": "TenvyQ — Learn programming like a game",
      "meta.desc": "Learn C++, C#, Python, JavaScript, Java, PHP, HTML and CSS with TenvyQ. Write the code yourself, run it instantly, pick up where you left off.",
      "meta.ogdesc": "8 languages, short lessons, write the code yourself. Try it in your browser now.",
      "title.download": "Download — TenvyQ",
      "title.feedback": "Report a problem / idea — TenvyQ",
      "title.admin": "Admin — TenvyQ",
      "title.test": "Try in your browser — TenvyQ",
      "noscript": "The TenvyQ browser version needs JavaScript. Please enable JavaScript.",

      "home.eyebrow": "8 languages · 150 lessons · no account",
      "home.h1": "Learn programming <em>like a game</em>.",
      "home.lead": "TenvyQ is an app that teaches coding through short lessons. The example code appears faded and you type it out yourself. Your progress is never lost; pick up right where you left off.",
      "home.download": "Download",
      "home.stat1": "languages",
      "home.stat2": "lessons / language",
      "home.priv1": "Your progress stays on your device,", "home.priv2": "only a one-way hash of the IP is kept for the visit counter.",
      "home.stat3": "server cost*",
      "home.fnote": "* Your progress and code stay on your device. Only anonymous counters (visits, lessons) are kept; no name, email or IP is stored.",
      "home.feedback": "Report a Problem / Idea",
      "shots.title": "Inside the app",
      "shots.sub": "Real screens from the desktop version. Tap to enlarge.",
      "shots.1": "Pick your language", "shots.1alt": "Language selection screen",
      "shots.2": "Set your level", "shots.2alt": "Level selection screen",
      "shots.3": "Lesson path", "shots.3cap": "Lesson path: locks open one by one", "shots.3alt": "Lesson path screen",
      "shots.4": "Write the code yourself", "shots.4cap": "You type over the faded example", "shots.4alt": "Code writing screen",
      "lb.close": "Close",
      "lb.label": "Screenshot",

      "back.home": "← Home",
      "back.langs": "← Languages",
      "back.lessons": "← Lessons",
      "dl.title": "Download: TenvyQ",
      "dl.lead": "Choose the version for your device. All versions are free and your progress is never sent to a server.",
      "dl.note": "To move your progress between phone and computer, use the \"Transfer with QR\" or backup file feature inside the app.",
      "dl.get": "Download",
      "dl.soon": "Coming soon",
      "dl.mine": "Your device",
      "dl.web": "Try in your browser",
      "dl.webs": "No install needed · first 5 lessons",
      "dl.webb": "Try it",
      "plat.windows": "Windows 10 / 11 · .exe installer",
      "plat.macos": "macOS 12 or later · .dmg",
      "plat.linux": "Ubuntu, Debian, Fedora · .AppImage / .deb",
      "plat.android": "Android 8 or later · .apk",
      "plat.ios": "iPhone and iPad · TestFlight",
      "link.missing": "This link has not been added yet.",

      "fb.title": "Report a problem / idea",
      "fb.lead": "Found a bug or have an idea? Write it down; our team will read it and reply to your email.",
      "fb.topic": "Topic",
      "fb.t1": "Problem", "fb.t2": "Idea", "fb.t3": "Other",
      "fb.email": "Your email address",
      "fb.msg": "Your message",
      "fb.ph": "What happened, or what would you like to see?",
      "fb.priv": "🔒 Your message is encrypted in your browser; only the authorized team can read it. Your email is used only to reply to you. Our reply may land in your spam folder, so check there from time to time.",
      "fb.demo": "Demo mode: no server is connected, the message is stored only in this browser.",
      "fb.send": "Send",
      "fb.errMail": "Enter a valid email address.",
      "fb.errLen": "Your message should be at least 10 characters.",
      "fb.errRate": "You're sending too fast, try again in a minute.",
      "fb.sending": "Encrypting and sending…",
      "fb.ok": "Thank you! Your message arrived encrypted. The team will email you once they reply. If you don't see our answer, check your spam folder too.",
      "fb.fail": "Could not send. Check your connection and try again.",

      "adm.title": "Incoming messages",
      "adm.pw": "Admin password",
      "adm.unlock": "Unlock",
      "adm.lock": "Lock",
      "adm.opening": "Unlocking…",
      "adm.wrong": "Wrong password.",
      "adm.net": "Connection error. Try again.",
      "adm.count": "Messages: {n}",
      "adm.demo": " (demo: this browser only)",
      "adm.none": "No messages yet.",
      "adm.reply": "Reply",
      "adm.seen": "Mark read",
      "adm.subj": "About your TenvyQ feedback",
      "adm.body": "Hello,\n\nWe received your message:\n\n> {q}\n\n",

      "test.eyebrow": "Try in your browser",
      "test.title": "Pick a language",
      "test.sub": "8 languages, 150 lessons each. Write the code yourself; your progress is saved on this device.",
      "test.total": "{d} / {a} Lessons",
      "test.reset": "Reset progress",
      "test.confirm": "Delete all your progress? This cannot be undone.", "test.warn": "Your progress is saved on this device, in the browser's site data. If you clear your browsing history or site data, your progress will be lost.", "rail.warn": "Clearing browsing history/site data deletes your progress.",
      "test.cleared": "Progress reset.",
      "lang.card": "{d} / {a} Lessons",
      "lang.all": "All lessons in the app",
      "resume.small": "Continue where you left off",
      "resume.item": "{name} - Lesson {l} (Question {q})",

      "les.prog": "{d} / {a} lessons completed",
      "les.unit": "UNIT 1: {name} Basics",
      "les.start": "START",
      "les.locked": "Finish the previous lesson first.",

      "q.step": "Lesson {l} · Question {q} / 2",
      "q.hint": "Hint:",
      "q.choose": "What does this code print on the screen?",
      "q.chooseWeb": "Which one is the result of this code?",
      "q.right": "Correct! Now write the code yourself.",
      "q.retry": "Try again.",
      "q.write": "Write the code yourself",
      "q.writeSub": "Type over the faded example code; your letters replace the faded ones.",
      "q.editor": "Code editor",
      "q.check": "Check",
      "q.solution": "Show solution",
      "q.great": "Great, that's right!", "q.missing": "Code is incomplete: type the faded parts too.", "quick.next": "Next question →",
      "q.notYet": "Not quite yet. Check the hint and follow the faded code.",
      "q.next": "Next lesson →",
      "q.list": "Lesson list",
      "q.backLessons": "Back to lessons",
      "q.otherLang": "Pick another language",

      "foot": "© TenvyQ · Your progress is stored only on this device."
    }
  };

  var LS = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var lang = (function () {
    var s = LS.get(LS_LANG);
    if (s === "tr" || s === "en") return s;
    return /^tr\b/i.test(navigator.language || "") ? "tr" : "en";
  })();
  var theme = (function () {
    var s = LS.get(LS_THEME);
    return THEMES.some(function (t) { return t.id === s; }) ? s : "purple";
  })();
  var listeners = [];

  function t(key, vars) {
    var s = (D[lang] && D[lang][key]); if (s == null) s = D.tr[key]; if (s == null) return key;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    return s;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    var c = THEMES.filter(function (x) { return x.id === theme; })[0].color;
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", c);
    Array.prototype.forEach.call(document.querySelectorAll(".sw"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-theme") === theme ? "true" : "false");
    });
  }

  function applyStatic() {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-html]"), function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-attr]"), function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (p) {
        var kv = p.split(":"); if (kv.length === 2) el.setAttribute(kv[0].trim(), t(kv[1].trim()));
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll(".lb"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    var meta = function (sel, v) { var e = document.querySelector(sel); if (e) e.setAttribute("content", v); };
    meta('meta[name="description"]', t("meta.desc"));
    meta('meta[property="og:title"]', t("meta.title"));
    meta('meta[property="og:description"]', t("meta.ogdesc"));
    meta('meta[property="og:locale"]', lang === "tr" ? "tr_TR" : "en_US");
  }

  function setLang(l) {
    if (l !== "tr" && l !== "en") return;
    lang = l; LS.set(LS_LANG, l); applyStatic();
    listeners.forEach(function (fn) { try { fn(l); } catch (e) {} });
  }
  function setTheme(id) {
    if (!THEMES.some(function (x) { return x.id === id; })) return;
    theme = id; LS.set(LS_THEME, id); applyTheme();
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll(".sw"), function (b) {
      b.addEventListener("click", function () { setTheme(b.getAttribute("data-theme")); });
    });
    Array.prototype.forEach.call(document.querySelectorAll(".lb"), function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
    applyTheme(); applyStatic();
  }

  window.TQ = {
    t: t,
    dict: function (l, key, vars) { var s = (D[l] && D[l][key]) || D.tr[key] || key; if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; }); return s; },
    lang: function () { return lang; },
    theme: function () { return theme; },
    setLang: setLang, setTheme: setTheme,
    onLang: function (fn) { listeners.push(fn); },
    init: init
  };
})();
