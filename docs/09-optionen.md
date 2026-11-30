# 09 — Optionen und Ausbaustufen

Zu jeder optionalen Position aus `00-roadmap.md` (Phase 5) ein Kurzdossier: Was, warum, Aufwand,
Risiko, Voraussetzung. Alle Optionen sind einzeln beauftragbar und unabhängig voneinander.

Reihenfolge = empfohlene Reihenfolge.

---

## E1 — Fotoshooting (Portrait, Team, Büro, Fassade)

**Ziel:** Eigene Bildwelt statt fremder Symbolik; Bildrechte geklärt.
**Umfang:** Briefing, Termin, 3–5 Motive, Auswahl, Aufbereitung in AVIF/WebP nach
`site/assets/README.md` (Budgets ≤ 60 KB Portrait, ≤ 150 KB Hero).
**Warum jetzt:** Die Seite funktioniert ohne Fotos — aber ein Portrait erhöht nachweislich Vertrauen
bei personenbezogenen Dienstleistungen. Es ist der einzige Inhalt, der fehlt.
**Aufwand:** 0,5 PT Projektleitung + Fotograf (Marktpreis 400–900 €).
**Risiko:** Einwilligungen (Mitarbeiter), kein „Stock-Lächeln", Konsistenz mit der Typografie.
**Voraussetzung:** Termin außerhalb der Beurkundungszeiten; schriftliche Nutzungsrechte.

---

## E2 — Eigene Marke statt Landeswappen

