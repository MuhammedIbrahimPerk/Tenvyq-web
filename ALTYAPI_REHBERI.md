# TenvyQ altyapı rehberi (alan adı, SSL, e-posta, güvenlik, yedek)

Bu maddeler senin hesaplarını ve alan adını gerektirir. Aşağıdaki adımları sırayla yap. Hesap şifrelerini, API anahtarlarını ve gizli anahtarları (`sb_secret_…`) sitedeki dosyalara yazma.

## Durum özeti
| Konu | Durum |
|---|---|
| Tasarım, TR/EN, mobil, SEO dosyaları (robots, sitemap, meta) | Yapıldı |
| Güvenlik başlıkları (HSTS, nosniff, referrer, permissions) | `vercel.json` ile hazır, Vercel'e yüklenince çalışır |
| Reklam kartı, reklam engelleyicide boşluk kapanması | Yapıldı (reklam kapalı gelir) |
| Yönetim paneli ve form kayıtları | Zaten var: `/#/yonetim` + Supabase |
| Alan adı, SSL, DNS | Sende: aşağıda 1–2 |
| E-posta gönderimi, SPF/DKIM/DMARC | Sende: aşağıda 3–4 |
| WAF / bot koruması | Kısmen platformda, kalanı sende: aşağıda 5 |
| Yedek | Sende: aşağıda 6 |

## 1. Alan adı ve DNS (Vercel)
1. .com alan adını bir kayıt şirketinden al.
2. Vercel → projen → Settings → Domains → alan adını ekle (`tenvyq.com` ve `www.tenvyq.com`).
3. Vercel sana hangi DNS kaydını gireceğini gösterir. Değerleri oradan kopyala, değişmiş olabilir. Genelde ana alan için bir A kaydı, `www` için bir CNAME kaydı istenir.
4. `www`'dan ana alana (ya da tersi) yönlendirmeyi aynı Domains ekranından seç.
5. Sonra `index.html` içindeki `https://tenvyq.vercel.app/` adreslerini (canonical, og:url, og:image), `robots.txt` ve `sitemap.xml` dosyalarını yeni adresle değiştir. İstersen bunu bana yaptır.

## 2. SSL / HTTPS
Vercel, alan adı bağlanınca sertifikayı otomatik alır ve yeniler. HTTP isteklerini HTTPS'ye kendisi yönlendirir. Ekstra ayar gerekmez. Domains ekranında alan adının yanında "Valid Configuration" yazdığını kontrol et.

## 3. İletişim formu ve e-posta (SMTP)
Şu an form mesajı tarayıcıda şifreler ve Supabase'e kaydeder, e-posta atmaz. Mesajları `/#/yonetim` ekranından okursun.
Yeni mesajda sana e-posta gelsin istersen:
1. Bir e-posta servisi seç (ör. Resend veya Brevo) ve alan adını orada doğrulat.
2. Supabase → Database → Webhooks (ya da Edge Functions) ile `feedback` tablosuna yeni satır gelince o servisin API'sini çağır.
3. Servisin API anahtarını Supabase'in "Secrets" bölümüne koy. Siteye yazma.
İstersen bu fonksiyonun kodunu ben yazarım, hesabı sen açarsın.

## 4. SPF, DKIM, DMARC
E-posta servisini alan adına bağladığında servis sana kayıtları verir. Kopyala-yapıştır yeter:
- **SPF** (TXT, ana alan): servis `v=spf1 include:... ~all` verir. Zaten bir SPF kaydın varsa ikinci kayıt açma, `include` kısmını mevcut kayda ekle.
- **DKIM** (TXT veya CNAME): servis ismi ve değeri verir, aynen gir.
- **DMARC** (TXT, `_dmarc` adı): önce izleme modunda başla: `v=DMARC1; p=none; rua=mailto:sen@alanadin.com`. Birkaç hafta sorun görmezsen `p=quarantine` yap.
Kayıtlar yayılınca servisin "Verify" düğmesine bas.

## 5. Güvenlik duvarı, bot ve DDoS
- Vercel platform olarak ağ seviyesinde DDoS azaltma yapar. Dashboard'daki Firewall bölümünün hangi planda ne sunduğunu fiyat sayfasından kontrol et.
- Daha fazla kontrol istersen alan adının DNS'ini Cloudflare'e al (ücretsiz plan var). Bot koruması ve temel kurallar orada. Cloudflare'i Vercel'in önüne koyarken Vercel'in önerdiği SSL ayarlarını oku, yanlış ayar yönlendirme döngüsü yapabilir.
- SQL injection: site Supabase'in REST arayüzünü kullanır, doğrudan SQL yazmaz. Asıl koruma `supabase.sql` içindeki RLS kurallarıdır, onları değiştirme.
- XSS: içerikler `esc()` ile kaçırılarak basılıyor. İleride CSP başlığı eklemek istersen önce "Report-Only" modunda dene.
- Yönetim parolasını uzun tut (16+ karakter) ve kimseyle paylaşma.

## 6. Yedek
- Site dosyaları: kodu GitHub'a koy. Yedek odur, Vercel her sürümü de saklar.
- Veritabanı: Supabase ücretsiz planda otomatik yedeğin olmayabilir. Panelde Database → Backups bölümüne bak. Yoksa haftalık el ile ya da GitHub Actions ile `pg_dump` al:
```yaml
# .github/workflows/yedek.yml
name: db-yedek
on: { schedule: [{ cron: "0 3 * * 0" }], workflow_dispatch: {} }
jobs:
  dump:
    runs-on: ubuntu-latest
    steps:
      - run: pg_dump "${{ secrets.SUPABASE_DB_URL }}" -Fc -f yedek.dump
      - uses: actions/upload-artifact@v4
        with: { name: yedek, path: yedek.dump, retention-days: 30 }
```
`SUPABASE_DB_URL` değerini GitHub deposunun Settings → Secrets bölümüne koy.
- Geri yükleme: `pg_restore -d "<bağlantı adresi>" yedek.dump`. Bir kere deneme ortamında dene.

## 7. Ticari kullanım uyarısı
Vercel'in ücretsiz (Hobby) planı kişisel, ticari olmayan kullanım içindir. Reklam veya abonelikle gelir elde etmeye başlamadan önce Vercel'in güncel şartlarını oku. Gerekirse Pro plana geç ya da ticari kullanıma izin veren başka bir statik barındırmaya (ör. Cloudflare Pages) taşın.
