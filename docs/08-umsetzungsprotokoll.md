# 08 — Umsetzungsprotokoll (Phase 2, 3 und H0)

**Zweck:** Zu jeder Position der Roadmap steht hier, *was genau* gebaut wurde, *warum so*, *wo* es
liegt und *wie* es geprüft ist. Das ist der Nachweis für die Abnahme — und die Landkarte für
spätere Änderungen.

---

## B1 — Designsystem

**Gebaut:** Eine CSS-Datei (`site/assets/css/style.css`, 17 KB) mit Tokens, Reset, Basis-Typografie,
Layout, den Komponenten (Rail, Register, Track, dunkle Bühne, Panels, Tabellen, Hinweise),
Zuständen, Print- und Reduced-Motion-Regeln.

| Entscheidung | Begründung |
| --- | --- |
| Farben als Custom Properties (`--ink`, `--paper`, `--accent`, `--focus`) | ein Ort für Änderungen, prüfbar per Kontrastrechner |
| Serifen-Überschriften, Sans-Fließtext, beides Systemschriften | Gravitas ohne Web-Font; 0 Byte, kein Consent |
| Fluide Typografie mit `clamp()` | keine Breakpoint-Sprünge, Lesbarkeit von 320 bis 1920 px |
| „Haarlinien-Grid" (1 px Abstände auf Linienfarbe) statt Schatten | ruhige, amtliche Anmutung; druckt sauber |
| Papierrippung (1 px/5 px, 2,6 %) auf dem Body + Lichtverlauf auf Beige | Flächen wirken wie Papier statt wie Leinwand; 0 Byte Bildlast |
| Abschnitts-Rail mit Index (01–04), Register statt Karten, dunkle Bühne für den Ablauf | Rhythmus aus Hell/Dunkel statt gleichförmiger Bänder |
| Fokusring 3 px / 2 px Offset, nie `outline: 0` | WCAG 2.4.7 und 2.4.11 |

**Geprüft:** `npm run lint:css` (0 Fehler), axe-Kontrastprüfung in beiden Viewports.
**Abnahme:** Alle Komponenten sind in mindestens einer Seite verwendet; keine ungenutzten
Selektoren mit Substanz.

---

## B2 — Seitenaufbau

**Gebaut:** 18 HTML-Dokumente (17 Inhaltsseiten + 404) mit identischem Kopf- und Fußbereich.

```
/ · /leistungen/ (+6) · /kosten/ · /notar/ · /notar/team/ · /notariat/
/formulare/ · /links/ · /impressum/ · /datenschutz/ · /barrierefreiheit/ · /404.html
```

**Geprüft:** Kopf- und Fußbereich sind über alle 18 Dokumente byte-identisch (Hash-Vergleich,
`aria-current` normalisiert). Interne Links, Anker und Canonicals: 495 geprüft, 0 Fehler.
**Bewusste Schuld:** Die Navigation ist in 18 Dateien dupliziert. Bei 18 Seiten ist das billiger als
ein Generator; `npm run check:links` findet jede vergessene Verlinkung. Wenn die Seite auf > 30
Dokumente wächst, ist ein Include-Mechanismus (SSI) oder Generator die richtige Antwort — dann aber
mit CI-Prüfung „generiert == committet".

---

## B3 — Inhaltsmigration

**Gebaut:** Alle sechs Leistungstexte, Vita, Team, Kosten, Links und Kontakt aus der Bestandsseite
übernommen, gekürzt und in semantische Struktur gebracht (eine `h1`, `h2`-Gliederung, Listen statt
Absatzwüsten).

