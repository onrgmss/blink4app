# Blink4 web sitesi

[blink4app.com](https://blink4app.com), GitHub Pages ile `main` dalından yayınlanır.

| Adres | Dosya |
|---|---|
| `/` | `index.html` (İngilizce) |
| `/tr/` | `tr/index.html` (Türkçe) |
| `/get` | `get.html` (telefona göre doğru mağazaya gönderir; `?s=tiktok_en` ile kaynak adı eklenir) |
| `/privacy`, `/terms` | `privacy.html`, `terms.html` (iki dil bir arada) |

HTML dosyalarını elle değiştirme, üretiliyorlar:

1. Metinler: `tools/text.mjs`. Görünüm: `assets/css/site.css`. Sayfadaki mini oyun: `assets/js/site.js`.
2. `node tools/build.mjs`
3. Commit ve `main`'e push. 1–2 dakikada yayına girer.

`app-ads.txt` AdMob için gerekli, silme.
İletişim: mail@blink4app.com
