# 00 — Roadmap

**Projekt:** Neustart Webauftritt Notar Dr. Alexander Wingerter, Heilbronn
**Stand:** 30.11.2026 · **Version:** 1.0
**Bezug:** Jede Position verweist auf das zugehörige Dokument und die Abnahmekriterien.

Legende: `✅ erledigt` · `🟨 in Arbeit` · `⬜ offen` · `⏸ wartet auf Kunde` · `PT` = Personentage

**Detailnachweise:** Phase 2 und 3 sind Position für Position in `08-umsetzungsprotokoll.md`
dokumentiert (was gebaut, warum, wo, wie geprüft). Die optionale Ausbaustufe E1–E9 hat je ein
Kurzdossier in `09-optionen.md`; das Lagebild zu SEO/GEO/AEO/LLMO steht in
`11-seo-geo-aeo-llmo.md`, das H0-Protokoll in `12-h0-umsetzung.md`. Die Launch-Abnahme steht in
`10-launch-checkliste.md`.

---

## Phasenübersicht

```
Phase 0  Beweissicherung          1 PT   ──►  Phase 1  Analyse & Strategie      3 PT
                                                        │
                                                        ▼
Phase 2  Design & Build          10 PT   ──►  Phase 3  CI/Betrieb/Deployment    3 PT
                                                        │
                                                        ▼
Phase 4  Launch                   2 PT   ──►  Phase 5  Ausbau (optional)       3–6 PT
```

**Kritischer Pfad:** A1 → A2 → B1 → B2 → B3 → B4 → C3 → D2
**Nicht verhandelbar vor D2:** B4 (Rechtstexte), C1 (CI grün), D1 (QA-Checkliste).

---

## Phase 0 — Beweissicherung

| ID | Aufgabe | Ergebnis | PT | Abhängig von | Status |
| --- | --- | --- | --- | --- | --- |
| R0.1 | Bestandsaufnahme: Crawl, Screenshots, DNS/TLS/Header, Ladezeiten, Linkprüfung | `_research/` (28 Seiten, `facts.json`) | 1 | – | ✅ |

**Abnahme:** Jede Aussage der Analyse ist auf eine Datei in `_research/` zurückführbar.

---

## Phase 1 — Analyse & Strategie

| ID | Aufgabe | Ergebnis | PT | Abhängig von | Status |
| --- | --- | --- | --- | --- | --- |
| A1 | Ist-Analyse: Technik, Recht, SEO, UX, Barrierefreiheit, Performance, No-Gos | `docs/01-ist-analyse.md` | 1 | R0.1 | ✅ |
| A2 | Soll-Konzept: Informationsarchitektur, Design, Technik, Redaktion, Umsetzungsplan | `docs/02-soll-konzept.md` | 1 | A1 | ✅ |
| A3 | Ist/Soll-Vergleich: Kennzahlen, Risiken, Aufwand/Nutzen | `docs/03-vergleich.md` | 0,5 | A2 | ✅ |
| A4 | CI-Konzept (Ist: keine CI) inkl. Gates und Workflow | `docs/04-ci.md` | 0,5 | A2 | ✅ |
| A5 | Hosting-/Deployment-/Übergabekonzept inkl. Cutover und Rollback | `docs/05-hosting-und-uebergabe.md` | 0,5 | R0.1 | ✅ |
| A6 | Angebot (Leistungsumfang, Preise, Optionen, Rahmenbedingungen) | `docs/06-angebot.md` | 0,5 | A3 | ✅ |
| A7 | Out-Reach-E-Mail mit konkretem Aufhänger | `docs/07-anschreiben.md` | 0,25 | A1 | ✅ |

**Abnahme:** Der Kunde kann allein mit A1–A7 entscheiden, ob und in welchem Umfang er beauftragt.

---

## Phase 2 — Design & Build

