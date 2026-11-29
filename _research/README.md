# Beweismittel & Methodik

Alles hier ist reproduzierbar und wurde am **29.11.2026** erhoben. Ziel: keine Behauptung
in den Dokumenten ohne Beleg.

## Was wie erhoben wurde

| Frage | Methode | Datei / Ergebnis |
| --- | --- | --- |
| Welche Seiten gibt es? | Crawl ab Startseite, nur interne Links, 300 ms Delay | `crawl.py` → `raw/*.html`, `raw/crawl.json` |
| Welche Inhalte stehen drauf? | HTML → Text-Extraktion (`html.parser`) | `extract.py` → `content/*.txt`, `content/index.json` |
| Wie sieht es aus? | Chrome headless, 1440 px & 390 px | `shots/*-desktop.png`, `shots/*-mobile.png` |
| Was passiert bei echtem Browser-Aufruf? | Chrome headless auf `https://notar-drwingerter.de/` | `shots/login-wall.png` (Anmeldeschranke!) |
| Wie schnell ist der Server? | 3 × `curl` mit Cache-Buster, TTFB | `facts.json → verfuegbarkeit.ttfb_s` |
| Wie viel laden die Seiten? | alle `src`/`href`-Assets der Startseite nachgeladen, Bytes summiert | `facts.json → performance` |
| Wie broken sind die Links? | 37 externe Links per HTTP geprüft | `facts.json → seo.broken_external_links` |
| Wo liegt die Seite? | DNS (A/NS/MX/TXT), whois, TLS-Zertifikat, HTTP-Header, Absprungziele | `facts.json → hosting` |
| Wie oft kommt die Anmeldeschranke? | 40 Requests auf `/`, Status + Location gezählt | `facts.json → verfuegbarkeit` |

## Warum `proxy.py` existiert

`https://notar-drwingerter.de/` antwortet mit **301 auf `http://571125261.swh.strato-hosting.eu/`**.
Chrome verweigert den direkten Aufruf dieser internen HTTP-Adresse (kein TLS, blockiert).
Damit Screenshots die *echte* Seite zeigen und nicht die Fehlerseite, cached `proxy.py`
die Seite unter `http://127.0.0.1:8099` (Host-Header bleibt der Strato-Vhost).

```bash
python3 _research/proxy.py &        # Port 8099
curl -s http://127.0.0.1:8099/ | head
```

`assets/` enthält die Original-Dateien (Logo, Wappen, Hero-Foto), die für die Bewertung
der Bildqualität heruntergeladen wurden — **nicht** für die neue Seite (Rechteklärung offen).

## Grenzen der Erhebung

* Kein Zugriff auf Suchmaschinen-Impressionen (Search Console), keine Analytics-Daten
  des Bestandssystems, kein Zugriff auf das Strato-/web4business-Konto.
* Labormessungen (headless Chrome, ein Standort), keine Felddaten (CrUX). Die Aussagen
  zu Ladezeit sind deshalb bewusst als *Ursachen* (2,4 MB PNG, 1,1–1,6 s TTFB) formuliert.
* Rechtliche Bewertungen sind fachliche Einschätzung, keine Rechtsberatung.
  Markierungen `<!-- PRUEFEN -->` in `site/` zeigen, was vor Livegang zu prüfen ist.