| Vorher | Nachher |
| --- | --- |
| Absätze mit weichen Trennzeichen (­) aus dem Editor | normale deutsche Texte, korrigierte Trennungen |
| „Telefonische Erreichbarkeit" doppelt auf jeder Seite | einmal auf `/notariat/`, Kurzform im Footer |
| „Büro geschlossen 27.12.2023–30.12.2023" | entfernt, `<!-- PRUEFEN -->`-Platz für aktuelle Schließzeiten |
| Link „Datenschutzerklärung" → Impressum | eigene Seite |
| Dritte Linksammlung „Weitere nützliche Adressen" | eine Seite `/links/` mit drei Gruppen und geprüften URLs |

**Geprüft:** Kein Text wurde inhaltlich neu erfunden; Aussagen stammen aus dem Bestand oder sind
allgemein bekannt (GNotKG, BNotO). Was geändert wurde, ist redaktionell (Kürzung, Reihenfolge).
**Offen:** Freigabe der Texte durch den Notar (inhaltliche Verantwortung).

---

## B4 — Rechtstexte

**Gebaut:**
* `site/impressum/index.html`: § 5 DDG, Berufsbezeichnung, Kammer (Adresse/Kontakt), Aufsichtsbehörde,
  berufsrechtliche Regelungen, Berufshaftpflicht (Versicherer, räumlicher Geltungsbereich), USt-IdNr.,
  Verantwortlicher, Haftung, Urheberrecht.
* `site/datenschutz/index.html`: Verantwortlicher, DSB, Server-Logs mit Rechtsgrundlage und Frist,
  Hosting/AVV, Kontaktaufnahme, ausdrücklicher Hinweis „keine Cookies, keine Analyse, keine
  Einbettungen", externe Links inkl. LegalNow GmbH, Betroffenenrechte, Beschwerdestelle (LfDI BW),
  TLS-Hinweis.
* ODR-Hinweis ersetzt: Plattform zum 20.07.2025 eingestellt (VO (EU) 2024/3228), Verweis auf die
  Aufsichtsbehörde, Aussage zur Verbraucherschlichtung.

**Warum so:** Die alte Erklärung behauptete Dinge, die technisch nicht zutrafen (TLS, Google Fonts,
Statistik). Die neue beschreibt ausschließlich, was diese Website tatsächlich tut — das ist die
einzige Variante, die einer Prüfung standhält.

**Geprüft:** `npm run budget` erzwingt die Pflichtabschnitte (Kammer, Aufsichtsbehörde,
Berufsbezeichnung, Haftpflicht, USt-IdNr.; Verantwortlicher, Logfiles, Rechte, Aufsichtsbehörde).
**Offen (blockierend für Livegang):** drei `<!-- PRUEFEN -->`-Marker
(1) VSBG-Formulierung, (2) DSB-Bestellung, (3) Hoster/AVV konkret benennen.

---

## B5 — SEO und strukturierte Daten

**Gebaut:**
* 17 individuelle Titles (≤ 71 Zeichen) und Descriptions (140–160 Zeichen),
* selbstreferenzielle Canonicals auf allen Inhaltsseiten,
* `Notary`-JSON-LD (Adresse, Telefon, Fax, Öffnungszeiten, `areaServed`, `employee`),
  `Person`-JSON-LD auf `/notar/`, `BreadcrumbList` auf allen Unterseiten,
* `sitemap.xml` (17 URLs, `lastmod`), `robots.txt` mit Sitemap auf eigener Domain,
* Open Graph + Twitter Card mit 1200 × 630-Bild (`og.png`),
* Favicon als SVG, Apple-Touch-Icon als PNG, `theme-color`.

**Geprüft:** `tools/check-links.mjs` validiert Canonical-Pfad, Sitemap-Vollständigkeit und
Ankerziele; `tools/check-budget.mjs` parst jeden JSON-LD-Block (valides JSON). Lighthouse SEO = 100.
**Erweiterung:** B9 ergänzt den Entity-Graph, `Service`-/`WebPage`-Knoten und die AI-Crawler-Policy.
**Offen:** Nach Livegang Search Console, Sitemap einreichen, 404-Report beobachten (D3).

---

## B6 — Performance

