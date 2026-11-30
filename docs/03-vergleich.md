# 03 — Vergleich: Ist vs. Soll

**Stand:** 30.11.2026 · Ist-Werte aus `_research/facts.json`, Soll-Werte aus dem Prototyp in `site/`
(messbar, siehe `04-ci.md`).

---

## 1. In einem Satz

Die alte Seite ist eine **Weiterleitung auf einen Baukasten mit Anmeldemaske, 2,4-MB-Bild und
falschem Canonical**; die neue Seite ist **eine statische, barrierefreie 30-KB-Site auf der eigenen
Domain**, die ohne Cookies, ohne Banner, ohne JavaScript und ohne Fremdsysteme auskommt.

---

## 2. Kennzahlen

Ist-Werte: Messung vom 29.11.2026 (`_research/facts.json`). Soll-Werte: **gemessen** am Prototyp
in `site/` (`npm run verify`, `npm run a11y`, Lighthouse), nicht geschätzt.

| Kennzahl | Ist | Soll (gemessen) | Faktor |
| --- | --- | --- | --- |
| Erreichbarkeit (Seite statt Login) | 72,5 % der Aufrufe | 100 % | – |
| Transportverschlüsselung | HTTPS → **HTTP** | HTTPS erzwungen, HSTS (`max-age=31536000`) | – |
| Seitengewicht (HTML + CSS + Assets) | ~3.100 KB | **33–44 KB** | **~70–90 ×** |
| Größtes Einzelasset | 2.461 KB (PNG-Hero) | 23 KB (CSS); Hero ohne Bild | – |
| JavaScript | 494 KB, 11 Bibliotheken (jQuery 1.7 u. a.) | **0 Byte** | – |
| CSS | 79 KB aus 5 Dateien | 23,3 KB, 1 Datei | 3,4 × |
| Externe Requests | ~19 (strato-editor.com, web4business) | **0** | – |
| TTFB | 1,06–1,55 s | statisch (kein Server-Rendering) | – |
| LCP mobil (Lighthouse, lokal) | – | **~0,9 s** | – |
| CLS | – | **0,000** | – |
| Lighthouse mobil | – | **100 / 100 / 100 / 100** | – |
| Cookies vor Einwilligung | 2 | **0** | – |
| Cookie-Banner | vorhanden, verdeckt Inhalt | nicht nötig | – |
| Security-Header | keine | HSTS, CSP (ohne Fremdquellen), `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` | – |
| Canonical | fremde Domain (`15761594454.web4business.net`) | eigene Domain, selbstreferenziell (17 Seiten geprüft) | – |
| Meta-Description | 1 × für alle 28 Seiten | 17 × individuell, 140–160 Zeichen | – |
| `<h1>` pro Seite | 2–3 | genau 1 | – |
| `lang`-Attribut | fehlt | `de` | – |
| Strukturierte Daten | keine | `WebSite`, `Notary`, `Person`, `Service` (6), `WebPage`, `BreadcrumbList` — valides JSON, CI-geprüft |
| Antwortblöcke unter der H1 | keine | 6 (Leistungsseiten), je 3–4 belegbare Fakten |
| AI-Crawler | keine eigene Kontrolle (fremde robots.txt) | explizit erlaubt (Google, Bing, OpenAI, Perplexity, Anthropic), `llms.txt` | – |
| Favicon | leeres `data:`-URI | SVG + Apple-Touch-PNG | – |
| 404-Seite | 236 Byte Serverfehler | gebrandet, 3 Wege zurück | – |
| Alt-URLs | – | **25 × 301** (gegen Apache getestet) | – |
| Defekte externe Links | 4 | 0 (Wochenlauf) | – |
| Barrierefreiheit | `a{outline:0}`, keine Landmarks, `alt=""` | axe/WCAG 2.2 AA: **0 Verstöße** in 2 Viewports, 3-px-Fokusring, Skip-Link | – |
| Mobile 390 px | horizontal abgeschnitten | kein H-Scroll (per CDP gemessen: `scrollWidth = 390`) | – |
| Datenschutzseite | keine (Link → Impressum) | eigene, zustandsbezogene Seite | – |
| ODR-Hinweis | toter Link (404) | ersetzt, mit Rechtsstand 07/2025 | – |
| Pflege | Baukasten-Editor, Änderungen unsichtbar | Datei + Commit + CI-Gates | – |
| Deployment | Klicks im Anbieter-Panel | Pipeline, reproduzierbar, Rollback = Tag | – |
| Abhängigkeit vom Anbieter | vollständig (Domain → Fremdhost, canonical → Fremddomain) | keine (reine Dateien) | – |