| ID | Aufgabe | Ergebnis | PT | Abhängig von | Status |
| --- | --- | --- | --- | --- | --- |
| B1 | Designsystem: Farb-/Typo-Tokens, Raster, Komponenten (Button, Card, Tabelle, Hinweis) | `site/assets/css/style.css` (Tokens + Komponenten) | 1 | A2 | ✅ |
| B2 | Seitenaufbau: 17 Inhaltsseiten + 404, gemeinsame Kopf-/Fußzeile | `site/**/*.html` | 3 | B1 | ✅ |
| B3 | Inhaltsmigration: Texte der Bestandsseite übernehmen, straffen, in HTML-Struktur gießen | Seiteninhalte | 1,5 | B2 | ✅ |
| B4 | Rechtstexte: Impressum (§ 5 DDG, Kammer, Aufsicht, Berufsrecht, Haftpflicht), Datenschutz, ODR-Hinweis ersetzen | `site/impressum.html`, `site/datenschutz.html` | 1 | A1 | 🟨 Entwurf, `<!-- PRUEFEN -->` offen |
| B5 | SEO (technisch): Titles, Descriptions je Seite, Canonicals, Open Graph, Sitemap, robots.txt, favicon | `site/*`, `site/sitemap.xml` | 1 | B2 | ✅ |
| B6 | Performance-Budget: ≤ 60 KB HTML+CSS pro Seite, keine externen Requests, SVG/optimierte Bilder | Messung in CI | 0,5 | B2 | ✅ |
| B7 | Barrierefreiheit WCAG 2.2 AA: Landmarks, Skip-Link, Fokus, Kontrast, Tastatur, Sprachauszeichnung | `site/` + axe-Bericht (2 Viewports) | 1 | B2 | ✅ |
| B8 | Progressive Enhancement: Navigation als umbrechende Linkliste — **0 Byte JavaScript** auf der ganzen Seite | entfällt (kein Skript nötig) | 0,5 | B2 | ✅ |
| B9 | GEO/AEO-Fundament: Entity-Graph (`WebSite`, `Notary`, `Person`, `Service`), Antwortblöcke, `dateModified`, AI-Crawler-Policy, `llms.txt` | `site/`, `docs/12-h0-umsetzung.md` | – (in 1.6 enthalten) | B5 | ✅ |

**Abnahme:** Alle Seiten valide (html-validate, 0 Fehler), Lighthouse ≥ 95/100/100/100, keine
externen Requests, Tastaturbedienung vollständig.

---

## Phase 3 — CI, Betrieb, Deployment

| ID | Aufgabe | Ergebnis | PT | Abhängig von | Status |
| --- | --- | --- | --- | --- | --- |
| C1 | CI-Pipeline: HTML-Validierung, CSS-Lint, Linkcheck, axe (WCAG 2.2 AA), Lighthouse-Budgets, Größenbudget, `.htaccess`-Test | `.github/workflows/ci.yml` | 1 | B2 | ✅ |
| C2 | Deployment: Staging- und Produktions-Deploy per SFTP aus GitHub Actions, Secrets, Dry-Run | `.github/workflows/deploy.yml` | 1 | C1 | ✅ (aktiv nach Secrets) |
| C3 | Server-Konfiguration: HTTPS erzwingen, Security-Header, Caching, 404, **301-Map aller Alt-URLs** | `site/.htaccess` | 0,5 | B2 | ✅ |
| C4 | Betrieb: Uptime-Monitoring, Backup-/Wiederherstellungsprozess, Änderungsprozess, Verantwortlichkeiten | `docs/05-…md` §7 | 0,5 | C2 | 🟨 |
| C5 | Vorschau-Deployment über GitHub Pages, **indexierungssicher** (noindex-Guard im Build) | `.github/workflows/pages.yml`, `tools/build-preview.mjs` | 0,5 | C1 | ✅ |

**Abnahme:** Ein Merge auf `main` deployt nach grüner Pipeline; jede Alt-URL liefert 301 auf die
passende neue URL; Rollback in < 5 Minuten möglich.

Vorschau: <https://403access.github.io/notar-drwingerter-de/> — `noindex,nofollow` auf jeder Seite,
`robots.txt` gesperrt, Sitemap entfernt, Guard `tools/check-noindex.mjs` vor jedem Upload.

---

## Phase 4 — Launch

