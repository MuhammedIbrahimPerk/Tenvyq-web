# Geri bildirim sistemi kurulumu (ücretsiz)

1. supabase.com → ücretsiz hesap → "New project".
2. SQL Editor → `supabase.sql` içeriğini yapıştır → Run.
3. Project Settings → API: "Project URL" ve "anon public" anahtarını kopyala.
4. `feedback.js` en üstündeki `supabaseUrl` ve `anonKey` alanlarına yapıştır, siteyi Vercel'e tekrar yükle.
5. Yönetici ekranı: `siteadresin.vercel.app/#/yonetim` (hiçbir menüde link yok). Şifreyle kilidi aç.

## Şifreyi değiştirmek
`pip install cryptography` → `python anahtar_uret.py` → yeni şifreyi yaz → oluşan `keys.js`'i siteye yükle.
Dikkat: anahtar değişirse eski mesajlar okunamaz. Şifreyi unutursan mesajlar kurtarılamaz.

## Yanıtlama
"Yanıtla" düğmesi senin mail programını (Gmail/Outlook) kullanıcının adresi ve hazır konuyla açar. Otomatik mail için sunucu gerekir, ücretsiz çözüm bu.

## Dil görselleri
`diller/` klasörüne `cpp.png csharp.png python.png javascript.png java.png php.png html.png css.png` koy (kare, şeffaf arka plan); yoksa harf rozeti görünür.
