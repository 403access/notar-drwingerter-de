# 06 — Angebot

> **Hinweis für die Übergabe:** Dies ist ein Angebotsentwurf. Preise, Fristen und
> Vertragsdetails sind Platzhalter, die vor Versand an die eigene Kalkulation angepasst
> werden müssen. Rechtlich verbindlich wird es erst mit Ihrer Unterschrift.

---

**Angebot Nr. 2026-11-29-01**
für **Notar Dr. Alexander Wingerter**, Uhlandstraße 21, 74072 Heilbronn
Datum: 29.11.2026 · Aktualisiert: 30.11.2026 · Gültig bis: 31.01.2027

---

## 1. Ausgangslage

Wir haben den bestehenden Auftritt `notar-drwingerter.de` technisch geprüft (Crawl aller 28 Seiten,
Messung von Ladezeit und Headern, Screenshots auf Desktop und Mobilgerät, Prüfung von Impressum,
Datenschutz, Links und Barrierefreiheit). Kurzfassung von drei Befunden:

1. **Rund jeder vierte Aufruf** (11 von 40 Messungen) landet nicht auf Ihrer Seite, sondern auf einer
   Anmeldemaske des Baukastens („Geschützter Bereich").
2. **HTTPS wird auf unverschlüsseltes HTTP umgeleitet**, und zwar auf einen internen Hostnamen
   (`571125261.swh.strato-hosting.eu`). Die Adresszeile zeigt damit nicht mehr Ihren Namen.
3. **Google erhält die Anweisung, eine fremde Domain zu indexieren** (`15761594454.web4business.net`) —
   über `canonical`, `sitemap.xml` und `robots.txt` auf allen Seiten.

Dazu: 3,1 MB Seitengewicht (davon ein 2,4-MB-Bild), keine Barrierefreiheit (Fokus entfernt, Bilder ohne
Alternativtext), keine eigene Datenschutzseite, ein toter ODR-Link und Pflichtfelder im Formular, die
für eine einfache Anfrage nicht erforderlich sind.

**Wichtig:** Punkt 1 und 2 sind unabhängig von einem Relaunch und sollten sofort behoben werden
(Position 0).

---

## 2. Leistungsumfang

### Position 0 — Sofortmaßnahme (optional, vorab)

| Leistung | Ergebnis | Preis |
| --- | --- | --- |
| Anmeldeschranke im Baukasten deaktivieren, HTTPS erzwingen, Domain direkt auf den Webspace zeigen lassen, Datenschutzerklärung auf den tatsächlichen Zustand korrigieren | Seite ist wieder für alle erreichbar und verschlüsselt | **490 €** |

Wird bei Beauftragung des Relaunch vollständig angerechnet.

### Position 1 — Relaunch (Festpreis)

| # | Leistung | Umfang | Aufwand | Preis |
| --- | --- | --- | --- | --- |
| 1.1 | Analyse & Konzept | Ist-Analyse, Informationsarchitektur, Designkonzept, technisches Konzept | 2,5 PT | 1.400 € |
| 1.2 | Gestaltung | Designsystem (Farben, Typografie, Komponenten), Layout für 17 Seiten, Favicon/Monogramm als SVG | 1,5 PT | 1.100 € |
| 1.3 | Umsetzung | 17 Seiten in HTML/CSS, responsiv, ohne Framework, ohne JavaScript, ohne externe Ressourcen | 3,5 PT | 2.300 € |
| 1.4 | Inhalte | Übernahme und redaktionelle Straffung der vorhandenen Texte, Struktur, Bildplatz-Konzept | 1,5 PT | 900 € |
| 1.5 | Rechtstexte | Impressum nach § 5 DDG (inkl. Kammer, Aufsicht, Berufsrecht, Haftpflicht), eigenständige Datenschutzerklärung, Ersatz des ODR-Hinweises | 1 PT | 700 € |
| 1.6 | SEO, GEO & AEO | Titles/Descriptions je Seite, Canonicals, Open Graph, Entity-Graph (`WebSite`, `Notary`, `Person`, `Service`), Antwortblöcke, `dateModified`, Sitemap, robots.txt inkl. AI-Crawler-Policy, 301-Map aller Alt-URLs | 1 PT | 700 € |
| 1.7 | Barrierefreiheit | WCAG 2.2 AA, Tastaturbedienung, Kontraste, Landmarks, Skip-Link, Prüfung mit axe (Desktop und Mobil) | 1 PT | 700 € |
| 1.8 | CI & Deployment | Pipeline (HTML-Validierung, CSS-Lint, Linkcheck, A11y, Performance-Budgets), Staging, automatisches Deployment, Rollback | 1 PT | 800 € |
| 1.9 | Übergabe | Übergabeprotokoll, Pflege-Anleitung, Einweisung (60 Min., Videoaufzeichnung) | 0,5 PT | 400 € |
| | **Summe Relaunch** | | **13,5 PT** | **9.000 €** |
| | **Paketpreis (Festpreis)** | | | **7.900 €** |

Der Paketpreis gilt bei Beauftragung aller Positionen; er ist ein Festpreis, keine Schätzung.
Nachträgliche Wünsche werden als Change Request nach Aufwand (95 €/h) oder als Option (Abschnitt 3)
beauftragt.

### Enthalten

* Vollständiges Git-Repository mit Historie und Release-Tags.
* Live-Schaltung inkl. DNS-Begleitung und Cutover-Runbook (max. 2 h Koordination).
* Smoke-Tests nach Deployment, 30 Tage Nachbetreuung bei Fehlern (Gewährleistung).
* Alle Leistungen aus `docs/00-roadmap.md` Phase 2 und 3 (Positionen B1–B9, C1–C3).
* Sichtbarkeit in Suche und KI-Antworten als Teil von 1.6: Entity-Graph, Antwortblöcke und
  zitierfähige Fakten — kein separater „GEO“-Posten. Eine Garantie auf Zitate gibt es nicht.
* Eine Korrekturschleife pro Seite (Texte/Details) innerhalb von 14 Tagen nach Abnahme.

### Nicht enthalten

* Rechtsberatung. Die Rechtstexte werden fachlich erstellt; die abschließende Prüfung durch Ihre
  Kanzlei bzw. Ihren Datenschutzbeauftragten bleibt bei Ihnen.
* Fotoproduktion (Option O1) und Erwerb von Bildrechten.
* Hosting-, Domain- und Zertifikatskosten (laufend, beim Hoster).
* Laufende Pflege nach Ablauf der 30 Tage (Option O4).
* Übersetzungen, Fremdsprachen, Newsletter, Terminbuchung, Mandantenportal.

---

## 3. Optionen (jederzeit separat beauftragbar)

| # | Option | Nutzen | Preis |
| --- | --- | --- | --- |
| O1 | Fotoshooting-Begleitung (Portrait, Team, Büro; Fotograf wird vermittelt) | Vertrauen, eigene Bildwelt, geklärte Rechte | 650 € + Fotograf |
| O2 | Eigenständige Marke: Monogramm/Wortmarke als Vektorgrafik, Anwendungsbeispiele | Wiedererkennung, Unabhängigkeit vom Landeswappen | 900 € |
| O3 | Inhaltsausbau: FAQ je Leistung, Checklisten, Glossar, „Aktuelles" | mehr Sichtbarkeit bei Suchanfragen und in KI-Antworten, weniger Telefonrückfragen | 1.400 € |
| O4 | Wartung „Aktiv": Monitoring, 2 h Änderungen/Monat, Quartalsbericht | Seite bleibt aktuell und schnell | 149 €/Monat |
| O4a | Wartung „Basis": Monitoring, TLS-Prüfung, 1 h Änderungen/Quartal | minimale Absicherung | 69 €/Monat |
| O5 | Kontaktformular mit eigenem Endpunkt, AVV, Spam-Schutz | Komfort für Besucher | 900 € |
| O6 | Local SEO: Google-Unternehmensprofil, Bing Places, Verzeichnisse, einheitliche NAP-Daten | Sichtbarkeit bei „Notar Heilbronn" | 700 € |
| O7 | E-Mail-Härtung: DMARC, DKIM, TLS-Reporting (mit NotarNet) | Schutz vor gefälschten Notar-Mails | 450 € |
| O8 | KI-Sichtbarkeit messen: Prompt-Panel (25 Fragen × 5 Engines), Server-Log-Auswertung, monatlicher Kurzbericht | Sie sehen, ob und wie Sie zitiert werden — ohne Tracking | auf Anfrage |

O8 wird nach Umfang kalkuliert (Richtwert 0,5 PT/Monat) und ist mit O4 kombinierbar. Es ersetzt
keine Inhaltsarbeit: Messen zeigt den Ist-Zustand, O3 verändert ihn.

---

## 4. Zeitplan

| Woche | Inhalt | Mitwirkung Ihrerseits |
| --- | --- | --- |
| 1 | Freigabe Inhaltsstruktur, Texte sichten | 1 h |
| 2 | Gestaltung (Zwischenstand zur Ansicht) | 1 h Feedback |
| 3 | Umsetzung, Inhalte eingepflegt | – |
| 4 | Rechtstexte, Prüfung, Korrekturschleife | 1–2 h (Kanzlei/DSB) |
| 5 | Abnahme, Cutover, Einweisung | 2 h |

Voraussetzung: Zugänge (STRATO, web4business, DNS) liegen in Woche 1 vor. Andernfalls verschiebt sich
der Cutover entsprechend — die Umsetzung läuft unabhängig davon weiter.

---

## 5. Preise und Zahlung

* Alle Preise in Euro, **netto zzgl. 19 % USt.**
* Zahlungsplan: 40 % bei Auftrag, 40 % nach Abnahme der Gestaltung, 20 % nach Live-Schaltung.
* Zahlungsziel: 14 Tage netto.
* Reisekosten: keine (Remote-Leistung); Termine vor Ort nach Absprache.
* Hosting/Domain: Kosten bleiben beim Kunden (bestehender STRATO-Vertrag), voraussichtlich keine
  Mehrkosten.

---

## 6. Was Sie bekommen — und was Sie davon haben

| Ergebnis | Nutzen |
| --- | --- |
| Seite ist zu 100 % erreichbar und verschlüsselt | ~400 verlorene Besucher pro Monat zurückgewonnen (bei 1.500 Besuchen/Monat und 27 % Fehlerquote) |
| ≤ 60 KB statt 3.100 KB | Seite ist auf dem Handy in unter einer Sekunde da; Besucher bleiben |
| eigene Domain in Canonical und Sitemap | Sichtbarkeit, die Ihnen gehört und nicht dem Baukasten |
| keine Cookies, kein Banner, keine Fremdsysteme | Datenschutz, der der Erklärung entspricht — und ein ruhigerer erster Eindruck |
| WCAG 2.2 AA | Nutzbar für alle, inkl. älterer Zielgruppe mit Sehschwäche |
| Entity-Graph und Antwortblöcke | In Suche und KI-Antworten klar als Notariat in Heilbronn erkennbar — Chance auf Zitate, keine Garantie |
| Git + Pipeline + Rollback | Änderungen sind nachvollziehbar und in Minuten rückgängig zu machen |
| Dokumentation + Einweisung | Sie sind nicht von einer Person oder einem Anbieter abhängig |

---

## 7. Rahmenbedingungen

* **Abnahme:** Schriftlich nach Sichtprüfung; gilt als erfolgt, wenn keine Mängel innerhalb von
  10 Werktagen gerügt werden.
* **Gewährleistung:** 12 Monate auf Mängel der Leistung; 30 Tage kostenfreie Korrektur von
  Inhalten nach Live-Schaltung.
* **Rechte:** Mit vollständiger Zahlung gehen alle Nutzungsrechte an Gestaltung, Code und Texten
  (soweit von uns erstellt) auf Sie über — unbefristet, räumlich unbegrenzt, für alle Medien.
* **Vertraulichkeit:** Wir verarbeiten ausschließlich die für das Projekt nötigen Daten, keine
  Mandantendaten; auf Wunsch Abschluss einer Vertraulichkeitsvereinbarung.
* **Datenschutz:** Auftragsverarbeitung nach Art. 28 DSGVO wird bei Bedarf geschlossen (z. B. bei
  Zugriff auf das Hosting).
* **Referenz:** Nennung als Referenz nur mit Ihrer ausdrücklichen Freigabe.
* **Kündigung:** Beidseitig mit 14 Tagen Frist zum Monatsende; bereits erbrachte Leistungen werden
  nach Aufwand abgerechnet, mindestens jedoch 25 % des Paketpreises.

---

## 8. Warum Festpreis

Weil Sie Planungssicherheit brauchen und weil der Umfang klar ist: 17 Seiten, keine Datenbank, keine
Schnittstellen. Wenn wir uns verschätzen, ist das unser Risiko — nicht Ihr Diskussionsthema.

---

## 9. Nächster Schritt

Ein 20-minütiges Gespräch (telefonisch oder bei Ihnen) mit drei Fragen:

1. Ist der Befund nachvollziehbar? (Wir zeigen die Messungen live.)
2. Wollen Sie Position 0 sofort — unabhängig von allem anderen?
3. Passt der Zeitplan zu Ihrem Büroalltag?

Wenn ja: Eine E-Mail mit „Beauftragung Position 1" genügt, wir starten in der Folgewoche.

---

*Erstellt am 29.11.2026 · Aktualisiert am 30.11.2026 (H0: Entity-Graph, Antwortblöcke,
AI-Crawler-Policy) · Alle technischen Angaben beruhen auf der Messung vom 29.11.2026 und sind im
Repository (`_research/facts.json`, `docs/01-ist-analyse.md`) belegt. Die Einordnung von SEO, GEO,
AEO und LLMO steht in `docs/11-seo-geo-aeo-llmo.md`, das Umsetzungsprotokoll in `docs/12-h0-umsetzung.md`.*
