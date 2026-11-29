# 03 — Vergleich: Ist vs. Soll

**Stand:** 29.11.2026 · Ist-Werte aus `_research/facts.json`, Soll-Werte aus dem Prototyp in `site/`
(messbar, siehe `04-ci.md`).

---

## 1. In einem Satz

Die alte Seite ist eine **Weiterleitung auf einen Baukasten mit Anmeldemaske, 2,4-MB-Bild und
falschem Canonical**; die neue Seite ist **eine statische, barrierefreie, 60-KB-Site auf der eigenen
Domain**, die ohne Cookies, ohne Banner und ohne Fremdsysteme auskommt.

---

## 2. Kennzahlen

| Kennzahl | Ist | Soll | Faktor |
| --- | --- | --- | --- |
| Erreichbarkeit (Seite statt Login) | 72,5 % der Aufrufe | 100 % | – |
| Transportverschlüsselung | HTTPS → **HTTP** | HTTPS erzwungen, HSTS | – |
| Seitengewicht Startseite (Desktop) | ~3.100 KB | ≤ 60 KB | **~50 ×** |
| Größtes Einzelasset | 2.461 KB (PNG) | 0 KB Bild above the fold | – |
| JavaScript | 494 KB, 11 Bibliotheken (u. a. jQuery 1.7) | **0 KB** | – |
| CSS | 79 KB aus 5 Dateien | ~15 KB, 1 Datei | 5 × |
| Externe Requests | ~19 (strato-editor.com, web4business) | **0** | – |
| TTFB | 1,06–1,55 s | < 200 ms (statisch, Cache) | ~7 × |
| HTTP-Protokoll | HTTP/1.1 | HTTP/2 oder /3 (hostabhängig) | – |
| Cookies vor Einwilligung | 2 (`beng_lb_node`, `beng_proxy_session`) | 0 | – |
| Cookie-Banner | vorhanden, verdeckt Inhalt | nicht nötig | – |
| Security-Header | keine | HSTS, CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` | – |
| Canonical | fremde Domain (`15761594454.web4business.net`) | eigene Domain, selbstreferenziell | – |
| Meta-Description | 1 × für alle 28 Seiten | 15 × individuell | – |
| `<h1>` pro Seite | 2–3 | genau 1 | – |
| `lang`-Attribut | fehlt | `de` | – |
| Strukturierte Daten | keine | `Notary`, `Person`, `BreadcrumbList` | – |
| Favicon | leeres `data:`-URI | SVG + PNG + Apple-Touch | – |
| 404-Seite | 236 Byte Serverfehler | gebrandet, mit Wegen zurück | – |
| Alt-URLs | – | 23 × 301 auf neue Ziele | – |
| Defekte externe Links | 4 | 0 (CI-geprüft) | – |
| Barrierefreiheit: Fokus | `a{outline:0}` | sichtbarer 3-px-Ring | – |
| Barrierefreiheit: Bilder | 15 × `alt=""` | SVG-Deko `aria-hidden`, Inhaltsbilder beschrieben | – |
| Barrierefreiheit: Landmarks | keine | `header/nav/main/footer` + Skip-Link | – |
| Mobile 390 px | horizontal abgeschnitten | vollständig, 1 Spalte, kein H-Scroll | – |
| Datenschutzseite | keine (Link → Impressum) | eigene, zustandsbezogene Seite | – |
| ODR-Hinweis | toter Link (404) | ersetzt, mit Rechtsstand 07/2025 | – |
| Pflege | Baukasten-Editor, Änderungen unsichtbar | Datei + Commit + CI | – |
| Deployment | Klicks im Anbieter-Panel | Pipeline, reproduzierbar, Rollback | – |
| Abhängigkeit vom Anbieter | vollständig (Domain → Fremdhost, canonical → Fremddomain) | keine (reine Dateien) | – |

---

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
| Undokumentierte Baukasten-Konfiguration, Login-Maske als Zufallsbefund | 15 HTML-Dateien, 1 CSS-Datei, 1 `.htaccess`, alles im Git |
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
