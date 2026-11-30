# 02 — Soll-Konzept: die neue Website

**Stand:** 29.11.2026 · **Umsetzung:** `site/` (lauffähig, klickbar)
**Leitidee:** Eine Seite, die in fünf Sekunden beantwortet, *wer* hier arbeitet, *wo* er arbeitet,
*wie* man ihn erreicht — und die auf dem Handy im Zug genauso gut funktioniert wie am Schreibtisch.

---

## 1. Ziele und Nicht-Ziele

### Ziele

| # | Ziel | Messbar an |
| --- | --- | --- |
| Z1 | Erreichbarkeit ohne Hürden | 100 % der Aufrufe liefern die Seite (kein Login, keine Fehlerseite) |
| Z2 | Vertrauen in 5 Sekunden | Name, Funktion, Ort, Telefonnummer im ersten Viewport (mobil) |
| Z3 | Rechtssicherheit | Impressum + Datenschutz vollständig, keine falschen Aussagen, keine Drittanbieter |
| Z4 | Geschwindigkeit | ≤ 60 KB HTML+CSS pro Seite, LCP < 1,5 s mobil, 0 externe Requests |
| Z5 | Barrierefreiheit | WCAG 2.2 AA, axe 0 Verstöße (Desktop + Mobil), voll per Tastatur bedienbar |
| Z6 | Auffindbarkeit | Canonicals, Title/Description je Seite, Entity-Graph (`WebSite`/`Notary`/`Person`/`Service`), Antwortblöcke, Sitemap |
| Z7 | Pflegbarkeit | Inhaltsänderung = eine HTML-Datei bearbeiten, ein Commit, CI prüft, Deploy |
| Z8 | Datenschutz by Design | Keine Cookies, kein Tracking, keine Einbettungen → kein Banner nötig |

### Nicht-Ziele (bewusst)

* Keine Terminbuchung online (rechtlich/organisatorisch nicht gewünscht, persönlicher Kontakt ist Teil des Amtsverständnisses).
* Kein CMS, keine Datenbank, kein Login, kein Mandantenportal.
* Keine Blog-/News-Funktion zum Start (Inhalte dafür fehlen; optional als E3).
* Keine Bildwelt aus Stockfotos. Lieber typografisch stark als fremd bebildert.

---

## 2. Zielgruppen und Situationen

| Persona | Situation | Was sie in 10 Sekunden braucht |
| --- | --- | --- |
| **Immobilienverkäufer:in** (45–70) | Hausverkauf steht an, sucht „Notar Heilbronn Grundstückskaufvertrag" | Bestätigung der Zuständigkeit, Hinweis auf Kosten, Telefonnummer |
| **Erbengemeinschaft** (35–65) | Erbfall, Erbschein/Testament, oft emotional | klare Sprache, keine Paragrafenwand, „was bringe ich mit?" |
| **Unternehmer:in / GmbH** (35–60) | Gründung, Anteilsübertragung, Handelsregister | Verlässlichkeit, Termin, Formulare |
| **Vorsorgewillige** (50+) | Vollmacht, Patientenverfügung, Testament | Erklärung des Unterschieds, einfacher Einstieg |
| **Ehepaar** | Ehevertrag, Scheidung, Zugewinn | Diskretion, neutrale Formulierung |
| **Zuweiser** (Steuerberater, Makler, Bank, Rechtsanwalt) | braucht schnell Kontaktdaten und Formulare | Adresse, Fax, E-Mail, Formularportal, Öffnungszeiten |

Konsequenz für die Struktur: **Leistungen nach Lebenslage**, nicht nach Rechtsgebiet. Die
Navigation heißt deshalb „Immobilien / Unternehmen / Vererben / Schenken / Familie / Vorsorge" —
so wie die Bestandsseite es schon richtig macht. Das wird beibehalten, nur besser sortiert.

**Nutzungskontext:** überwiegend mobil, oft in einer Entscheidungssituation, oft ohne Geduld.
Deshalb: Telefonnummer als klickbarer `tel:`-Link, keine Karussells, keine Overlays, kein Cookie-Banner.

---

## 3. Informationsarchitektur