## 3. Was sich für wen ändert

### Für Besucher

| Vorher | Nachher |
| --- | --- |
| Jeder 4. Aufruf: „Geschützter Bereich — bitte anmelden" | Seite erscheint |
| Adresszeile zeigt `571125261.swh.strato-hosting.eu`, „Nicht sicher" | `notar-drwingerter.de`, Schloss |
| Halber Bildschirm vom Cookie-Banner belegt | kein Banner |
| Auf dem Handy abgeschnittene Überschriften, horizontales Scrollen | einspaltig, lesbar, Telefonnummer antippbar |
| Fließtext in Link-Blau, unklare Klickziele | klare Hierarchie, eindeutige Links |
| Anfahrtskarte lädt nur nach Zustimmung (meist nie) | Adresse, Parkhinweis, Routenlink auf Klick |
| Formular verlangt Adresse und Telefon für eine Frage | Telefon, E-Mail, Portal — ohne Pflichtfeld-Berg |

### Für den Notar / das Büro

| Vorher | Nachher |
| --- | --- |
| Anfragen kommen über ein Formular mit 7 Pflichtfeldern, ungefiltert | Anfragen kommen telefonisch oder über das etablierte NotarNow-Portal |
| Keine Kontrolle über Canonical/Sitemap — Sichtbarkeit hängt am Anbieter | volle Kontrolle, versioniert |
| Änderung = Einloggen in Baukasten, Risiko unbeabsichtigter Layoutschäden | Änderung = Textdatei, Review, CI, Deploy |
| Kein Wissen, ob die Seite erreichbar ist | Monitoring + Pipeline, die Fehler vor dem Deploy findet |
| Datenschutzerklärung behauptet Falsches | Erklärung beschreibt, was tatsächlich passiert |

### Für die IT / den Dienstleister

| Vorher | Nachher |
| --- | --- |
| Undokumentierte Baukasten-Konfiguration, Login-Maske als Zufallsbefund | 18 HTML-Dateien, 1 CSS-Datei, 1 `.htaccess`, alles im Git |
| Kein Test, kein Rollback, kein Staging | CI mit 5 Gates, Staging, Rollback in Minuten |
| Abhängigkeit von `strato-editor.com`-Runtime | keine Runtime, keine Updates |

---

## 4. Risikovergleich

| Risiko | Ist | Soll |
| --- | --- | --- |
| Besucher sieht Anmeldemaske | **hoch** (27 %) | ausgeschlossen |
| Daten im Formular unverschlüsselt | **hoch** | kein Formular, Übertragung HTTPS |
| Falsche Datenschutzangaben | **hoch** | Angaben entsprechen der Technik |
| Abmahnung wegen Cookie/Consent | mittel | entfällt (keine Cookies) |
| Abmahnung wegen Impressum/ODR | mittel | behoben |
| SEO-Verlust durch falsches Canonical | **hoch, laufend** | behoben |
| Rankingverlust beim Umzug | – | durch 301-Map + Sitemap abgefedert |
| Ausfall durch Anbieter-Update | mittel | statische Dateien, kein Update nötig |
| Spam/Phishing im Notariatspostfach | mittel | Formular entfällt; DMARC als Empfehlung E6 |
| Unklare Bild-/Wappenrechte | mittel | neutrale Marke, keine Fremdbilder |
| Wartungsstau (Inhalte veraltet) | **hoch** (2023er-Text online) | Pflegeprozess + jährlicher Trigger |

