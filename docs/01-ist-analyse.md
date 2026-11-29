# 01 — Ist-Analyse: notar-drwingerter.de

**Stand:** 29.11.2026 · **Datenbasis:** `_research/` (Crawl 28 URLs, Screenshots, Header-/DNS-/TLS-Messungen)
**Kurzfassung:** Die Seite ist inhaltlich ordentlich, technisch aber in einem Zustand, der für ein
Notariat nicht vertretbar ist. Zwei Fehler sind akut: **rund jeder vierte Seitenaufruf landet auf einer
Anmeldemaske** und **HTTPS wird auf unverschlüsseltes HTTP umgeleitet**. Dazu kommen SEO-Grundfehler
(canonical zeigt auf eine fremde Domain), 3 MB Seitengewicht, fehlende Barrierefreiheit und mehrere
rechtlich relevante Baustellen.

---

## 1. Ampel

| Bereich | Zustand | Begründung (Beleg) |
| --- | --- | --- |
| Erreichbarkeit | 🔴 | 11 von 40 Aufrufen → Login-Seite von web4business (`facts.json`) |
| Transportverschlüsselung | 🔴 | 301 `https://…` → `http://571125261.swh.strato-hosting.eu/` |
| Performance | 🔴 | Hero-Bild 2,4 MB PNG, 494 KB JS, TTFB 1,1–1,6 s |
| SEO | 🔴 | canonical, Sitemap, robots.txt und Sitemap-Domain zeigen auf `15761594454.web4business.net` |
| Recht (Impressum) | 🟠 | vollständig, aber veraltet (ODR-Link 404) |
| Recht (Datenschutz) | 🔴 | keine eigene Seite, teils falsche Angaben, Formular ohne Datensparsamkeit |
| Barrierefreiheit | 🔴 | `a{outline:0}`, keine Landmarks, `alt=""` überall, mobile Darstellung abgeschnitten |
| Inhalte | 🟠 | guter Textbestand, aber veraltet (Schließung 2023) und unstrukturiert |
| Design/UX | 🟠 | seriös, aber beliebig; Cookie-Banner verdeckt Inhalt; Navigation nur per Hover |
| Sicherheit | 🟠 | keine Security-Header, keine CSRF-/Spam-Absicherung, kein DMARC |

---

## 2. Technischer Aufbau (rekonstruiert)

```
Browser
  │  https://notar-drwingerter.de/
  ├─► 301  http://571125261.swh.strato-hosting.eu/      ← TLS wird abgeworfen
  │        (bei ~27 % der Requests stattdessen:)
  └─► 302  https://mein.web4business.de/               ← Anmeldemaske "Geschützter Bereich"
             │
             ▼
        CM4all Website Builder (web4business / STRATO)
        Runtime-Assets von strato-editor.com
        Design-Template: sys/cm_dh_088 (Build 2023-06-07)
```

| Bestandteil | Befund |
| --- | --- |
| DNS | A `85.215.6.80`, NS `ns.hrb.de`, `ns1.rox.net`, `ns2.rox.net`; **kein AAAA**, kein PTR |
| Webhosting | STRATO-Webspace (`571125261.swh.strato-hosting.eu`) |
| Redaktionssystem | CM4all Website Builder, Oberfläche `mein.web4business.de` (Seite `pageId=689476`, `scope=2129919`) |
| TLS | Let's Encrypt, gültig für `notar-drwingerter.de` + `www` — wird aber nicht genutzt |
| Mail | MX `mx.notarnet.de` (10), `mail1.rox.net` (20); SPF `~all`; **kein DMARC**, kein DKIM-Fund, kein CAA |
| Auslieferung | HTTP/1.1 auf dem Zielhost (kein HTTP/2), HTML `cache-control: no-store`, Assets mit 1-Jahres-Expiry |

Der Bruch zwischen „Domain" und „eigentlicher Seite" ist die Wurzel fast aller technischen Probleme:
Die Domain ist nur eine Weiterleitung auf einen internen Hostnamen, der Rest (canonical, Sitemap,
robots.txt) wurde vom Baukasten mit dessen eigener Domain gefüllt.

