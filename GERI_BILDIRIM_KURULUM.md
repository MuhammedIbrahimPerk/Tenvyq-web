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

## İstatistik (ziyaret / test / indirme)
`supabase.sql` dosyasını güncel haliyle SQL Editor'da bir kez daha Run'la (en alttaki "İstatistik" bölümü `events` tablosu ve `stats()` fonksiyonunu kurar; mesaj tablosu zaten varsa önce üstteki kısmı silip yalnızca alt bölümü çalıştırabilirsin).
Sayılanlar: tekil ziyaretçi, toplam ziyaret, ders açan kişi, tamamlanan ders (dile göre), indirme tıklaması (platforma göre), PWA yükleme, geri bildirim.
Görmek için: `/#/yonetim` → şifreyle kilidi aç → mesajların üstünde istatistik görünür. Supabase bağlı değilse yalnızca kendi tarayıcındaki demo sayaçlar görünür.
Kişisel veri tutulmaz: ad, e-posta, IP yok; yalnızca tarayıcıda üretilen rastgele kimlik vardır.
