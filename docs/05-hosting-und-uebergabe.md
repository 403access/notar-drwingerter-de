# 05 — Hosting, Deployment und Übergabe

**Stand:** 29.11.2026 · **Für:** Betreiber (Notariat), Dienstleister, ggf. Steuerberatung/IT
**Zweck:** Wo die Seite heute liegt, wohin sie zieht, wie sie ausgeliefert wird, wie man sie
zurückrollt und was bei der Übergabe übergeben wird.

---

## 1. Wo die Website heute liegt (rekonstruiert)

| Ebene | Anbieter / Wert | Beleg |
| --- | --- | --- |
| Domain-Registrierung | `notar-drwingerter.de`, DENIC, Status `connect` | whois, `changed: 2026-08-04` |
| DNS-Zone (autoritativ) | `ns.hrb.de`, `ns1.rox.net`, `ns2.rox.net` | `dig NS` |
| A-Record | `85.215.6.80`, kein AAAA | `dig A` |
| Webhosting | STRATO Webhosting, interner Vhost `571125261.swh.strato-hosting.eu` | HTTP-Header, Redirect-Ziel |
| Redaktionssystem | CM4all Website Builder (Marke **web4business**), Design `sys/cm_dh_088` | HTML-Quelltext |
| Editor-/Login-Panel | `https://mein.web4business.de/` (`pageId=689476`, `scope=2129919`) | HTML-Quelltext |
| Runtime-Assets | `https://strato-editor.com/…` | HTML-Quelltext |
| TLS | Let's Encrypt für `notar-drwingerter.de` + `www`, gültig bis 23.02.2027 | `openssl s_client` |
| E-Mail | MX `mx.notarnet.de` (10), `mail1.rox.net` (20) | `dig MX` |
| E-Mail-Authentifizierung | SPF `v=spf1 a mx include:spf.notarnet.de ~all`, **kein DMARC**, kein DKIM-Fund | `dig TXT` |

**Wie die Teile zusammenhängen**

```
notar-drwingerter.de ──A──► 85.215.6.80 (STRATO)
                              │
                              └─ 301 ► http://571125261.swh.strato-hosting.eu/   ← TLS endet hier
                                            │
                                            └─ CM4all-Baukasten (web4business)
notarnet.de / rox.net ──MX──► Postfach (unabhängig vom Webhosting)
```

**Wichtig:** Web und E-Mail sind **getrennt**. Ein Umzug der Website darf die MX-Records nicht
berühren. Das ist der entscheidende Punkt für den Cutover.

### Was vom Kunden benötigt wird

| # | Zugang | Wofür | Priorität |
| --- | --- | --- | --- |
| 1 | STRATO-Kundenlogin (Vertragsinhaber) | Hosting-Paket prüfen, Webspace/SFTP, ggf. Domain-Ziel ändern | **blockierend** |
| 2 | web4business-Login | Bestandsinhalte exportieren, Baukasten stilllegen | hoch |
| 3 | DNS-Verwaltung (`ns.hrb.de` / HRB bzw. ROX) | A-Record/CNAME umstellen, TTL senken | **blockierend** |
| 4 | NotarNet-/Mail-Admin | nur lesend: bestätigen, dass Mail unabhängig läuft | mittel |
| 5 | Freigabe Foto-/Textrechte | Bilder, Wappenfrage, Zitate | mittel |

> Ohne 1 und 3 ist kein Cutover möglich. Beides ist **ein Anruf**, kein Projekt.

---

## 2. Zielarchitektur

```
                       ┌──────────────────────────────┐
   Besucher ──HTTPS──► │  Webserver (Apache)          │
                       │  statische Dateien aus site/ │
                       │  .htaccess: HTTPS, Header,   │
                       │  Caching, 301-Map, 404       │
                       └──────────────────────────────┘
                                    ▲
                                    │ SFTP (nur nach grüner CI)
                       ┌────────────┴─────────────┐
                       │ GitHub Actions           │
                       │ build? nein. prüfen.     │
                       │ deploy. smoke-test.      │
                       └────────────┬─────────────┘
                                    │
                       ┌────────────┴─────────────┐
                       │ Git-Repository (main)    │
                       └──────────────────────────┘
```

