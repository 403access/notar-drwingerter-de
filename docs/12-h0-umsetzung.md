# 12 — H0 umgesetzt: Entity-Graph, Antwortblöcke, AI-Policy

**Stand:** 30. November 2026. Umsetzung von H0 (A1–A6) aus `11-seo-geo-aeo-llmo.md` §6.1.
Kein neues Deployment, kein neues Budget, keine neuen Laufzeit-Abhängigkeiten.

---

## 1. Auftrag und Abgrenzung

Umgesetzt wurde ausschließlich H0 — die Maßnahmen, die vor dem Livegang wirken und ohne
redaktionelle Freigabe neuer Rechtsaussagen auskommen:

| # | Maßnahme | Status |
| --- | --- | --- |
| A1 | Entity-Graph: `WebSite`, `Notary`, `Person`, `Service` | ✅ |
| A2 | Antwortblock „Auf einen Blick“ auf den Leistungsseiten | ✅ |
| A3 | `dateModified` je bearbeiteter Seite | ✅ |
| A4 | Interne Verlinkung Leistung → Kosten → Formulare | ✅ |
| A5 | `robots.txt` mit expliziter AI-Policy | ✅ |
| A6 | `llms.txt` (Hygiene, ohne Erwartung) | ✅ |

**Nicht** Teil von H0 und weiterhin offen: FAQ (B1), Checklisten (B2), Gebührentabelle (B3),
Glossar (B4), Google-Unternehmensprofil/Bing Places/NAP (B5), Prompt-Panel und Log-Auswertung
(C1–C3). Siehe §6.

H0 ist in Position 1.6 des Angebots enthalten (1 PT) und begründet keine zusätzliche Position.

**Wichtig:** Es wurden **keine neuen Rechtsaussagen** ergänzt. Die Antwortblöcke fassen
ausschließlich Inhalte zusammen, die auf derselben Seite bereits stehen. Gebührenbeträge,
Fristen und Paragrafen bleiben B3 vorbehalten und brauchen die Freigabe des Notars.

---

## 2. Änderungen im Einzelnen

### 2.1 Entity-Graph (`site/index.html`)

Das einzelne `Notary`-Objekt wurde durch einen `@graph` ersetzt:

- `WebSite` (`#website`) mit `publisher` → `#notariat`, `inLanguage`, `dateModified`.
- `Notary` (`#notariat`) mit `founder` und `employee` → `#person`, `areaServed` (Stadt Heilbronn
  und Landkreis).
- `hasOfferCatalog` mit sechs `Offer`-Einträgen, die exakt auf die sechs Leistungsseiten zeigen.
- `Person` (`#person`) mit derselben `@id` wie auf `/notar/`, inklusive `memberOf`
  (Notarkammer Baden-Württemberg, URL aus dem Impressum) — dadurch referenzieren beide Seiten
  dieselbe Entität statt zweier namensgleicher Personen.

Bewusst **nicht** aufgenommen: `sameAs`. Es gibt derzeit keine verifizierte Profil-URL
(Google-Unternehmensprofil, `notar.de`), und erfundene URLs wären schlechter als keine.
`sameAs` wird nach B5 mit den echten Profilen ergänzt.

### 2.2 Leistungsseiten (6 Seiten)

Jede Seite `leistungen/{immobilien,unternehmen,vererben,schenken,familie,notfallvorsorge}/`
erhielt:

1. **`@graph`** aus `BreadcrumbList` (unverändert), `Service` (Name, `serviceType`, `provider`,
   `areaServed`) und `WebPage` (`dateModified`, `isPartOf`, `about`).
2. **Antwortblock** direkt unter der H1, 4 Fakten, 25–35 Wörter, ohne neue Überschriftenebene
   (kein Eingriff in die Dokumentstruktur).
3. **Zwei interne Links** im Aside: „Alle Formulare im Überblick“; bei Vorsorge zusätzlich
   „Kosten einer Beurkundung“.

Beispiel Immobilien:

> **Auf einen Blick**
> - Kaufvertrag, Auflassung und Grundbuchvollzug aus einer Hand.
> - Der Notar sichert Käufer und Verkäufer ab, bevor Geld fließt.
> - Mitbringen: Ausweis, Grundbuchauszug, bei Wohnungen die Teilungserklärung.
> - Gebühren nach GNotKG – Beispiele auf der Kostenseite.

### 2.3 Personenseite (`site/notar/index.html`)

`Person` ergänzt um `url`, `image`, `alumniOf` als `CollegeOrUniversity` und `memberOf`
(Notarkammer). Dazu ein `WebPage`-Knoten mit `dateModified` und `about` → `#person`.

### 2.4 Gestaltung (`site/assets/css/style.css`)

Neue Komponente `.glance` (20 Zeilen): goldene Oberkante, Papierhintergrund, Versal-Label,
Liste. Keine Schriftart, kein Bild, keine externe Ressource. Die CSS-Version wurde auf
`2026-11-30-3` gehoben und in allen 18 HTML-Dateien nachgezogen (der Budget-Check erzwingt
Konsistenz).

### 2.5 Crawler-Policy (`site/robots.txt`)

Explizite Gruppen statt eines pauschalen `User-agent: *`:

- **Such- und Antwortmaschinen** (Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User,
  PerplexityBot, ClaudeBot, Claude-User): `Allow: /`.
- **Trainings-Crawler** (GPTBot, Google-Extended, CCBot): ebenfalls erlaubt, damit Marke und
  Fakten in Modellen präsent bleiben.
- `Disallow: /404.html` in jeder Gruppe, Sitemap unverändert.

Hinweis: `Google-Extended` steuert Gemini-Training/Grounding, nicht das Search-Ranking.