```
/                                Startseite — Wer, Wo, Was, Kontakt
├── /notar/                      Person: Dr. Alexander Wingerter (Vita, Schwerpunkte)
│   └── /notar/team/             Mitarbeiter: Notariatsassessorin/-assessor
├── /leistungen/                 Übersicht der sechs Tätigkeitsfelder
│   ├── /leistungen/immobilien/
│   ├── /leistungen/unternehmen/
│   ├── /leistungen/vererben/
│   ├── /leistungen/schenken/
│   ├── /leistungen/familie/
│   └── /leistungen/notfallvorsorge/
├── /kosten/                     Wertgebühren, Gebührensatz, Gebührenrechner, Beispiele
├── /notariat/                   Kontakt, Öffnungszeiten, Anfahrt, Parken
├── /formulare/                  Einstieg ins NotarNow-Formularportal (extern, gekennzeichnet)
├── /links/                      Register, Kammern, Verbände (kuratiert, geprüft)
├── /impressum/                  § 5 DDG, Kammer, Aufsicht, Berufsrecht, Haftpflicht
├── /datenschutz/                eigene Seite, zustandsbezogen
├── /barrierefreiheit/           Maßnahmen, Prüfverfahren, Feedback-Kanal
└── /404.html                    gebrandete Fehlerseite
```

**Regeln**

* URLs klein, mit Bindestrichen, ohne Umlaute, ohne Großbuchstaben, mit abschließendem `/`.
* Maximale Tiefe: 2 Ebenen. Die alte „LINKS/WEITERE-NUeTZLICHE-ADRESSEN"-Verschachtelung entfällt.
* Jede Seite hat genau **eine** `<h1>`, eine Brotkrümelzeile (Startseite ausgenommen) und einen
  klaren nächsten Schritt (Anrufen, Formular, Leistung lesen).
* Alte URLs werden per 301 auf die neue Entsprechung abgebildet (vollständige Tabelle in
  `05-hosting-und-uebergabe.md`, technisch in `site/.htaccess`).

### Seitensteckbriefe

| Seite | Zweck | Primäre Handlung | Länge |
| --- | --- | --- | --- |
| Startseite | Orientierung + Vertrauen | Anrufen | 4 Abschnitte, ~450 Wörter |
| /leistungen/ | Auswahl erleichtern | passende Leistung öffnen | Register mit 6 Zeilen + 1 Absatz |
| Leistungsdetail | erklären, Ängste nehmen | Anrufen / Formular | 300–450 Wörter, 4–6 Absätze |
| /kosten/ | Kostenangst vorwegnehmen | Gebührenrechner (extern) / Anrufen | ~500 Wörter |
| /notar/ | Person und Kompetenz | Kontakt | Vita als Liste |
| /notar/team/ | „Wer sitzt dort?" | Kontakt | kurz |
| /notariat/ | Anfahrt planen | Route öffnen / Anrufen | Tabelle + Adressblock |
| /formulare/ | Daten vorab liefern | Portal öffnen (extern) | 150 Wörter |
| /links/ | Orientierung im Registerwesen | externe Ziele | 3 Gruppen |
| /impressum/, /datenschutz/ | Pflicht | – | vollständig |
| /barrierefreiheit/ | Transparenz, Beschwerdeweg | Kontakt aufnehmen | 250 Wörter |
| 404 | zurückführen | Startseite / Kontakt | 40 Wörter |

---

## 4. Gestaltung

### Haltung

Zurückhaltend, präzise, „amtlich ohne Amtsschimmel". Kein Stockfoto-Lächeln, keine Goldgradienten,
keine Icon-Wolken. Die Gestaltung soll wirken wie ein gut gesetztes Schreiben: klare Hierarchie,
viel Weißraum, eine Farbe, eine Schriftfamilie mit Serifen für Überschriften.

### Farben

| Token | Wert | Verwendung | Kontrast auf Papier |
| --- | --- | --- | --- |
| `--ink` | `#152a45` | Fließtext, Überschriften | 13,6 : 1 |
| `--ink-soft` | `#4b5b6e` | Sekundärtext | 6,4 : 1 |
| `--paper` | `#fbfaf7` | Seitenhintergrund | – |
| `--paper-alt` | `#f2efe8` | Abschnittsflächen | – |
| `--brand` | `#152a45` | Kopfbereich, Buttons | 13,6 : 1 |
| `--accent` | `#8a6a2f` | Linien, Flächen, Buttons (nicht als Fließtext) | – |
| `--accent-text` | `#7a5c27` | kleine Texte (Eyebrow, Nummern) | 5,4 : 1 |
| `--line` | `#dcd6c9` | Trennlinien | – |
| `--focus` | `#0b63c5` | Fokusring (3 px, 2 px Offset) | 6,0 : 1 |