Es gibt **keine Datenbank, keine Runtime, kein CMS, kein Backend**. Ausgeliefert werden 18 HTML-Dateien,
1 CSS-Datei, 3 Bilddateien und 3 Konfigurationsdateien.

### Option A (Empfehlung): bestehendes STRATO-Webhosting weiterverwenden

**Vorteile:** Vertrag existiert, deutscher Anbieter, AVV verfügbar, Domain und Mail bleiben, keine
zweite Rechnung, kein neuer Anbieter im Datenschutztext.

**Voraussetzung:** Das Paket muss **Webspace mit SFTP** bereitstellen und die Domain auf das
Webspace-Verzeichnis zeigen können (nicht auf den Baukasten). Das ist bei STRATO typischerweise eine
Einstellung im Kundenlogin („Website-Builder deaktivieren" / Domain auf Hosting-Verzeichnis zeigen).

**Prüfschritte (vor Zusage, 15 Minuten):**

```bash
# 1. Ist SFTP erreichbar? (Zugangsdaten aus dem STRATO-Panel)
sftp -P 22 <user>@<host>      # oder lftp -u <user>,<pass> sftp://<host>

# 2. Liegt dort bereits ein www/ oder htdocs-Ordner?
ls -la

# 3. Zeigt die Domain auf dieses Verzeichnis? Testdatei ablegen:
echo ok > test.txt && curl -s https://notar-drwingerter.de/test.txt
```

**Wenn ja:** Option A umsetzen. **Wenn nein** (Builder-Paket ohne frei nutzbaren Webspace):
Option B wählen oder bei STRATO auf ein Hosting-Paket wechseln.

### Option B: Umzug auf einen reinen Static-Host

| Anbieter | Standort | Deploy | Bewertung |
| --- | --- | --- | --- |
| **Hetzner Cloud + Caddy** | DE | rsync/SSH | volle Kontrolle, ~5 €/Monat, aber Serveradministration (Updates, Monitoring) |
| **Uberspace** | DE | SFTP/rsync | faire Preise, guter Support, Shared Hosting mit SSH — gute Wahl für „statisch, deutsch, bezahlbar" |
| **Netlify / Cloudflare Pages** | US (EU-CDN) | Git-Push, atomar | beste Developer Experience, aber Drittlandtransfer + AVV nötig, für ein Notariat erklärungsbedürftig |
| **GitHub Pages** | US | Git | für Behörden-/Berufsträgerseiten wegen Drittland und fehlender Header-Kontrolle **nicht empfohlen** |

**Empfehlung:** Option A, sonst Uberspace. Beide erlauben `.htaccess`/eigene Header, beides deutsch,
beides ohne Datenbank.

### Wenn Option B: DNS-Änderungen

| Record | heute | neu |
| --- | --- | --- |
| `A @` | `85.215.6.80` | IP des neuen Hosts |
| `AAAA @` | – | optional, IPv6 des Hosts |
| `CNAME www` | (A auf gleiche IP) | `notar-drwingerter.de.` (oder A auf gleiche IP) |
| `MX`, `TXT`, `CAA` | unverändert | **nicht anfassen** |

---

## 3. Deployment

### 3.1 Verzeichnisstruktur auf dem Server

```
<webroot>/
├── index.html
├── 404.html
├── .htaccess
├── robots.txt
├── sitemap.xml
├── assets/…
├── leistungen/…        usw.
└── .well-known/        (ACME/Let's Encrypt, vom Hoster verwaltet)
```

`site/` ist **exakt** dieser Baum. Kein Build, kein `dist/` — was im Repo liegt, wird ausgeliefert.

### 3.2 Manuelles Deployment (Notfall, ohne CI)

```bash
cd site
lftp -u "$SFTP_USER","$SFTP_PASSWORD" sftp://"$SFTP_HOST" -e "
  set sftp:auto-confirm yes;
  mirror --reverse --delete --verbose --exclude-glob .DS_Store ./ $SFTP_PATH;
  bye"
```

Reihenfolge bei manuellen Änderungen: erst `assets/`, dann HTML. So zeigt nie ein HTML auf ein
Asset, das noch nicht da ist.

### 3.3 Automatisiertes Deployment (`.github/workflows/deploy.yml`)

* Trigger: `push` auf `main` **nach** erfolgreicher CI, plus manueller Start (`workflow_dispatch`).
* Environment `production` mit **Required Reviewer** → niemand deployt versehentlich.
* Schritte: Checkout → `lftp mirror --reverse` → **Smoke-Test** → bei Fehler Job rot.
* Staging: gleicher Workflow mit Environment `staging` und `SFTP_PATH_STAGING`
  (z. B. `staging.notar-drwingerter.de`, per Basic Auth geschützt).

**Smoke-Test nach jedem Deploy** (bricht den Job bei Abweichung ab):

```bash
set -e
curl -fsS -o /dev/null https://notar-drwingerter.de/
curl -fsS -o /dev/null https://notar-drwingerter.de/leistungen/immobilien/
test "$(curl -s -o /dev/null -w '%{http_code}' http://notar-drwingerter.de/)" = "301"
curl -sI https://notar-drwingerter.de/ | grep -qi 'strict-transport-security'
test "$(curl -s -o /dev/null -w '%{http_code}' https://notar-drwingerter.de/LEISTUNGEN/IMMOBILIEN/)" = "301"
test "$(curl -s -o /dev/null -w '%{http_code}' https://notar-drwingerter.de/gibt-es-nicht/)" = "404"
echo "smoke ok"
```

### 3.4 Rollback

```bash
git tag v2026.11.29            # Release-Tag vor dem Deploy
git checkout v2026.11.28       # vorheriger Stand
lftp … mirror --reverse --delete ./ $SFTP_PATH
```

Ziel: **unter 5 Minuten**, ohne Support-Ticket. Statische Dateien machen das möglich.

---

## 4. Server-Konfiguration (`.htaccess`, Auszug)

Die vollständige Datei liegt in `site/.htaccess`. Sie leistet fünf Dinge:

1. **HTTPS erzwingen** und `www` auf Apex normalisieren — in *einem* 301, nicht in Ketten.
2. **Sicherheits-Header** setzen (HSTS, CSP ohne Fremdquellen, `nosniff`, `Referrer-Policy`,
   `Permissions-Policy`, `frame-ancestors 'none'`).
3. **Caching**: HTML `max-age=0, must-revalidate`; Assets 1 Jahr (`style.css?v=…` bei Änderung).
4. **301-Map** aller Alt-URLs (Tabelle unten).
5. **404** auf die gestaltete Seite, Verzeichnislisting aus, `ServerSignature Off`.

CSP in Kurzform:

```
default-src 'none'; script-src 'none'; style-src 'self'; img-src 'self' data:;
font-src 'self'; connect-src 'none'; frame-src 'none'; frame-ancestors 'none';
form-action 'none'; base-uri 'none'
```

Das ist nur möglich, weil die Seite **keine** Fremdressourcen lädt. Genau dieser Satz Header ist der
technische Beweis für „Datenschutz by Design".

---

## 5. Cutover-Runbook (D-Day)

**T-7 Tage**

- [ ] TTL der Zone auf **300 s** senken (A, CNAME) — bei HRB/ROX per Ticket oder Panel.
- [ ] Zielumgebung vollständig auf einer Subdomain testen (`staging.…`), Basic Auth.
- [ ] Lighthouse und axe gegen Staging, Screenshot-Abgleich Desktop/Mobil.
- [ ] Impressum/Datenschutz fachlich freigegeben (`PRUEFEN`-Marker entfernt).
- [ ] Alle Alt-URLs gegen Staging prüfen: 301 auf richtiges Ziel? (`tools/check-redirects.sh`)

**T-1 Tag**

- [ ] Backup des aktuellen Baukastenstands (Screenshots aller Seiten + HTML-Snapshot).
- [ ] MX/TXT **lesend** dokumentiert (Screenshot der DNS-Zone).
- [ ] Verantwortliche und Zeitfenster bestätigen (ruhigster Zeitraum: Dienstag vormittags).

**Cutover (30–45 Minuten)**

1. DNS: `A @` auf neuen Host, `CNAME www` entsprechend. **Nur diese Records.**
2. Warten, bis `dig +short notar-drwingerter.de` die neue IP liefert (≤ 5 min bei TTL 300).
3. `curl -I https://notar-drwingerter.de/` → `200`, HSTS-Header vorhanden.
4. TLS-Zertifikat prüfen (Let's Encrypt, passend für Apex + www).
5. Smoke-Test-Skript aus §3.3 laufen lassen.
6. Stichproben: Startseite, eine Leistungsseite, Kontakt, Impressum, 404, eine Alt-URL.
7. **Mail-Test**: E-Mail an `info@…` senden und Empfang bestätigen; MX unverändert?
8. Search Console: Property bestätigen, Sitemap einreichen.
9. Alte Baukasten-Domain stilllegen (nicht löschen, 30 Tage behalten).

**T+1 Tag**

- [ ] Search Console: Abdeckung/Crawling-Fehler prüfen.
- [ ] Serverlog: 404-Häufigkeit, auffällige Pfade (alte URLs, die noch nicht gemappt sind).
- [ ] Ladezeit mobil stichprobenartig (PageSpeed Insights, CrUX nach 28 Tagen).
- [ ] Feedbackrunde mit dem Notariat: „Fehlt eine Information, die Kunden telefonisch erfragen?"

**Rollback-Trigger:** Startseite nicht erreichbar > 10 min, TLS-Fehler, Mailausfall (dann MX-Record
sofort zurück), oder inhaltlicher Fehler mit Rechtsfolge.

---

## 6. Übergabe

### 6.1 Was übergeben wird

| Position | Inhalt |
| --- | --- |
| Repository | Git-Historie, `main` = Live-Stand, Tags = Releases |
| Website | `site/` als vollständiges Deploy-Artefakt |
| Dokumentation | `docs/01`–`07`, dieses Runbook, `site/README.md` (Pflege) |
| Zugänge | SFTP-Benutzer (eigener, nicht der Hauptzugang), GitHub-Repository, DNS-Zugang bleibt beim Kunden |
| Secrets | im GitHub-Environment, nicht im Repo; Übergabe per Passwortmanager |
| Monitoring | Uptime-Check auf `/` und `/notariat/`, Alert an Büro-E-Mail |
| Rechtstexte | Stand, Quelle, offene Prüfpunkte, nächster Prüftermin |

### 6.2 Verantwortlichkeiten (RACI, kurz)

| Aufgabe | Notariat | Dienstleister |
| --- | --- | --- |
| Inhalte (Öffnungszeiten, Team, Texte) | **A/R** | C |
| Technik, Deployment, Monitoring | I | **A/R** |
| Impressum/Datenschutz inhaltlich | **A** | R (Entwurf), C (Prüfung extern) |
| Domain/DNS-Vertrag | **A/R** | C |
| Freigabe vor Deploy | **A** | R |

### 6.3 Pflege-Kochbuch (für das Büro, 5 Minuten)

**Öffnungszeit ändern**

1. GitHub → `site/notariat/index.html` → Stift-Symbol.
2. In der Tabelle den Wert ändern (z. B. `9:00–12:00` → `9:00–13:00`).
3. Gleiche Zeile in `site/index.html` (Kurzübersicht) prüfen.
4. „Commit changes" → Pull Request → warten, bis der grüne Haken da ist → Merge.
5. Nach ~2 Minuten ist die Änderung live. Fertig.

**Mitarbeiter ergänzen:** `site/notar/team/index.html`, Liste `<ul class="people">` erweitern.
**Schließzeit (Urlaub):** `site/notariat/index.html`, Abschnitt „Hinweis" mit Datum; danach wieder entfernen.
**Neue Leistung:** neue Datei `site/leistungen/<name>/index.html` aus einer bestehenden kopieren,
Titel/Description/JSON-LD anpassen, in `sitemap.xml` und in der Navigation ergänzen.

> Wer das nicht selbst machen will: Wartungsvertrag §8.

### 6.4 Monitoring & Betrieb

| Prüfung | Werkzeug | Frequenz | Alarm bei |
| --- | --- | --- | --- |
| Erreichbarkeit | UptimeRobot/BetterStack (kostenloser Tarif genügt) | 1 min | 2 Fehlversuche |
| Zertifikat | Uptime-Check inkl. TLS-Expiry | täglich | < 21 Tage Restlaufzeit |
| 404-Rate | Serverlog/Statistik des Hosters | monatlich | neue Häufung |
| CI | GitHub Actions | jeder Commit | roter Lauf |
| Externe Links | Wochen-Workflow | wöchentlich | neuer toter Link |
| Inhalte/Recht | Kalendertermin | jährlich | – |

### 6.5 Backup & Wiederherstellung

* **Backup = Git.** Jeder Release ist ein Tag; `site/` ist vollständig rekonstruierbar.
* Zusätzlich: monatlicher Export des Live-Verzeichnisses per `lftp mirror` auf ein lokales Laufwerk
  (Aufbewahrung 12 Monate) — schützt vor „Server ist weg", nicht vor „Git ist weg".
* Wiederherstellung: `git checkout <tag> && lftp mirror --reverse` (≈ 1 Minute).
* **Kein Datenbank-Backup nötig** — es gibt keine Datenbank. Das ist ein Betriebsvorteil, kein Zufall.

### 6.6 Wartung (optional, Angebot §8)

| Paket | Inhalt | Rhythmus |
| --- | --- | --- |
| Basis | Uptime-Monitoring, TLS-Prüfung, CI-Reparatur, 1 h Änderungen/Quartal | monatlich |
| Aktiv | Basis + Inhaltsänderungen bis 2 h/Monat + Quartalsbericht (Links, 404, Ladezeit) | monatlich |
| Betreut | Aktiv + jährliche Rechts-/Inhaltsprüfung + Priorität bei Störungen (4 h Reaktion) | monatlich |

---

## 7. Alt-URL → Neu-URL (301-Map)

Grundlage: alle 23 Sitemap-URLs plus die im Crawl gefundenen Pfade. Groß-/Kleinschreibung wie im
Bestand; die neuen URLs sind durchgehend klein.

| Alt | Neu | Typ |
| --- | --- | --- |
| `/` | `/` | 200 |
| `/HOME/`, `/HOME/index.php/…` | `/` | 301 |
| `/NOTAR/` | `/notar/` | 301 |
| `/NOTAR/DR-ALEXANDER-WINGERTER/` | `/notar/` | 301 |
| `/NOTAR/MITARBEITER/` | `/notar/team/` | 301 |
| `/LEISTUNGEN/` | `/leistungen/` | 301 |
| `/LEISTUNGEN/IMMOBILIEN/` | `/leistungen/immobilien/` | 301 |
| `/LEISTUNGEN/UNTERNEHMEN/` | `/leistungen/unternehmen/` | 301 |
| `/LEISTUNGEN/VERERBEN/` | `/leistungen/vererben/` | 301 |
| `/LEISTUNGEN/SCHENKEN/` | `/leistungen/schenken/` | 301 |
| `/LEISTUNGEN/FAMILIE/` | `/leistungen/familie/` | 301 |
| `/LEISTUNGEN/NOTFALLVORSORGE/` | `/leistungen/notfallvorsorge/` | 301 |
| `/KOSTEN/` | `/kosten/` | 301 |
| `/KOSTEN/BERECHNUNG/` | `/kosten/#berechnung` | 301 |
| `/KOSTEN/BEISPIELE/` | `/kosten/#beispiele` | 301 |
| `/NOTARIAT/` | `/notariat/` | 301 |
| `/NOTARIAT/OeFFNUNGSZEITEN/` | `/notariat/#oeffnungszeiten` | 301 |
| `/NOTARIAT/ANFAHRT/` | `/notariat/#anfahrt` | 301 |
| `/NOTARIAT/KONTAKTFORMULAR/` | `/notariat/#kontakt` | 301 |
| `/LINKS/` | `/links/` | 301 |
| `/LINKS/REGISTER/` | `/links/#register` | 301 |
| `/LINKS/STANDESORGANISATIONEN/` | `/links/#organisationen` | 301 |
| `/LINKS/WEITERE-NUeTZLICHE-ADRESSEN/` | `/links/#weitere` | 301 |
| `/FORMULARE1/` | `/formulare/` | 301 |
| `/IMPRESSUM/` | `/impressum/` | 301 |
| `/DATENSCHUTZ/` (falls verlinkt) | `/datenschutz/` | 301 |
| `/index.php/…` | `/` | 301 |
| alles andere | `/404.html` | 404 |

> Die Map ist in `site/.htaccess` implementiert und wird in CI geprüft
> (`tools/check-redirects.sh` gegen die Zielumgebung).

---

## 8. Offene Punkte (vor Zusage zu klären)

1. **Paketumfang bei STRATO:** Ist frei nutzbarer Webspace mit SFTP im Vertrag? (blockierend für Option A)
2. **DNS-Verwaltung:** Wer hat Zugriff auf `ns.hrb.de`/ROX? Kostet das eine Ticketgebühr?
3. **Bildrechte:** Sind Hero-Foto, Wappen und Logo eigene Werke bzw. lizenziert? (Wappenfrage separat)
4. **Datenschutzbeauftragter:** Ist die im Impressum genannte Person (Dr. Frank Tykwer) noch bestellt?
5. **E-Mail-Härtung:** Wer darf DMARC/DKIM setzen (NotarNet)? Empfehlung E6.
6. **Hosting-Standort für den Datenschutztext:** exakter Anbieter + Verarbeitungsort (für Art. 13 DSGVO).

---

## 9. Vorschau-Deployment über GitHub Pages (indexierungssicher)

Für Freigaben, Abnahmen und Screen-Shares gibt es eine öffentlich erreichbare, aber **bewusst
nicht indexierbare** Vorschau:

**URL:** <https://403access.github.io/notar-drwingerter-de/>
**Repository:** <https://github.com/403access/notar-drwingerter-de> (öffentlich)

### Wie sie gebaut wird

```
push auf main
   └─ .github/workflows/pages.yml
        ├─ npm ci + Gates (HTML, CSS, Budgets, Links)
        ├─ node tools/build-preview.mjs      site/ → _preview/
        ├─ node tools/check-noindex.mjs      Abbruch, wenn irgendetwas indexierbar wäre
        ├─ actions/upload-pages-artifact     _preview/
        └─ actions/deploy-pages              → github.io/…
```

`tools/build-preview.mjs` verändert **nur die Kopie** `_preview/`, `site/` bleibt unberührt:

| Maßnahme | Wirkung |
| --- | --- |
| `<meta name="robots" content="noindex,nofollow">` auf allen 18 Seiten | **die wirksame Sperre**: kein Index, kein Folgen von Links |
| `robots.txt` → `User-agent: * / Disallow: /` | höflich, aber bei Projektseiten **nicht autoritativ** (Crawler lesen `robots.txt` nur auf Host-Ebene, also `403access.github.io/robots.txt` — dort sind wir nicht) |
| `sitemap.xml` entfernt | keine Einladung zur Indexierung |
| root-absolute Pfade auf `/notar-drwingerter-de/` umgeschrieben | sonst wären CSS, Favicon und Navigation auf der Projektseite 404 |
| sichtbarer Streifen „Vorschauversion – nicht für Suchmaschinen freigegeben" | keine Verwechslung mit der Live-Seite |
| `.nojekyll` | keine Nachbearbeitung durch Jekyll |
| `tools/build-docs.mjs` rendert `docs/*.md` als HTML **und PDF** nach `/docs/` | Dokumentation und Website liegen in **einem** Pages-Artefakt; auch die Doku-Seiten tragen `noindex,nofollow`. PDFs entstehen druckfertig mit Chrome/puppeteer (A4, Kopf-/Fußzeile, Seitenzahlen) |

Die gerenderte Dokumentation ist unter <https://403access.github.io/notar-drwingerter-de/docs/>
erreichbar (Übersichtsseite + ein Dokument pro Datei, relative Links, mitkopierte
`_research`-Screenshots). Zu jedem Dokument gibt es zusätzlich eine PDF-Fassung unter
`/docs/pdf/<slug>.pdf` — verlinkt auf der Übersicht („PDF") und in der Kopfzeile der jeweiligen
Seite („PDF herunterladen"). Sie ist kein eigener Deploy, sondern Teil desselben Artefakts;
`SKIP_PDF=1` überspringt die PDF-Erzeugung bei lokalen Testläufen.

> **Hinweis:** In `docs/` liegen auch interne Unterlagen (u. a. `06-angebot.md` und
> `07-anschreiben.md`). Da das Repository öffentlich ist, waren sie ohnehin über GitHub abrufbar;
> die Pages-Vorschau macht sie nur zusätzlich als HTML lesbar. Sollen sie nicht öffentlich sein,
> entweder das Repository privat stellen (Pages dann nur mit GitHub Pro/Team) oder in
> `tools/build-docs.mjs` eine Whitelist der zu veröffentlichenden Dateien hinterlegen.

Zusätzlich prüft `tools/check-noindex.mjs` **vor** dem Upload jede Seite und die `robots.txt` und
bricht den Build ab, wenn eine Zusicherung fehlt. Ein versehentlich indexierbarer Deploy ist damit
technisch ausgeschlossen, nicht nur „gewollt".

### Grenzen von GitHub Pages

| Fehlt | Konsequenz | Ersatz |
| --- | --- | --- |
| `.htaccess` wird ignoriert | **301-Map der Alt-URLs greift nicht**, `/LEISTUNGEN/IMMOBILIEN/` liefert 404 | erst auf dem Produktionshost; dort getestet (36 Checks) |
| keine eigenen Header | kein HSTS, keine CSP im Preview | Produktion |
| kein Passwortschutz | wer die URL kennt, sieht die Seite | Link nur gezielt weitergeben; bei Bedarf Cloudflare Access oder Netlify Password |
| privates Repository | Pages ist bei privaten Repos nur mit GitHub Pro/Team verfügbar | Repo öffentlich lassen (Inhalte sind ohnehin öffentlich) oder Cloudflare Pages |

Kurz: die Meta-Angabe schützt, die `robots.txt` an dieser Stelle nicht. Beides ist eingebaut, weil
die Datei beim Umzug auf eine eigene Domain (dann `/robots.txt` im Root) sofort greift.

`noindex` ist eine **Bitte an Suchmaschinen**, keine Zugangskontrolle. Wer vertrauliche Inhalte
schützen will, braucht Authentifizierung — hier ist nichts Vertrauliches enthalten (es sind die
Inhalte der bestehenden, öffentlichen Website).

### Abschalten

* Vorschau pausieren: Repository → Settings → Pages → „Unpublish", oder den Workflow `pages.yml`
  deaktivieren (`gh workflow disable`).
* Nach dem Livegang: `pages.yml` löschen oder auf `workflow_dispatch` beschränken, damit keine
  zweite Kopie der Website parallel existiert (Duplicate-Content-Risiko, auch mit `noindex`).