---

## 3. Absolute No-Gos (P0)

### P0-1 · Login-Maske statt Website bei ~27 % der Aufrufe
**Beleg:** 40 Requests auf `/`, davon 11 × `302 → https://mein.web4business.de/`; Screenshot
`_research/shots/login-wall.png`.

**Wirkung:** Ein Viertel der Besucher — und Suchmaschinen-Crawler — sehen „Geschützter Bereich.
Bitte geben Sie Ihren Benutzernamen und Ihr Passwort ein." Bei einem Notariat ist das ein
Vertrauens- und Autoritätsverlust in einem Ausmaß, das jede Marketingmaßnahme neutralisiert.
Ursache ist mit hoher Wahrscheinlichkeit ein in der Baukasten-Konfiguration aktivierter
Zugriffsschutz bzw. eine inkonsistent konfigurierte Backend-Gruppe hinter dem Load-Balancer.

**Bewertung:** Nicht tolerierbar, unabhängig vom Relaunch — sofort prüfen.

### P0-2 · HTTPS wird auf HTTP umgeleitet
**Beleg:** `curl -I https://notar-drwingerter.de/` → `301 Location: http://571125261.swh.strato-hosting.eu/`.
Das Zertifikat ist vorhanden und gültig — es wird nur nicht verwendet.

**Wirkung:**
* Browser zeigen auf der Zielseite „Nicht sicher"; jede Eingabe (Kontaktformular!) läuft unverschlüsselt.
* Die Adresszeile zeigt `571125261.swh.strato-hosting.eu` — der Name des Notariats verschwindet.
* Die Datenschutzerklärung behauptet wörtlich, Daten würden „in verschlüsselter Form übertragen".
  Das ist derzeit **unzutreffend** — eine falsche Datenschutzangabe ist rechtlich heikler als eine fehlende.

### P0-3 · canonical, Sitemap und robots.txt zeigen auf eine fremde Domain
**Beleg:** Auf allen Seiten `<link rel="canonical" href="https://15761594454.web4business.net/…">`;
`robots.txt` verweist auf `https://15761594454.web4business.net/sitemap.xml`; alle 23 `<loc>`-Einträge
der Sitemap tragen diese Domain.

**Wirkung:** Google bekommt die Anweisung, die Seite unter einer Baukasten-Subdomain zu indexieren.
Ranking-Signale, die auf `notar-drwingerter.de` gehören, werden auf eine Domain umgeleitet, die dem
Anbieter gehört. Das ist ein stiller, dauerhafter SEO-Schaden — und ein Kontrollverlust über die
eigene Auffindbarkeit.

### P0-4 · Datenschutzerklärung ist inhaltlich falsch und nicht auffindbar
**Beleg:** Der Footer-Link „Datenschutzerklärung" zeigt auf `/IMPRESSUM/`; es gibt keine eigene Seite.
Die Erklärung behauptet (a) verschlüsselte Übertragung, (b) „Google Fonts" — die Seite lädt keine
Google Fonts, (c) Nutzungsstatistik per Cookie, die so nicht erkennbar ist.

**Wirkung:** Art. 13 DSGVO verlangt eine *zutreffende*, *leicht zugängliche* Information. Falsche
Angaben zu Empfängern und Technik sind ein typischer Abmahn- und Bußgeldansatzpunkt — und bei einem
Berufsträger mit Verschwiegenheitspflicht (§ 18 BNotO) besonders unpassend.

### P0-5 · Kontaktformular erhebt mehr Daten als nötig und ist ungeschützt
**Beleg:** Pflichtfelder sind Vorname, Nachname, **Straße**, **PLZ/Wohnort**, **Telefon**, E-Mail,
Einwilligung (7 von 7). Kein CAPTCHA, kein Honeypot, kein CSRF-Token im Markup erkennbar.

