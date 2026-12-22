# myrta.me

Zrodlo strony [myrta.me](https://myrta.me). Statyczny HTML, bez buildu i bez frameworka.

## Deploy

Hosting: OVH, Apache. Pliki wgrywane bezposrednio na serwer.
Plik `.htaccess` obsluguje przekierowanie na HTTPS, kanoniczny adres bez www,
naglowki bezpieczenstwa (HSTS, CSP), cache assetow i kompresje gzip.

CSP: `script-src 'self'` plus hash SHA-256 jedynego skryptu inline (wizytowka.html). Wszystkie inne skrypty leza w `assets/`.
Zadnych atrybutow `onclick=` w HTML. Po zmianie skryptu inline `scripts/check-site.py` zglosi nowy hash do wpisania w `.htaccess`.
Gating artykulow po dacie zostal usuniety: cala seria AI jest publiczna od 17.08.2026.

## Struktura

| Plik | Co to |
|---|---|
| `index.html`, `en.html` | strona glowna PL i EN (projekt "Konkret", od v110) |
| `artykuly.html`, `articles.html` | lista artykulow PL i EN |
| `art-*.html`, `en-art-*.html` | artykuly PL i EN; seria `art-ai-*` jest tylko po polsku |
| `mapa.html`, `mapa-en.html` | mapa kompetencji PL i EN |
| `ksiazka.html` | podstrona ksiazki |
| `orpr/index.html`, `orpr/en.html` | podstrona o standardzie ORPR, PL i EN |
| `wizytowka.html` | stara wersja strony (zart, link na 404) |
| `404.html` | strona bledu |
| `Rafal-Myrta.vcf` | wizytowka do zapisania w telefonie |
| `.htaccess` | konfiguracja Apache; przekierowuje tez stare adresy `?lang=en` i `mapa-light.html` |
| `assets/konkret.css`, `konkret-pl.js`, `konkret-en.js` | strona glowna |
| `assets/press.css`, `artykul.js`, `lista.js`, `mapa.css`, `mapa-pl.js`, `mapa-en.js` | podstrony |
| `og/` | obrazy podgladu linkow, generowane przez `scripts/make-og.js` |
| `scripts/check-site.py` | kontrola: linki, ID, alt, JS, sitemap, wersje assetow, dlugosci title/description, JSON-LD, og:image, CSP |
| `scripts/make-og.js` | generator obrazow podgladu i ikon (Playwright) |
| `robots.txt`, `sitemap.xml` | SEO |

Po zmianie pliku w `assets/` podbij `?v=` tego pliku we wszystkich stronach, ktore go laduja: serwer kaze przegladarkom trzymac CSS i JS przez miesiac.