**Gebaut:** Kein Bild above the fold, ein CSS, kein JS, keine Fremdrequests, HTTP-Caching-Regeln
(Assets 1 Jahr, HTML `must-revalidate`), Kompression an.

| Messung | Wert |
| --- | --- |
| HTML pro Seite | 3,6–11,8 KB |
| HTML + CSS + Icons pro Seite | 33–44 KB |
| Lighthouse mobil | 100 / 100 / 100 / 100 |
| LCP (lokal) | ~0,9 s |
| CLS | 0,000 |

**Geprüft:** `npm run budget` (harte Grenzen 25 KB HTML / 90 KB Seite / 0 Byte JS),
Lighthouse-Budgets in `.lighthouserc.json`.

---

## B7 — Barrierefreiheit

**Gebaut:** `lang="de"`, Skip-Link, Landmarks (`header`, `nav`, `main`, `footer`), eine `h1`,
sichtbarer Fokus, 44-px-Ziele, `prefers-reduced-motion`, Tabellen mit `th scope`, Kontraste ≥ 4,5:1,
keine Inhalte hinter Hover, kein Modal, kein Overlay. Mobile ohne horizontales Scrollen.

**Geprüft:** `npm run a11y` — axe 4.14, WCAG 2.0/2.1/2.2 AA, 18 Seiten × 2 Viewports, 0 Verstöße.
Zusätzlich manuell: Tastaturdurchlauf (Tab-Reihenfolge, Fokus sichtbar), Zoom 200 %, `scrollWidth`
per CDP geprüft.

**Offen:** Screenreader-Stichprobe mit VoiceOver/NVDA durch eine echte Nutzerin oder einen echten
Nutzer — automatische Prüfungen ersetzen das nicht.

---

## B8 — Progressive Enhancement

**Gebaut:** **0 Byte JavaScript.** Die Navigation ist eine umbrechende Linkliste, die auf 390 px
zweizeilig erscheint. Kein Menü-Knopf, kein `<details>`, kein Zustand.

**Warum:** Ein Hamburger-Menü ist eine Interaktionshürde für genau die Zielgruppe (60+), die diese
Seite nutzt. Sechs Links passen auch mobil sichtbar. Das entfällt: Fokusfallen, `aria-expanded`-Bugs,
JS-Ausfälle, 40 Zeilen Code, die niemand wartet.

**Geprüft:** Bedienung mit deaktiviertem JavaScript (trivial: es gibt keins), Tastatur, 390/768/1440 px.

---

## B9 — GEO/AEO-Fundament (H0)

**Gebaut:** Die Maßnahmen A1–A6 aus `11-seo-geo-aeo-llmo.md` §6.1, vollständig protokolliert in
`12-h0-umsetzung.md`.

* **Entity-Graph** auf der Startseite: `WebSite`, `Notary`, `Person` (gemeinsame `@id` mit `/notar/`),
  `OfferCatalog` mit sechs Leistungen; `areaServed` Stadt + Landkreis Heilbronn.
* **Leistungsseiten:** je ein `Service`- und `WebPage`-Knoten (`dateModified`), dazu der Antwortblock
  „Auf einen Blick“ mit vier Fakten direkt unter der H1 und zwei zusätzliche interne Links
  (Kosten, Formulare).
* **Personenseite:** `Person` um `url`, `image`, `alumniOf`, `memberOf` ergänzt, plus `WebPage`-Knoten.
* **Crawler-Policy:** `robots.txt` mit expliziten Gruppen für Such-/Antwortmaschinen und
  Trainings-Crawler; `llms.txt` als Kurzprofil.
* **Gestaltung:** `.glance`-Komponente, Cache-Version `2026-11-30-3`.

