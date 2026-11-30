# site/ — die ausgelieferte Website

Dieses Verzeichnis ist **exakt** das, was auf den Server gehört. Kein Build, kein Bundler,
kein `dist/`. Wer eine Datei hier ändert, ändert die Website.

## Struktur

```
site/
├── index.html                 Startseite
├── 404.html                   Fehlerseite
├── .htaccess                  HTTPS, Header, Caching, 301-Map, 404
├── robots.txt
├── llms.txt                   Kurzprofil für Sprachmodelle (optional, ohne Ranking-Wirkung)
├── sitemap.xml
├── assets/
│   ├── css/style.css          eine Datei, alle Komponenten
│   ├── img/                   favicon.svg, apple-touch-icon.png, og.png
│   └── README.md              Bildvorgaben
├── leistungen/{…}/index.html  sechs Leistungsseiten + Übersicht
├── notar/{index,team/index}.html
├── notariat/ formulare/ links/ kosten/
├── impressum/ datenschutz/ barrierefreiheit/
```

## Vorschau bauen (GitHub Pages, noindex)

```bash
npm run preview        # erzeugt _preview/ mit noindex, gesperrter robots.txt, ohne Sitemap
npm run preview:serve  # http://localhost:8081
```

`_preview/` ist ein **Artefakt**, kein Quelltext: Änderungen immer in `site/` machen.

## Zweite Darstellung „Warm“ (Themenwechsel ohne JavaScript)

Im Kopfbereich jeder Seite sitzt ein kleiner Wechsler **„Darstellung · Klassisch / Warm“**.
Er schaltet rein über CSS zwischen zwei Bildsprachen um — ohne JavaScript, ohne Cookie:

* **Klassisch** (Standard): die bisherige, kühle Navy-/Messing-Optik.
* **Warm** (Anker `#theme-warm`): wärmere Terracotta-/Cremetöne, weichere Flächen und
  sieben SVG-Platzhalter-Motive (Hero + je ein Leistungsfeld), an deren Stelle später echte
  Fotos treten.

Technik: `<meta id="theme-warm">` im `<head>` jeder Seite + CSS-Selektor
`html:has(meta#theme-warm:target) { … }` (siehe `assets/css/style.css`, Abschnitt 11). Der
Wechsel ist bewusst ein reines URL-Anker-Feature; er persistiert nicht über Seitenwechsel
hinweg und setzt `:has()` voraus (alle aktuellen Browser). Ohne `:has()` bleibt die Seite
korrekt im Klassik-Thema lesbar.

## Lokal ansehen

```bash
cd site && python3 -m http.server 8080
# → http://localhost:8080
```

Ein `file://`-Aufruf funktioniert teilweise, aber absolute Pfade (`/assets/…`) brauchen
einen Server — deshalb immer über `http://localhost`.

## Vor jeder Veröffentlichung

```bash
npm ci
npm run verify      # HTML, CSS, Budgets, interne Links/Anker/Canonicals
npm run a11y        # axe in Desktop- und Mobil-Viewport
npm run lhci        # Lighthouse-Budgets
```

## Regeln für Änderungen

1. **Keine externen Ressourcen.** Kein CDN, keine Web-Fonts, kein Tracking, keine Embeds.
   Externe Ziele nur als `<a href>` (öffnet auf Klick).
2. **Kein JavaScript.** Navigation und Layout funktionieren ohne; das bleibt so.
3. **Jede Seite braucht:** `lang="de"`, genau eine `<h1>`, Title ≤ 60 Zeichen,
   Description 140–160 Zeichen, selbstreferenziellen Canonical.
4. **Bilder** nur mit `width`/`height` und `alt`; Budgets siehe `assets/README.md`.
5. **Rechtstexte** enthalten `<!-- PRUEFEN -->`, solange sie nicht fachlich freigegeben sind.
   Auf `main` bricht die Pipeline bei offenen Markern ab.
6. **Neue Seite:** Ordner mit `index.html`, Eintrag in `sitemap.xml`, Link in Navigation *und*
   Footer, danach `npm run check:links`.
7. **Öffnungszeiten** stehen an drei Stellen: `index.html` (Hero-Karte + Kontaktabschnitt),
   `notariat/index.html` (zwei Tabellen) und im JSON-LD in `index.html`. Alle prüfen.
8. **Cache-Version bumpen, sobald sich das CSS ändert.** In `assets/css/style.css` steht in
   Zeile 2 `/* version: JJJJ-MM-TT-N */`; jeder `<link rel="stylesheet">` muss denselben Wert als
   `?v=…` tragen. `npm run budget` bricht ab, wenn beides auseinanderläuft — sonst sehen Besucher
   bis zu einem Jahr altes CSS (Assets werden mit `max-age=31536000` ausgeliefert).

## Was hier bewusst fehlt

* Kein Cookie-Banner (es werden keine Cookies gesetzt).
* Kein Kontaktformular (siehe `docs/02-soll-konzept.md` §5, Kontaktwege).
* Keine Karte als Einbettung (nur ein Link zu OpenStreetMap).
* Keine Bildergalerie (keine Rechte, kein Nutzen).
