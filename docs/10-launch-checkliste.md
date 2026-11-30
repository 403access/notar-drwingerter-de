# 10 — Launch-Checkliste

**Zweck:** Die Liste, die am Cutover-Tag abgehakt wird. Jede Zeile ist prüfbar, keine Zeile ist
„gefühlt erledigt".

Verantwortlich: **A** = Notariat, **D** = Dienstleister.

---

## 1. Inhalte (A, bis T-7)

- [ ] Öffnungszeiten bestätigt (Büro und Telefon getrennt, Mittwoch nachmittags geschlossen?)
- [ ] Aktuelle Schließzeiten (Urlaub, Feiertage) eingetragen oder bewusst weggelassen
- [ ] Team vollständig, Titel korrekt (Notariatsassessorin/-assessor)
- [ ] Vita des Notars bestätigt
- [ ] Alle sechs Leistungstexte gelesen und freigegeben
- [ ] Kostenseite: Verweise auf BNotK-Rechner aktuell
- [ ] Keine veralteten Jahreszahlen (Footer, „Stand")
- [ ] Telefonnummer, Fax, E-Mail, Adresse zeichengenau geprüft

## 2. Recht (A, extern)

- [ ] Impressum: Kammer, Aufsichtsbehörde, Berufsrecht, Haftpflicht, USt-IdNr. bestätigt
- [ ] VSBG-Formulierung freigegeben (Marker `PRUEFEN` in `impressum`)
- [ ] Datenschutzbeauftragter bestätigt (Name, Anschrift, E-Mail) — Marker `PRUEFEN`
- [ ] Hoster und Verarbeitungsort im Datenschutztext konkret benannt — Marker `PRUEFEN`
- [ ] AVV mit dem Hoster liegt vor
- [ ] Datenschutztext beschreibt genau das, was die Seite tut (keine Cookies, keine Embeds)
- [ ] Bildrechte / Wappenfrage entschieden und dokumentiert

## 3. Technik (D, bis T-1)

- [ ] `npm run verify` grün (HTML, CSS, Budgets, Links)
- [ ] `npm run a11y` grün (axe, 2 Viewports)
- [ ] `npm run lhci` grün (Performance, CLS, TBT)
- [ ] `bash tools/check-redirects.sh <staging>` grün (25 × 301, 200er, 404, Header)
- [ ] Staging unter eigener Subdomain erreichbar, per Basic Auth geschützt
- [ ] Screenshot-Abgleich Desktop 1440 / Tablet 768 / Mobil 390
- [ ] Tastaturdurchlauf auf Startseite, Leistungsseite, Kontakt
- [ ] Zoom 200 % ohne Verlust
- [ ] `sitemap.xml` enthält alle Seiten, `robots.txt` zeigt auf die eigene Domain
- [ ] JSON-LD valide; `WebSite`, `Notary`, `Person`, `Service`, `WebPage` vorhanden; kein `AggregateRating`
- [ ] `robots.txt` erlaubt Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, ClaudeBot; `llms.txt` liefert 200
- [ ] Antwortblock „Auf einen Blick“ auf allen sechs Leistungsseiten vorhanden
- [ ] `dateModified` und sichtbares „Stand“ stimmen überein
- [ ] 404-Seite liefert Status 404 (nicht 200)
- [ ] TLS-Zertifikat gültig für Apex **und** `www`

## 4. DNS und Mail (D + A, Cutover)

- [ ] TTL der Zone auf 300 s gesenkt (≥ 24 h vorher)
- [ ] DNS-Zone vorher dokumentiert (Screenshot): A, CNAME, MX, TXT, CAA
- [ ] A-Record auf Zielhost, `www` konsistent
- [ ] **MX, SPF, DKIM unverändert** — Kontrolle per `dig`
- [ ] Mailtest: externe Mail an `info@` → Empfang bestätigt; Antwort kommt an
- [ ] `dig +short notar-drwingerter.de` zeigt die neue IP
- [ ] `curl -I https://notar-drwingerter.de/` → `200` + HSTS
- [ ] `curl -I http://notar-drwingerter.de/` → `301` nach HTTPS
- [ ] `https://www.notar-drwingerter.de/` → `301` auf Apex

## 5. Nach dem Cutover (D, T+0 bis T+1)

- [ ] Smoke-Test-Skript gegen Produktion
- [ ] Alte URL-Stichprobe: `/LEISTUNGEN/IMMOBILIEN/` → 301 auf `/leistungen/immobilien/`
- [ ] Search Console: Property bestätigt, Sitemap eingereicht
- [ ] Bing Webmaster Tools: Sitemap eingereicht
- [ ] Search Console: AI-Performance-Report gesichtet (seit Juni 2026, ohne Klicks/Queries)
- [ ] Server-Log: Such-/Antwortbots werden mit 200 bedient (keine 403/404)
- [ ] Prompt-Panel-Baseline erfasst (25 Fragen × 5 Engines, 3 Läufe)
- [ ] 404-Report nach 24 h: keine Häufung alter URLs
- [ ] Lighthouse/PageSpeed gegen Produktion (mobil)
- [ ] Uptime-Monitor aktiv (`/` und `/notariat/`), Alarm an Büro-Adresse
- [ ] Baukasten-Zugang gesperrt oder dokumentiert (nicht gelöscht, 30 Tage)
- [ ] Übergabeprotokoll unterschrieben, Zugänge im Passwortmanager des Notariats
- [ ] GitHub-Pages-Vorschau deaktiviert oder auf `noindex` belassen (`05` §9) — keine zweite
      indexierbare Kopie der Website

## 6. Rollback (wenn nötig)

- [ ] Ursache eingegrenzt (DNS, TLS, Deployment, Inhalt)
- [ ] `git checkout <letzter Tag>` + `lftp mirror --reverse` (≈ 1 Minute)
- [ ] Oder: A-Record zurück auf alten Host (TTL 300 s → ≤ 5 Minuten)
- [ ] Mailpfad geprüft (MX unverändert?)
- [ ] Vorfall notiert: Zeitpunkt, Ursache, Maßnahme, Dauer

---

## Abnahmekriterien (objektiv)

| Kriterium | Schwelle |
| --- | --- |
| Erreichbarkeit | 100 % der Aufrufe liefern 200 (kein Login, keine Fehlerseite) |
| Transport | HTTPS erzwungen, HSTS gesetzt, kein HTTP-Inhalt |
| Ladezeit mobil | LCP ≤ 1,5 s (Lighthouse, Median aus 3 Läufen) |
| Seitengewicht | ≤ 90 KB pro Seite |
| Barrierefreiheit | axe: 0 Verstöße in Desktop und Mobil |
| Alt-URLs | 25/25 liefern 301 auf das dokumentierte Ziel |
| Strukturierte Daten | JSON-LD valide; `WebSite`, `Notary`, `Person`, `Service`, `WebPage` vorhanden |
| AI-Crawler | 200 für Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, ClaudeBot; `llms.txt` erreichbar |
| Rechtstexte | 0 offene `PRUEFEN`-Marker |
| Pflege | Eine Öffnungszeit ist in < 10 Minuten durch das Büro änderbar (Testlauf) |