| Entscheidung | Begründung |
| --- | --- |
| `sameAs` bewusst weggelassen | Es gibt noch keine verifizierte Profil-URL (GBP, `notar.de`); erfundene URLs wären schlechter als keine. Nachtrag nach E5. |
| Kein `FAQPage` in H0 | Die FAQ-Inhalte fehlen noch (E3); leeres Markup wäre Schema-Stuffing. |
| `llms.txt` ohne Erwartung | Google nutzt die Datei nicht, es gibt keinen messbaren Effekt. 30 Zeilen Hygiene, kein Projekt. |
| Kein `AggregateRating` | Selbst erhobene Bewertungen sind laut Google-Richtlinien unzulässig und berufsrechtlich heikel. |
| Antwortblock ohne eigene `h2` | Keine Verschiebung der Dokumentstruktur, keine zusätzliche Landmark für Screenreader. |
| Keine neuen Rechtsaussagen | Die Blöcke fassen vorhandene Seitentexte zusammen; Gebühren und Fristen bleiben E3/B3 vorbehalten. |

**Geprüft:** `npm run verify` (HTML, CSS, Budgets, 506 interne Links), `npm run a11y` (0 Verstöße,
2 Viewports), `npm run lhci` (5 URLs × 3 Läufe, alle Assertions). Budget: HTML max. 16,7 KB,
Seite max. 43,5 KB, CSS 23,3 KB, JS 0 B. Sichtprüfung 1280 px und 390 px.
**Abnahme:** 6 von 6 Leistungsseiten mit Antwortblock; 3 statt 1 JSON-LD-Knoten auf der Startseite;
Crawler-Policy explizit; alle Gates grün.
**Offen:** `sameAs` (E5), FAQ/Checklisten/Gebührentabelle (E3/B1–B3), Messung (E8/C1–C3).

---

## C1 — CI-Pipeline

**Gebaut:** `.github/workflows/ci.yml` mit vier Jobs (Details in `04-ci.md` §10):
`statisch` (HTML, CSS, Budgets, Links), `barrierefreiheit` (axe, 2 Viewports),
`lighthouse` (Budgets), `serverregeln` (Apache 2.4 + echte `.htaccess`, 36 Checks).

**Geprüft:** lokal identisch ausgeführt — 0 Fehler in allen Gates.

---

## C2 — Deployment

**Gebaut:** `.github/workflows/deploy.yml` — prüft erneut, spiegelt `site/` per SFTP (`lftp mirror
--reverse --delete`), danach Smoke-Test inkl. `tools/check-redirects.sh`. Staging bei Push auf
`main`, Produktion nur manuell über Environment mit Reviewer.

**Geprüft:** Trockenlauf lokal (lftp-Syntax, Pfadvariablen), Smoke-Test-Skript gegen Apache.
**Offen:** Secrets und Environment-Regeln im GitHub-Repository setzen (`04-ci.md` §6).

---

## C3 — Serverkonfiguration

**Gebaut:** `site/.htaccess` — HTTPS/www in einem 301, 25 Alt-URL-Regeln (mit Anker-Zielen),
Sicherheits-Header (HSTS, CSP ohne Fremdquellen, `nosniff`, `Referrer-Policy`, `Permissions-Policy`,
`X-Frame-Options`), Caching, Kompression, `ErrorDocument 404`.

**Geprüft:** echte Apache-2.4-Instanz mit `AllowOverride All`:
25 × 301 mit korrektem `Location` (inkl. Fragment), 10 × 200, 1 × 404, 4 Header — 0 Fehler.
Der Test läuft mit `-D SKIP_CANONICAL`, damit die TLS-Umleitung die Map nicht überdeckt.

---

## C4 — Betrieb

**Gebaut (Dokument):** `05-hosting-und-uebergabe.md` §6–7 — Monitoring-Tabelle, Backup-/Restore-Weg
(Git-Tag + `lftp`), Pflege-Kochbuch, RACI, monatliche/jährliche Routinen.
**Offen:** Monitoring-Konto anlegen, Alert-Empfänger eintragen, erster Quartalsbericht.