**Wirkung:** Art. 5 Abs. 1 lit. c DSGVO (Datenminimierung) verlangt, nur zu erheben, was für den Zweck
erforderlich ist. Für „Ich habe eine Frage" sind Anschrift und Telefonnummer nicht erforderlich — und
eine erzwungene Einwilligung ist keine freie Einwilligung (Art. 7 Abs. 4). Gleichzeitig ist das Formular
ohne Spamschutz ein offenes Tor für automatisierte Massenanfragen in ein Notariatspostfach.

---

## 4. Technik & Betrieb

| Befund | Beleg | Bewertung |
| --- | --- | --- |
| Zielhost liefert nur HTTP/1.1, HTML mit `no-store` | `curl -I` | Jede Seite wird neu gerendert (~1,3 s TTFB), kein CDN, kein Edge-Cache |
| 38 `<script>`-Tags, 11 externe Bibliotheken | `HOME.html` | jQuery **1.7** (2011), Prototype **1.7.3**, `jslib 1.4.1`, Font Awesome 4 — alle EOL, keines wird für den Seiteninhalt gebraucht |
| 135 Inline-`style`-Attribute, 199 `<div>` auf der Startseite | `HOME.html` | Layout ist aus Baukasten-Bausteinen zusammengesetzt; keine semantische Struktur |
| 404-Seite: 236 Byte | `curl /gibt-es-nicht-xyz/` | Kein gebrandetes 404, kein Weg zurück |
| Keine Security-Header | `curl -I` | Kein HSTS, CSP, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors` |
| Nur HTTP/1.1, kein IPv6 | DNS/Header | Zukunftsfähigkeit, Mobilfunk-Performance |
| Fehlende E-Mail-Härtung | `dig TXT` | Kein DMARC, SPF endet auf `~all`; Spoofing von `info@notar-drwingerter.de` ist trivial — bei Notaren ein bekanntes Betrugsszenario (gefälschte Kostenrechnungen) |

**Positiv:** TLS-Zertifikat vorhanden und automatisch erneuert; Assets mit langem Cache-Header;
Gzip aktiv; HTTPS-Zertifikat deckt `www` und Apex ab.

---

## 5. Performance

Gemessen am 29.11.2026 (Labormessung, ein Standort):

| Kennzahl | Wert | Einordnung |
| --- | --- | --- |
| Seitengewicht Startseite (ohne Bilder) | ~646 KB in 19 Requests | 5–10 × über einem gesunden Budget |
| Hero-Bild | **2.461 KB PNG**, 1559 × 867 px | Als AVIF/WebP ~90–150 KB → Faktor 16–25 |
| Hero-Varianten | 52 / 194 / 777 / **2.461** / 2.461 KB | Ab 800 px Breite bricht die Datei ein; 1200 und 1600 sind identisch |
| JavaScript | 494 KB (unkomprimiert) | Für eine Seite ohne Interaktion außer Navigation |
| TTFB | 1,06 s / 1,33 s / 1,55 s | Server rendert jede Anfrage neu |
| Bilder | ausschließlich PNG/JPEG, max. 200 px Kantenlänge bei Inhaltsbildern | Schriften/UI skalieren, Inhaltsbilder sind zu klein für Retina |
| Fonts | Systemschriften (Helvetica/Arial) | gut — aber die Datenschutzerklärung behauptet Google Fonts |

**Folge:** Auf Mobilfunk ist LCP im Bereich mehrerer Sekunden zu erwarten; die 2,4-MB-Grafik liegt
above the fold und blockiert den ersten sinnvollen Seitenaufbau. Für eine Seite, deren einziger Zweck
„Vertrauen + Telefonnummer" ist, ist das grotesk.

---

## 6. SEO

| Befund | Beleg | Wirkung |
| --- | --- | --- |
| canonical auf Fremddomain | alle Seiten | Signale laufen ins Leere |
| Sitemap/robots auf Fremddomain | `robots.txt`, `sitemap.xml` | Crawler werden fehlgeleitet |
| **Eine** Meta-Description für alle 28 Seiten (168 Zeichen) | `content/index.json` | Keine Chance auf differenzierte Snippets |
| Titel durchgängig `… - HOME`, `… - IMPRESSUM` | Titel-Extraktion | Verschenkte Keywords („Notar Heilbronn", „Grundstückskaufvertrag") |
| Mehrere `<h1>` pro Seite (20 von 24) | h1-Extraktion | Unklare Dokumentstruktur |
| Kein `<html lang="de">` | Markup | Sprachsignale fehlen, Screenreader raten |
| Kein JSON-LD / keine strukturierten Daten | Markup | Kein `Notary`-/`LocalBusiness`-Rich-Result, keine Wissenspanel-Chance |
| Favicon ist ein leeres `data:`-URI | Markup | Kein Icon in Tab/Lesezeichen |
| Deep-Nesting `/LINKS/WEITERE-NUeTZLICHE-ADRESSEN/`, Großbuchstaben-URLs, Umlaut-Ersatz (`NUeTZLICHE`) | URL-Struktur | Unleserlich, schlecht teilbar, Fehlerquelle bei Links |
| Doppelte Startseite unter `/` und `/HOME/` | Crawl | Duplicate Content |
| 4 defekte externe Links, überwiegend `http://` | Linkprüfung | Qualitätssignal, Sicherheitsgefühl |
| 24 Inhaltsseiten, aber keine Verlinkung auf Leistungstiefe (kein FAQ, kein Glossar) | Struktur | Kaum Long-Tail-Abdeckung |
| `noindex`-freie Baukasten-Subdomain parallel erreichbar | `https://15761594454.web4business.net/` → 301 | Doppelte Erreichbarkeit verwässert |