Alle Textkombinationen erreichen mindestens 4,5 : 1 (geprüft, siehe `site/README.md`).

### Typografie

* Überschriften: `ui-serif, Georgia, "Iowan Old Style", "Times New Roman", serif`
* Fließtext: `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
* **Keine Web-Fonts.** Null Bytes, null Drittanbieter, kein Fonts-Consent-Problem.
* Fluide Größen mit `clamp()`: `h1` 2,2–3,4 rem, Body 1,0625–1,125 rem, Zeilenlänge ≤ 68 Zeichen.
* Zeilenhöhe 1,6 im Text, 1,15 in Überschriften.

### Komponenten (alle in `site/assets/css/style.css`)

`skip-link` · `site-header` (Wortmarke + umbrechende Navigation) · `hero` · `lede` ·
**`rail`** (Abschnittskopf mit schmaler Randspalte und Nummer) · **`ledger`** (Leistungen als Register
mit Zeilen-Hover) · **`track`** (Ablauf als Linie mit Knoten) · **`band--ink`** (dunkle Bühne) ·
**`principles`** (vier Begriffe des Berufsstands) · `hours-table` · `contact-panel` ·
`note` (rechtlicher Hinweis) · `breadcrumb` · `site-footer` · `focus-ring` · `print`

Bewusst **nicht**: Karussell, Tabs, Accordion, Modal, Cookie-Banner, Chat-Widget.

### Papier als Fläche

Die hellen Bereiche sind nicht flächig weiß, sondern tragen eine **feine Rippung** (1 px Linie alle
5 px, 2,6 % Deckung) auf `body` – ein Hauch von Urkundenpapier, sichtbar beim Lesen, unsichtbar im
Screenshot. Die beige Fläche (`--paper-alt`) legt zusätzlich Licht von oben links und eine warme
Tiefe unten rechts auf; beides rein mit CSS-Gradienten, 0 Byte Bildlast, keine Fremddatei.

Regel: Textur ist **Dekoration**, nie Kontrastträger. Kein Text steht auf einer Fläche, deren
Kontrast von der Textur abhängt; alle Kontraste wurden mit und ohne Textur gemessen (axe).

### Bilder

Zum Start **keine Fotografien** — der Hero ist typografisch (Tinte-Fläche mit feiner Linienstruktur,
CSS/SVG, 0 Bytes Bildlast). Das ist ehrlicher als ein fremdes Symbolfoto und sofort schnell.
Sobald E1 (Fotoshooting) vorliegt, werden Bildplätze nach fester Vorgabe gefüllt:

| Platz | Format | Größe | Budget |
| --- | --- | --- | --- |
| Hero (optional) | AVIF + WebP + JPEG-Fallback | 1600 × 900, `srcset` 800/1200/1600 | ≤ 150 KB |
| Portrait Notar | AVIF/WebP | 600 × 750 | ≤ 60 KB |
| Team | AVIF/WebP | 400 × 400 | ≤ 30 KB |
| Büro/Fassade | AVIF/WebP | 800 × 600 | ≤ 70 KB |

Alle Bilder mit `width`/`height` (gegen Layout-Shift), `loading="lazy"` außer Hero, sinnvollem `alt`.

### Marke

Statt des Landeswappens ein neutrales, klar eigenes Zeichen: Monogramm **„AW"** in einem
abgerundeten Quadrat plus gesetzte Wortmarke „NOTAR · DR. A. WINGERTER". Als SVG (skaliert,
~1 KB), damit die Kopfzeile auf jedem Display scharf ist. Wappenfrage siehe `01-ist-analyse.md` §7.

---

## 5. Technik

### Architektur

```
site/                         ← genau das, was auf den Server geht
├── index.html
├── notar/index.html
├── notar/team/index.html
├── leistungen/index.html
├── leistungen/<feld>/index.html
├── kosten/index.html
├── notariat/index.html
├── formulare/index.html
├── links/index.html
├── impressum/index.html
├── datenschutz/index.html
├── 404.html
├── robots.txt
├── llms.txt                  ← Kurzprofil für Sprachmodelle (ohne Ranking-Wirkung)
├── sitemap.xml
├── .htaccess                 ← Redirects, HTTPS, Header, Caching, 404
└── assets/
    ├── css/style.css         ← eine Datei, ~23 KB
    ├── img/                  ← Logo (SVG), Favicon, OG-Bild
    └── README.md             ← Bildvorgaben
