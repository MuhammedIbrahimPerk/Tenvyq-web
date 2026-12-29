# Site reklamı (AdSense) — nasıl açılır
1. .com alan adını Vercel'e bağla, AdSense'e site olarak ekle, onay bekle.
2. Onaylanınca AdSense'ten yayıncı kimliği (ca-pub-...) ve bir "yatay banner" reklam birimi kodu (slot) al.
3. ads.js'in en üstünde `enabled:true` yap, `client` ve `slot` değerlerini yaz.
4. Gizlilik metni: home.priv1/priv2, home.fnote ve feat.3 (i18n.js) "veri toplanmaz" diyor. Reklamı açmadan önce "reklam ağı çerez kullanabilir" cümlesini ekle (bana söyle, yapayım).
5. Ayrıca AdSense panelinden ads.txt dosyasını al, sitenin köküne `ads.txt` olarak koy.
Reklam yalnızca onay verenlere, ana sayfa / indir / ders listesinde gösterilir. Soru ekranında ve yönetimde yok.

# Destek ol + sponsor (support.js)
support.js en üstündeki CFG içine yaz:
- supportUrl: Buy Me a Coffee / Patreon / GitHub Sponsors sayfanın tam adresi → sağ panelde ve sayfa altında "Destek ol" çıkar.
- sponsorMail: e-postan → sayfa altında "Sponsor ol" kutusu çıkar (mailto ile).
Boş bırakırsan ilgili parça hiç görünmez.

## Önizleme
Reklam hesabın olmadan yerleşimi görmek için adresin sonuna ?adpreview=1 ekle (örn. tenvyq.vercel.app/?adpreview=1#/test). Sağ panelde kesikli çizgili bir kutu çıkar.