**Ziel:** Wiedererkennbarkeit, keine wappenrechtliche Grauzone.
**Umfang:** Monogramm/Wortmarke als SVG (bereits als Platzhalter vorhanden: „W" im Siegel-Look),
Anwendungen: Favicon, Apple-Touch-Icon, OG-Bild, Briefkopf-Andockpunkt.
**Warum:** Das bisherige „Logo" ist das Wappen des Landes Baden-Württemberg plus gesetzter Text —
kein eigenes Zeichen, keine Vektordatei, rechtlich nicht unproblematisch.
**Aufwand:** 1 PT.
**Risiko:** Geschmacksfrage beim Inhaber; Notare sind bei „Logos" konservativ. Zwei Entwürfe, eine
Runde.
**Voraussetzung:** Entscheidung des Notars; keine Ähnlichkeit mit Hoheitszeichen.

---

## E3 — Inhaltsausbau (FAQ, Glossar, Aktuelles)

**Ziel:** Sichtbarkeit bei konkreten Suchanfragen, weniger Telefonrückfragen.
**Umfang:** je Leistungsseite 4–6 Fragen („Was kostet ein Kaufvertrag bei 400.000 €?",
„Was bringe ich zum Notartermin mit?"), Checklisten „Das bringe ich mit", Gebührenbeispiele,
Glossar mit 20 Begriffen, `/aktuelles/` für Urlaub, Schließzeiten, Änderungen.
**Warum:** Die Seite beantwortet heute „was", aber nicht „wie viel" und „was muss ich mitbringen".
Genau das sind die Anrufe — und genau daraus entstehen zitierfähige Antworten für KI-Suche.
**Aufwand:** 2 PT (Redaktion + Struktur + JSON-LD `FAQPage`). Gebührenbeispiele erst nach Freigabe
durch den Notar; siehe `11-seo-geo-aeo-llmo.md` §6.2.
**Risiko:** rechtliche Aussagen in FAQ (Haftung) → Formulierungen „typischerweise", Verweis auf
Einzelfall. Pflegeaufwand.
**Voraussetzung:** Freigabe durch den Notar; keine Rechtsberatung im Einzelfall.

---

## E4 — Kontaktformular mit eigenem Endpunkt

**Ziel:** Komfort für Besucher, die nicht telefonieren wollen.
**Umfang:** Formular (Name, E-Mail, Anliegen, Nachricht — nicht mehr), Server-Endpunkt mit
Spam-Schutz (Honeypot + Rate-Limit + Zeitmessung), AVV mit dem Dienstleister, Löschkonzept,
Bestätigungsseite, Datenschutztext-Ergänzung.
**Warum nicht jetzt:** Ein statisches Hosting kann keine Formulare verarbeiten. Jede Zwischenlösung
(Fremddienst, `mailto:`) erzeugt genau die Probleme, die wir gerade beseitigt haben.
**Aufwand:** 1,5 PT + laufende Kosten (ca. 5–15 €/Monat).
**Risiko:** Datenschutz (Art. 28, TOM), Spam, Zustellbarkeit, Fehlerfälle. Deshalb nur mit
eigenem Endpunkt und klarer Zuständigkeit.
**Voraussetzung:** Entscheidung für einen Dienstleister in der EU; AVV; Ergänzung der
Datenschutzerklärung.

---

## E5 — Local SEO

**Ziel:** Bei „Notar Heilbronn" und „Notar in der Nähe" sichtbar sein.
**Umfang:** Google-Unternehmensprofil (Kategorie „Notar", Öffnungszeiten, Fotos, Leistungen),
Bing Places, einheitliche NAP-Daten (Name, Adresse, Telefon) auf allen Verzeichnissen,
Verlinkung von `notar.de`-Profil, Bewertungsstrategie (dezent, berufsrechtlich zulässig).
Nach Verifikation der Profile: `sameAs` im JSON-LD ergänzen (bewusst nicht in H0, siehe `12`).
**Warum:** Die organische Sichtbarkeit einer 17-Seiten-Site ist begrenzt; das Unternehmensprofil
liefert den größten Teil der lokalen Auffindbarkeit.
**Aufwand:** 1 PT initial, 0,5 PT/Jahr Pflege.
**Risiko:** Bewertungsmanagement (Antworten), keine Werbeversprechen (Berufsrecht).
**Voraussetzung:** Zugang zum Google-Konto des Notariats, Postkarten-Verifizierung.

---

## E6 — E-Mail-Authentifizierung (DMARC, DKIM, MTA-STS)

**Ziel:** Schutz vor gefälschten Mails im Namen des Notariats.
**Befund:** SPF endet auf `~all` (weich), **kein DMARC**, kein DKIM-Fund. Für ein Notariat ist das
ein reales Betrugsszenario (gefälschte Kostenrechnungen, „Notarkosten"-Phishing).
**Umfang:** SPF auf `-all` prüfen, DKIM mit NotarNet abstimmen, DMARC `p=none` → Monitoring →
`p=quarantine`, MTA-STS/TLS-RPT optional.
**Aufwand:** 0,5 PT + Abstimmung mit dem Mailprovider.
**Risiko:** Falsch konfiguriertes DMARC kann legitime Mail blockieren → schrittweise, mit Reports.
**Voraussetzung:** Zugriff auf die DNS-Zone (HRB/ROX) und Freigabe durch NotarNet.

---

## E7 — Content Security Policy verschärfen

**Ziel:** XSS-Fläche auf null.
**Stand:** CSP ist bereits gesetzt (`default-src 'none'`, `script-src 'none'`, `form-action 'none'`).
**Ausbau:** `report-uri`/`report-to` für Verstöße, danach `upgrade-insecure-requests`, Prüfung der
Header in CI (bereits im Apache-Test enthalten).
**Aufwand:** 0,5 PT.
**Risiko:** Gering — die Seite hat keine Skripte.

---

## E8 — Datenschutzfreundliche Reichweitenmessung

**Ziel:** Wissen, welche Seiten gesucht werden, ohne Tracking.
**Umfang:** Auswertung der Server-Logs (keine Cookies, keine IP-Speicherung über 24 h), monatlicher
Report: Seitenaufrufe, 404-Liste, Referrer-Domains (aggregiert), AI-Referrals
(`chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, `gemini.google.com`) und Bot-Hits
(GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot). Ergänzend das Prompt-Panel aus `11` §7.
**Warum:** Die Frage „welche Leistung interessiert?" ist mit Logs beantwortbar; dafür braucht es
kein Google Analytics und kein Consent-Banner.
**Aufwand:** 0,5 PT initial, 0,25 PT/Monat.
**Risiko:** Datenschutz (Logs sind personenbeziehbar) → kurze Frist, Aggregation, im Datenschutztext
benannt (bereits so beschrieben).
**Voraussetzung:** Log-Zugang beim Hoster.

---

## E9 — Barrierefreiheitserklärung und Feedback-Kanal

**Ziel:** Transparenz und Beschwerdeweg.
**Stand:** Eine Seite `/barrierefreiheit/` existiert bereits (Umfang, Prüfverfahren, Kontakt).
**Ausbau:** Verweis auf die Durchsetzungsstelle nach BFSG (falls anwendbar), feste Antwortfrist,
jährliche Überprüfung mit Datum.
**Aufwand:** 0,5 PT.
**Risiko:** Keine — solange keine Konformität behauptet wird, die nicht geprüft ist.

---

## Offene Entscheidungen (nicht optional, sondern Voraussetzung)

| # | Entscheidung | Warum blockierend |
| --- | --- | --- |
| 1 | STRATO-Paket: frei nutzbarer Webspace mit SFTP? | legt Option A/B des Hostings fest (`05` §2) |
| 2 | Wer verwaltet die DNS-Zone (HRB/ROX)? | ohne Zugriff kein Cutover |
| 3 | Bildrechte und Wappenfrage | beeinflusst Startbild und Marke |
| 4 | Ist der DSB noch bestellt? | Datenschutzseite nennt ihn namentlich |
| 5 | Bleibt NotarNow das Formularportal? | betrifft `/formulare/` und Datenschutztext |