### 2.6 `site/llms.txt`

Neu, 30 Zeilen: Kurzprofil, sechs Leistungen, Kontakt/Kosten/Formulare, Rechtliches, Stand.
Der Datei ist im Analyse-Dokument ausdrücklich **keine Wirkung** zugeschrieben; sie ist
Hygiene, kein Hebel. Google nutzt sie nicht.

### 2.7 Sitemap

`lastmod` aller 17 Einträge auf `2026-11-30` gesetzt, weil sich CSS und Inhalte geändert haben.
`changefreq`/`priority` unverändert.

### 2.8 Begleitdokumente

Mit H0 konsistent nachgezogen: `00-roadmap.md` (B9), `02-soll-konzept.md` (§6),
`03-vergleich.md` (Kennzahlen), `04-ci.md` (Budget), `06-angebot.md` (Position 1.6, O3/O6/O8),
`08-umsetzungsprotokoll.md` (B9), `09-optionen.md` (E3/E5/E8), `10-launch-checkliste.md`
(Technik und Nachlauf) sowie `11-seo-geo-aeo-llmo.md` (Umsetzungsstand).

---

## 3. Prüfung

Alle Gates aus `package.json`, ausgeführt am 30.11.2026:

| Prüfung | Ergebnis |
| --- | --- |
| `npm run lint:html` (html-validate, a11y-Regeln) | ✅ |
| `npm run lint:css` (stylelint) | ✅ |
| `npm run budget` | ✅ HTML max. 16,7 KB (Limit 25 KB), Seite max. 43,5 KB (Limit 90 KB), CSS 23.309 B (Limit 28.672 B), JS 0 B |
| `npm run check:links` | ✅ 506 interne Links, 18 Seiten, 17 Sitemap-Einträge |
| `npm run a11y` (axe-core, WCAG 2.2 AA) | ✅ 0 Verstöße in Desktop- und Mobil-Viewport |
| `npm run lhci` (5 URLs × 3 Läufe) | ✅ alle Assertions: Performance ≥ 0,95; A11y, Best Practices, SEO = 1,0 |
| JSON-LD | ✅ valides JSON in allen Blöcken (Budget-Skript) |

Zusätzlich: Sichtprüfung der Leistungsseite in 1280 px und 390 px. Der Antwortblock sitzt unter
dem Lede, bricht auf Mobil sauber um und verdrängt keine Navigation.

**Nicht** geprüft: ob Google die neuen Knoten als Rich Results zeigt (das ist keine
Konfigurationsfrage, sondern Zeit), und ob Modelle die Seite tatsächlich zitieren (C2).

---

## 4. Was sich messbar ändert — und was nicht

| Größe | vorher | nachher |
| --- | --- | --- |
| JSON-LD-Knoten homepage | 1 (`Notary`) | 3 (`WebSite`, `Notary`, `Person`) + 6 Offers |
| JSON-LD-Knoten Leistungsseite | 1 (`BreadcrumbList`) | 3 (+ `Service`, `WebPage`) |
| Antwortblöcke unter H1 | 0 | 6 |
| Interne Links je Leistungsseite | 8–9 | 10–11 |
| Crawler-Policy | pauschal | explizit, 10 Bots |
| Zitierfähige Fakten pro Leistungsseite | 0–1 | 3–4 |

Nicht messbar ist damit mehr Traffic. Das ist auch nicht das Ziel von H0. Die Wirkung ist
strukturell: Maschinen finden eine klarere Entität, mehr Fakten und einen kürzeren Weg zu
Kosten und Formularen.

---

## 5. Rollback

Die Änderungen sind rein statisch. Rollback = letzten Commit zurücknehmen:

```bash
git revert <commit>        # nach dem Commit
git restore site/          # solange nicht committet
```

Es gibt keine Migration, keine Daten, keine DNS-Änderung. Ein Rollback ist jederzeit möglich,
auch nach Deploy (SFTP-Deploy erneut ausführen).

---

## 6. Offene Punkte (bewusst nicht in H0)

1. **`sameAs`** — braucht die echten URLs von Google-Unternehmensprofil und `notar.de`-Profil.
   Ohne Verifikation nicht eingetragen.
2. **Google-Unternehmensprofil, Bing Places, NAP** (B5) — externe Konten, Postkarten-Verifizierung,
   Zugang des Notariats nötig.
3. **FAQ, Checklisten, Gebührentabelle, Glossar** (B1–B4) — Redaktion und Freigabe; die
   Gebührentabelle ist der größte Einzelhebel, aber auch der sensibelste.
4. **Messung** (C1–C3) — Log-Zugang beim Hoster, Prompt-Panel, GSC-AI-Report.
5. **Sichtbares Datum** — der Footer trägt bereits „Stand: November 2026“ auf jeder Seite. Ein
   zweites Datum im Artikel wurde bewusst nicht ergänzt, um keine Scheingenauigkeit zu erzeugen.
6. **Rechtliche Freigabe** — die bestehenden `PRUEFEN`-Marker in Impressum, Datenschutz und
   Notariat bleiben unverändert. Die neuen Texte enthalten keine neuen Rechtsaussagen, gehen aber
   wie alle Inhalte durch den Notar.

---

## 7. Nächster Schritt

Empfohlen: **B3 (Gebührentabelle) plus B2 (Checklisten)**, weil beide direkt an die neuen
Antwortblöcke anschließen und die häufigsten Anrufe ersetzen. Danach B1 (FAQ) und B5 (Local
Entity). Die Messung (C1/C2) läuft parallel an, sobald die Seite live ist — vorher gibt es
keine Logs, die man auswerten könnte.