```

| Entscheidung | Begründung | Verworfene Alternative |
| --- | --- | --- |
| Reines HTML/CSS, **0 Byte JavaScript** | Die Navigation ist eine umbrechende Linkliste — auf dem Handy zweizeilig, ohne Menü-Knopf. Nichts, was brechen kann | Hamburger-Menü mit JS, `<details>`-Konstruktion, Framework |
| Eine CSS-Datei, kein Build-Schritt | 14 KB einmalig, danach aus dem Cache; jeder kann die Seite mit einem Texteditor ändern | Tailwind/Sass (Toolchain ohne Nutzen), Critical-CSS-Inlining (Komplexität) |
| Verzeichnis-URLs mit `index.html` | funktioniert auf Apache, Netlify, Caddy, GitHub Pages identisch | `.html`-Endungen (unschön, Redirect-Aufwand) |
| Server-Konfiguration in `.htaccess` | Strato läuft auf Apache; Header/Redirects ohne Panel-Gefummel versioniert | Panel-Klicks (nicht reproduzierbar) |
| Systemschriften | 0 KB, kein Consent, kein FOUT | Web-Fonts (Lizenz + DSGVO + Ladezeit) |
| Keine Einbettungen | keine Cookies, kein Banner, keine Fremdausfallzeiten | Bing-Maps-Embed, YouTube, Google Fonts |
| Statisch ausgeliefert | nichts zu patchen, nichts zu hacken, Caching trivial | WordPress/TYPO3 (Angriffsfläche, Wartung) |

### Kontaktwege

1. **Telefon** — primär, als `tel:+497131991000`, an mehreren Stellen.
2. **E-Mail** — `mailto:info@notar-drwingerter.de`.
3. **Formularportal NotarNow** — externer Link, deutlich als „externes Angebot der LegalNow GmbH"
   gekennzeichnet, damit der Nutzer weiß, dass er die Seite verlässt (Datenschutz + Erwartung).
4. **Post/Fax** — im Kontaktblock, weil Zuweiser das nutzen.

Es gibt **kein eigenes HTML-Formular** auf der neuen Seite. Begründung: Ein statisches Hosting kann
Formulare nicht verarbeiten; jede Lösung (Fremddienst, Mail-Endpunkt) erzeugt genau die Probleme,
die wir gerade beseitigen (Datenminimierung, Spam, Auftragsverarbeitung, Fehlerfälle). Wer ein
eigenes Formular will, bekommt es als E4 mit eigenem Endpunkt, AVV und Spam-Schutz — nicht als
halbfertige Attrappe.

### Barrierefreiheit

* `<html lang="de">`, `dir` implizit, saubere Dokumentstruktur.
* Landmarks: `header` / `nav` / `main` / `footer`, Skip-Link als erstes fokussierbares Element.
* Genau eine `h1`, keine übersprungenen Ebenen.
* Fokus **immer** sichtbar (`:focus-visible` mit 3 px Ring), nie `outline: 0` ohne Ersatz.
* Touch-Ziele ≥ 44 × 44 px, Fließtext ≥ 16 px, `prefers-reduced-motion` respektiert.
* Tabellen nur für Tabellen (Öffnungszeiten) mit `<th scope="row">`.
* Formulare gibt es nicht — also auch keine Label-/Fehlermeldungsprobleme.
* Getestet mit Tastatur, Screenreader-Stichprobe, axe (Desktop + Mobil) in CI.

### Performance-Budget (CI-erzwungen)

| Ressource | Budget |
| --- | --- |
| HTML pro Seite | ≤ 25 KB unkomprimiert |
| CSS gesamt | ≤ 28 KB unkomprimiert (aktuell 23,3 KB) |
| JavaScript | **0 KB** |
| Bilder above the fold | 0 KB (typografischer Hero) |
| Externe Requests | **0** |
| Lighthouse mobil | Performance ≥ 95, A11y = 100, Best Practices = 100, SEO = 100 |

### Hosting & Betrieb

Details in `05-hosting-und-uebergabe.md`. Kurzfassung:

* Auslieferung als statische Dateien, HTTPS erzwungen, HSTS, CSP ohne Fremdquellen.
* Deployment per SFTP aus GitHub Actions nach grüner Pipeline; Staging unter einer Subdomain.
* Kein Server-Admin nötig, keine Updates, kein Backup-Thema außer „Repo + letztes Release".

---

## 6. SEO-, GEO- und AEO-Konzept

* **Eine Domain, ein Kanon:** `https://notar-drwingerter.de/` (ohne `www`), `www` → 301 auf Apex.
* Canonical auf jeder Seite selbstreferenziell.
* Title-Muster: `<Leistung> – Notar Dr. Alexander Wingerter, Heilbronn` (≤ 60 Zeichen),
  Startseite: `Notar in Heilbronn – Dr. Alexander Wingerter`.