| ID | Aufgabe | Ergebnis | PT | Abhängig von | Status |
| --- | --- | --- | --- | --- | --- |
| D1 | Pre-Launch-QA: Checkliste (Inhalte, Recht, Technik, SEO, A11y, Mail) | `docs/10-launch-checkliste.md` | 0,5 | B4, C1, C3 | ⬜ |
| D2 | Cutover: DNS/A-Record-Umstellung, Zertifikat, Mail unangetastet, TTL vorher senken | Runbook §5 | 1 | D1 | ⬜ |
| D3 | Nachlauf: Search Console, 404-Auswertung, Redirect-Kontrolle, Sitemap-Einreichung | Monitoring | 0,5 | D2 | ⬜ |
| D4 | Übergabe/Schulung: Zugänge, Dokumentation, „Wie ändere ich eine Öffnungszeit?“ | Übergabeprotokoll | 0,5 | D2 | ⬜ |

**Abnahme:** Domain liefert durchgängig HTTPS, ≤ 2 s LCP mobil, 0 offene 404 aus Alt-URLs,
Kunde kann Inhalte selbst pflegen (oder weiß, wo er anfragt).

---

## Phase 5 — Ausbau (optional, nach Launch)

| ID | Aufgabe | Warum | PT | Status |
| --- | --- | --- | --- | --- |
| E1 | Fotoshooting (Portrait Notar, Team, Büro, Fassade) | Vertrauen; ersetzt Fremdmaterial, klärt Bildrechte | 0,5 + Fotograf | ⬜ |
| E2 | Eigene Marke statt Landeswappen: Wortmarke/Monogramm | Wappenführung ist rechtlich heikel, Wiedererkennung fehlt | 1 | ⬜ |
| E3 | Inhaltsausbau: FAQ je Leistung, Glossar, „Aktuelles“ | Long-Tail-SEO, weniger Rückfragen am Telefon | 2 | ⬜ |
| E4 | Kontaktformular mit eigenem Endpunkt + AVV (z. B. Formbricks self-hosted) | Komfort; nur mit TOM/Datenschutz sauber lösbar | 1,5 | ⬜ |
| E5 | Local SEO: Google-Unternehmensprofil, Bing Places, Notarverzeichnisse, einheitliche NAP-Daten | „Notar Heilbronn“-Sichtbarkeit | 1 | ⬜ |
| E6 | E-Mail-Authentifizierung: DMARC, DKIM, MTA-STS/TLS-RPT | Aktuell kein DMARC → Spoofing-Risiko für ein Notariat | 0,5 | ⬜ |
| E7 | CSP schrittweise (report-only → enforce), SRI-frei durch Eigenhosting | Härtung | 0,5 | ⬜ |
| E8 | Datenschutzfreundliche Reichweitenmessung (serverseitige Log-Auswertung, keine Cookies) | Entscheidungsgrundlage ohne Tracking | 0,5 | ⬜ |
| E9 | Barrierefreiheitserklärung + Feedback-Kanal (BFSG-Kontext) | Transparenz, Beschwerdeweg | 0,5 | 🟨 Seite vorhanden, Durchsetzungsstelle offen |

---

## Definition of Done (für jede Position)

1. Ergebnis liegt im Repository, nicht in einem Chat.
2. CI ist grün (HTML valide, Links ok, A11y ohne Verstoß, Budgets eingehalten).
3. Abnahmekriterium ist objektiv prüfbar und im Dokument genannt.
4. Ein Commit pro Position (oder pro logischer Untereinheit) mit sprechender Nachricht.
5. Offene Rechtsfragen sind als `<!-- PRUEFEN -->` markiert, nicht stillschweigend entschieden.

## Risiken & Gegenmaßnahmen

| Risiko | Wirkung | Gegenmaßnahme |
| --- | --- | --- |
| Strato-Vertrag erlaubt kein eigenes statisches Hosting | Deployment blockiert | Option B in `05` (Hetzner/Uberspace/Netlify) vorhalten, Entscheidung in D1 |
| Mail und Web hängen an derselben Zone | Mailausfall beim Cutover | MX/TXT nicht anfassen, nur A/AAAA/CNAME ändern, TTL 24 h vorher auf 300 s |
| Rechtstexte werden ungeprüft übernommen | Abmahnrisiko | B4 bleibt „Entwurf“, Freigabe durch Kanzlei/DSB dokumentiert |
| Inhalte sind veraltet (z. B. Schließung 2023) | Glaubwürdigkeit | Redaktionslauf B3 + jährlicher Pflege-Trigger (C4) |
| Kein Bildmaterial mit geklärten Rechten | Launch mit Platzhaltern | E1 vor oder parallel zu B2; bis dahin bildarme Gestaltung |