---

## 5. Aufwand / Nutzen

| Position | Aufwand | Nutzen |
| --- | --- | --- |
| Nur P0 beheben (Login, HTTPS, Datenschutz, Formular) im Bestandssystem | 2–3 PT | Risiko weg, Optik bleibt Baukasten, SEO-Fehler bleiben |
| **Relaunch wie in `site/`** | 10–12 PT | alle P0/P1 weg, 50 × leichter, wartbar, unabhängig |
| Relaunch + Optionen E1–E9 | +3–6 PT | Bilder, Marke, Inhaltsausbau, E-Mail-Härtung |

**Empfehlung:** Relaunch. Die P0-Behebung im Baukasten ist Pflicht *sofort* (unabhängig vom Projekt),
aber sie löst die strukturellen Punkte (Canonical, Performance, A11y, Abhängigkeit) nicht.

---

## 6. Was bewusst gleich bleibt

* **Tonalität:** sachlich, höflich, ohne Werbesprache — passend zum Berufsrecht.
* **Leistungszuschnitt:** Immobilien, Unternehmen, Vererben, Schenken, Familie, Vorsorge.
* **Kontaktwege:** Telefon, Fax, E-Mail, NotarNow-Portal, Post.
* **Farbwelt:** Blau/Weiß als Grundstimmung (Vertrauen), nur präziser gesetzt.
* **Inhalte:** Die vorhandenen Texte sind gut und bleiben — gestrafft, nicht neu erfunden.

---

## 7. Kosten des Nichtstuns

* Rund **27 % der Besucher** sehen keine Website. Bei geschätzt 1.500 Besuchen/Monat sind das ~400
  verlorene Kontakte pro Monat — für ein Notariat mit Terminvergabepflicht ein direkter Umsatzfaktor.
* Der **Canonical-Fehler** läuft weiter: Rankings, die aufgebaut werden, landen auf einer
  Anbieter-Subdomain.
* Die **falsche Datenschutzerklärung** bleibt ein offenes Risiko, solange sie online ist.
* Jeder Monat mit dem 2,4-MB-Bild kostet Mobilnutzer spürbar Zeit — und die Bereitschaft, wiederzukommen.

---

## 8. Bildvergleich

Gleiche Breite (1440 px), gleiche Seite, gleicher Tag.

| Bestand | Neu |
| --- | --- |
| ![Startseite alt](../_research/shots/HOME-desktop.png) | ![Startseite neu](../_research/new-shots/start-desktop.png) |
| ![Leistungsseite alt](../_research/shots/IMMOBILIEN-desktop.png) | ![Leistungsseite neu](../_research/new-shots/immobilien-desktop.png) |
| ![Kontakt alt](../_research/shots/KONTAKT-desktop.png) | ![Kontakt neu](../_research/new-shots/notariat-desktop.png) |

Mobil (390 px):

| Bestand | Neu |
| --- | --- |
| ![Startseite alt mobil](../_research/shots/HOME-mobile.png) | ![Startseite neu mobil](../_research/new-shots/start-mobile.png) |

Die alten Aufnahmen stammen aus der Live-Seite (über den in `_research/proxy.py` dokumentierten
Zwischenweg, weil die Domain auf einen internen Host umleitet). Die neuen Aufnahmen sind per
Chrome DevTools Protocol mit echter Viewport-Emulation erzeugt (`tools/cdp-shot.mjs`).

Zusätzlich als Beleg für P0-1: `_research/shots/login-wall.png` — die Anmeldemaske, die rund jeder
vierte Besucher statt der Website sieht.