* Description je Seite, 140–160 Zeichen, Nutzen + Ort + Handlungsaufforderung.
* Open Graph + Twitter-Card mit einem 1200 × 630-Bild (eigenes, ohne Personen).
* JSON-LD als `@graph`: `WebSite`, `Notary`, `Person` mit gemeinsamer `@id`; je Leistungsseite
  `Service` + `WebPage` (`dateModified`); `BreadcrumbList` auf Unterseiten; `OfferCatalog` auf der
  Startseite. `sameAs` erst nach Verifikation der Profile (E5) — keine erfundenen URLs.
* **Antwortblock „Auf einen Blick“** unter der H1 jeder Leistungsseite: 3–4 belegbare Fakten in
  25–35 Wörtern. Das ist die AEO-Formatregel; er ersetzt keinen Fließtext.
* Sitemap mit `<lastmod>`; `robots.txt` mit Sitemap-Verweis und expliziter AI-Crawler-Policy;
  `llms.txt` als Kurzprofil ohne Ranking-Erwartung.
* Interne Verlinkung: jede Leistungsseite verlinkt zwei verwandte Leistungen + Kosten + Formulare.
* Alt-URLs 301 (kein 302, keine Kette), damit vorhandene Rankings übertragen werden.
* Nach Launch: Search Console, Sitemap einreichen, 404-Report beobachten (D3); Zitate und
  AI-Referrals über Prompt-Panel und Server-Logs messen (E8/O8).

---

## 7. Datenschutz-Konzept

| Verarbeitung | Rechtsgrundlage | Maßnahme |
| --- | --- | --- |
| Auslieferung der Seite (Server-Logs: IP, Zeit, URL, UA) | Art. 6 Abs. 1 lit. f DSGVO | Logs beim Hoster, kurze Löschfrist, im Datenschutztext benannt |
| Kontakt per Telefon/E-Mail/Post | Art. 6 Abs. 1 lit. b bzw. f DSGVO | Hinweis im Datenschutztext, Löschroutine wie bisher |
| Externes Formularportal NotarNow | Art. 6 Abs. 1 lit. b DSGVO, eigener Verantwortlicher/AVV | Nur als Link, klar gekennzeichnet, keine Einbettung |
| Anfahrtsplan | – | **kein** Kartendienst eingebettet; Link zu OpenStreetMap/Google Maps öffnet erst auf Klick |

Damit entfallen: Cookie-Banner, Consent-Tool, Third-Party-Consent, Fonts-Consent, YouTube-Consent.
Die Datenschutzerklärung wird dadurch kürzer, konkreter und überprüfbar.

---

## 8. Redaktion und Pflege

* Jede Seite ist eine Datei mit sprechendem Namen; Textänderungen brauchen keine Einarbeitung.
* `docs/05-hosting-und-uebergabe.md` enthält eine Anleitung „Öffnungszeit ändern" und
  „Mitarbeiter ergänzen" (5 Minuten, inkl. Commit).
* Jährlicher Pflege-Trigger (C4): Öffnungszeiten, Urlaubs-Schließungen, Impressum, Team, Links.
* Rechtstexte werden nicht „mitgepflegt", sondern bei Änderungen (neuer Hoster, neuer Dienst)
  bewusst überarbeitet — mit Freigabe.

---

## 9. Was der Kunde am Ende bekommt

1. Diese Website, live, unter `https://notar-drwingerter.de`, ohne Login-Maske, ohne Banner.
2. Das vollständige Repository (Git) inkl. Historie.
3. Eine Pipeline, die jede Änderung prüft (HTML, Links, A11y, Performance-Budget).
4. Ein Übergabeprotokoll mit Zugängen, Rollback-Anleitung und Pflege-Kochbuch.
5. Eine Liste offener Rechtsfragen (`<!-- PRUEFEN -->`), damit nichts stillschweigend entschieden wird.