---

## 7. Recht

> Fachliche Einschätzung, keine Rechtsberatung. Freigabe durch Kanzlei/Datenschutzbeauftragten.

| Thema | Befund | Risiko |
| --- | --- | --- |
| Impressum § 5 DDG | Name, Anschrift, Telefon, Fax, E-Mail, USt-IdNr., Berufsbezeichnung, Kammer, Aufsichtsbehörde, berufsrechtliche Regelungen, Berufshaftpflicht, Verantwortlicher — **inhaltlich gut** | formal ok, aber ungepflegt |
| EU-ODR-Plattform | verlinkt mit `http://www.ec.europa.eu/consumers/odr` → **404** | Die Plattform wurde zum **20.07.2025** eingestellt (VO (EU) 2024/3228). Ein toter Pflicht-Hinweis ist ein Formfehler |
| Streitbeilegung § 36 VSBG | keine Aussage zur Bereitschaft/Verpflichtung | Nachweisbarkeitslücke |
| Datenschutz Art. 13 DSGVO | in Impressum „versteckt", Angaben teils falsch (TLS, Google Fonts, Statistik) | Abmahn-/Bußgeldrisiko |
| Cookie-/Einwilligungslage § 25 TDDDG | Banner vorhanden, Kategorien standardmäßig **aus** (gut); technisch notwendige Cookies (`beng_lb_node`, `beng_proxy_session`) werden schon vor Einwilligung gesetzt | vertretbar, aber Begründung fehlt in der Erklärung |
| Auftragsverarbeitung | keine Information zu Hosting/Website-Builder als Auftragsverarbeiter | Art. 28-Dokumentation unvollständig |
| Formular | Pflichtfelder Straße/PLZ/Telefon, keine freie Einwilligung, kein Spamschutz | Datenminimierung, Art. 7 Abs. 4 |
| Externe Formularplattform | „NotarNow (LegalNow GmbH)" wird im Datenschutztext genannt, der Formular-Link führt dorthin | plausibel, aber der Nutzer verlässt unangekündigt die Seite (kein Hinweis in der UI) |
| Bing-Maps-Einbettung | Widget `com.cm4all.wch.maps`, Drittanbieter, erst nach Einwilligung geladen (gut) | Karte ist für die meisten Besucher schlicht nicht sichtbar → Anfahrtsseite erfüllt ihren Zweck nicht |
| Wappen | Kopfzeile nutzt das Wappen des Landes Baden-Württemberg („Wappen.png"/Logo-Datei), frühere Version zusätzlich ein Heilbronner Wappen | Wappenführung ist rechtlich nicht frei (§ 12 StGB, Wappenrecht); für ein Notariat ohne Hoheitsfunktion heikel |
| Werbung/Berufsrecht | Texte sind sachlich-informativ, keine reißerische Werbung | unauffällig — dieser Tonfall ist beizubehalten |
| Barrierefreiheit (BFSG) | Kleinstunternehmen wahrscheinlich ausgenommen | Kein akutes Risiko, aber Ausschluss von Nutzern |

---

## 8. UX, Design, Inhalte

**Was funktioniert:** klare Farbwelt (Blau/Weiß), sofort erkennbare Zuständigkeit, Telefonnummer und
Adresse auf jeder Seite, Öffnungszeiten zweifach (Telefon / Beurkundung) korrekt getrennt, solide,
nüchterne Sprache, die zum Berufsstand passt. Die Navigationslabels sind laienverständlich
(„Vererben", „Schenken", „Familie") — das ist besser als Juristendeutsch.

**Was stört:**

1. **Cookie-Banner verdeckt auf jedem Screenshot den halben Bildschirm** und ist nicht schließbar,
   ohne eine Entscheidung zu treffen („Ablehnen" ist gleichwertig vorhanden — gut, aber der Banner
   belegt ~40 % der mobilen Höhe).
2. **Mobile Darstellung ist abgeschnitten.** Bei 390 px Viewport wird die Überschrift rechts
   abgeschnitten, horizontaler Scroll ist nötig (`shots/HOME-mobile.png`). Ein Baukasten, der 2023
   gebaut wurde, darf das nicht.
3. **Fließtext erscheint in Link-Blau.** Absätze wirken wie Links, Links wie Absätze — die
   wichtigste Lesehilfe („was ist klickbar?") ist damit zerstört.
4. **Jede Seite trägt dasselbe Hero-Foto** (Heilbronn, Neckar) — hübsch, aber ohne Bezug zur
   jeweiligen Leistung; auf der Anfahrtsseite hilft es nicht, auf der Kostenseite lenkt es ab.
5. **Navigation nur per Hover.** Die Untermenüs („LEISTUNGEN", „NOTARIAT", „LINKS") öffnen per
   Mauszeiger; Tastatur- und Touch-Nutzung sind nicht sauber gelöst, Fokus wird per CSS entfernt.
6. **Inhalte veraltet:** „Im Zeitraum 27.12.2023 bis 30.12.2023 ist das Büro geschlossen."
   steht weiterhin online; Footer „© 2025"; „Aktuelles" ist leer (RSS-Widget ohne Inhalt).
7. **Struktur ohne Hierarchie:** 24 Seiten, davon drei reine Linksammlungen; die Startseite listet
   acht Kacheln ohne Priorisierung — der Besucher muss selbst entscheiden, ob er „Immobilien" oder
   „Notariat" braucht.
8. **Platzhalter im Quelltext:** Der Kopfbereich enthält weiterhin „Ihr Unternehmen" und
   „Bitte fügen Sie hier Ihren Webseiten-Titel ein." (per CSS unsichtbar, aber im DOM und für
   Screenreader/Crawler vorhanden).
9. **Kein einheitliches Logo.** Das „Logo" ist das Landeswappen plus gesetzter Text — keine Marke,
   keine Wiedererkennung, keine Vektordatei (566 × 271 px PNG mit schwarzen Rändern).
10. **Formular ohne Erwartungsmanagement:** kein Hinweis auf Antwortzeit, kein Bezug zu
    „Beurkundungstermin", keine Angabe, was mit den Daten passiert.

---

## 9. Barrierefreiheit (WCAG 2.2 AA)

| Kriterium | Befund | Beleg |
| --- | --- | --- |
| 1.1.1 Nicht-Text-Inhalt | **alle** 15 Bilder mit `alt=""` — auch das Logo und die Leistungs-Icons | Markup |
| 1.3.1 Info & Beziehungen | keine `<main>`/`<nav>`/`<header>`/`<footer>`, Layout mit `<div>`/`<table>` | Markup |
| 1.4.1 Farbe als Mittel | blaue Absätze vs. blaue Links | Screenshot |
| 1.4.4 Textgröße | `user-scalable=yes` ist gesetzt (gut), aber Inhalte brechen bei Zoom | Meta |
| 1.4.10 Reflow | horizontales Scrollen bei 390 px | Screenshot |
| 2.1.1 Tastatur | Untermenüs nur per Hover; `outline:0` entfernt Fokus | `main.css` |
| 2.4.1 Blöcke umgehen | kein Skip-Link | Markup |
| 2.4.7 Fokus sichtbar | **`a{outline:0}`** | `main.css` |
| 3.1.1 Sprache | kein `lang`-Attribut | Markup |
| 3.3.2 Labels | Labels vorhanden, aber Pflichtfeld-Kennzeichnung nur per `*` | Markup |
| 4.1.2 Name/Rolle/Wert | Widget-Navigation ohne `aria-expanded`-Logik erkennbar | Markup |

Das ist keine Liste von Feinheiten: Ein blinder Nutzer bekommt keine Bildbeschreibungen, ein
Tastaturnutzer sieht nicht, wo er ist, und ein Sprachausgabennutzer hört die Seite in falscher
Sprache. Für eine öffentlich erreichbare Seite eines Berufsträgers ist das unter Standard.

---

## 10. Was ich **nicht** empfehle

* **Kein „Baukasten-Update".** Die Probleme (Redirect-Kette, canonical, Login-Maske, 2,4-MB-Bild)
  sind Folgen der Architektur, nicht der Einstellungen. Ein Redesign im selben System reproduziert
  sie beim nächsten Umbau.
* **Kein WordPress „weil man das kennt".** Ein Notariat braucht 17 Seiten, die sich selten ändern.
  Ein CMS bringt Plugin-Updates, Datenbank, Login-Fläche und Wartungsaufwand — für diesen Umfang
  ein schlechtes Geschäft.
* **Kein Cookie-Banner „zur Sicherheit".** Wer keine Cookies setzt und nichts einbettet, braucht
  keins. Das ist der größte UX-Gewinn mit dem geringsten Aufwand.
* **Kein Tracking „für die Zahlen".** Bei dieser Seitenzahl genügen serverseitige Zugriffslogs
  (ohne Personenbezug, ohne Cookie) für die Frage „welche Seite wird gesucht?".

---

## 11. Priorisierte Maßnahmenliste

| Prio | Maßnahme | Aufwand | Wirkung |
| --- | --- | --- | --- |
| P0 | Zugriffsschutz/Login-Maske abschalten (sofort, unabhängig vom Projekt) | Minuten | verhindert Totalausfall bei ¼ der Besucher |
| P0 | HTTPS erzwingen, Domain direkt auf den Webspace zeigen lassen | Stunden | Vertrauen, Rechtssicherheit, Formularschutz |
| P0 | Datenschutzerklärung korrigieren + eigene Seite | 0,5 PT | Risiko |
| P0 | Formular auf das Nötige reduzieren oder durch Telefon/E-Mail/Portal ersetzen | 0,5 PT | Recht + Spam |
| P1 | canonical/robots/Sitemap auf eigene Domain | 0,25 PT | SEO |
| P1 | Hero-Bild ersetzen (AVIF/WebP, ~120 KB), JS-Ballast entfernen | 1 PT | LCP, mobile Nutzung |
| P1 | Mobile Layout reparieren (Reflow, Fokus, Kontrast) | 1 PT | 60 %+ der Besucher |
| P1 | Impressum: ODR-Hinweis ersetzen, § 36 VSBG ergänzen, Wappenfrage klären | 0,5 PT | Recht |
| P2 | Inhalte aktualisieren, Struktur/IA neu schneiden, Titel/Descriptions je Seite | 1,5 PT | Suchen + Klarheit |
| P2 | JSON-LD `Notary`, Favicon, 404-Seite, Sprachkennzeichnung | 0,5 PT | Suchergebnis, Professionalität |

Der Relaunch in `site/` setzt P0 und P1 vollständig und P2 weitgehend um — siehe `03-vergleich.md`.
