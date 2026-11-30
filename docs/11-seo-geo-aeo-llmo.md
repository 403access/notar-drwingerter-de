# 11 — SEO vs. GEO vs. AEO vs. LLMO

**Lagebild November 2026 und was wir an `site/` konkret ändern.**
Bezugsprojekt: notar-drwingerter.de. Ergänzt `01-ist-analyse.md` (SEO-Kapitel), `09-optionen.md`
(E3, E5, E8) und `10-launch-checkliste.md`.

> **Nachtrag 30.11.2026:** H0 (A1–A6) ist umgesetzt und geprüft. Umsetzungsprotokoll:
> `12-h0-umsetzung.md`. Die Ist-Analyse in §4 beschreibt bewusst den Stand **vor** der Umsetzung.

---

## 0. Kurzfassung

1. **Es gibt einen Kanal, nicht vier.** SEO ist die Disziplin; GEO, AEO und LLMO sind Etiketten
   für Teilausgaben davon. Google sagt das seit 2025 ausdrücklich („Good SEO is good GEO“), und
   für die Google-Suche stützen die Daten es: gleiche Rankings, gleiche Qualitätssignale.
2. **Der Unterschied liegt in der Ausgabe, nicht im Handwerk.** Klassische SERP = Link.
   AI Overview / AI Mode = zitierter Auszug. ChatGPT / Perplexity = synthetisierte Antwort mit
   Quellen. Wer zitiert werden will, muss **zitierfähig** sein — eine Content- und Entity-Frage.
3. **Die Zahlen sind real, aber schlecht definiert.** Zero-Click: 68 % (US, alle Geräte, 2026)
   gegenüber 22 % (US-Desktop, Q1 2026). Wer eine Zahl ohne Definition nennt, verkauft etwas.
4. **Für ein Notariat ist der Hebel ungewöhnlich klar:** lokale Entity plus präzise Fakten
   (Gebühren, Unterlagen, Ablauf). KI-Antworten sind bei genau diesen Fragen oft falsch. Wer die
   korrekte, zitierbare Quelle ist, gewinnt Vertrauen und Anrufe — nicht Traffic.
5. **Unsere Seite ist technisch besser als der Wettbewerb und inhaltlich zu dünn für AI-Zitate.**
   Reihenfolge: Entity-Graph → Antwortblöcke → Faktenseiten → Messung. Kein separates GEO-Budget.

---

## 1. Begriffe: vier Namen, drei Sachen

| Begriff | Herkunft | Versprechen | Was tatsächlich dahinter steckt | Für uns |
| --- | --- | --- | --- | --- |
| **SEO** | 1990er | in Ergebnislisten ranken | Crawlbarkeit, Indexierung, Relevanz, Autorität, Nutzerzufriedenheit | Fundament |
| **AEO** (Answer Engine Optimization) | ~2017, Featured Snippets & Sprachassistenten | „die Antwort sein“, Position 0 | extrahierbare Antwortblöcke, Frage-Antwort-Struktur, Schema | Formatregel |
| **GEO** (Generative Engine Optimization) | 2024, Aggarwal et al. (KDD) | in generativen Antworten zitiert werden | Retrieval, Zitierfähigkeit, Entitätenklarheit; Studien: Quellen, Zitate, Statistiken erhöhen die Sichtbarkeit | Zielgröße |
| **LLMO / LLM SEO / AI SEO** | ~2023, Agenturen | „von LLMs verstanden werden“ | meist dasselbe wie GEO, plus Modellwissen und Reputation; häufig Deckmantel für `llms.txt` | kein eigenes Programm |
| **AIO** | 2024 | in AI Overviews erscheinen | Google-Oberfläche, gleiche Rankings | Beobachtungsfläche |
| **„GEO“ (2. Bedeutung)** | Local SEO | „Notar in der Nähe“ | Geotargeting, Maps, NAP | anderes Thema → E5 |

**Der Streit ist ein Marketingstreit, kein Technikstreit.** Jedes neue Etikett erzeugt eine neue
Budgetzeile. Google hat im Juni 2026 auf Think with Google klargestellt: AI Mode und AI Overviews
laufen auf denselben Ranking- und Qualitätssystemen wie die klassische Suche, es gibt keinen
separaten „GEO-Kanal“ zu kaufen. Danny Sullivan hatte das schon im September 2025 pointiert
(„Good SEO is good GEO, or AEO, AIO, LLM SEO, or LMNOPO“).

**Wo die Gleichsetzung endet — und das ist der ehrliche Teil:**

1. **Retrieval vs. parametrisches Wissen.** Zitate entstehen fast immer aus Retrieval (RAG über
   einen Index), nicht daraus, dass ein Modell unsere Marke „kennt“. Deshalb ist Entity-Arbeit
   (gleiche Namen, gleiche Adresse, belegbare Profile) wichtiger als „Model-Training“.
2. **Google vs. fremde Engines.** Google nutzt einen Index. Copilot hängt am Bing-Index.
   Perplexity und OpenAI crawlen selbst. Ein `llms.txt` hilft keinem davon nachweisbar.
3. **Zitat ≠ Klick ≠ Anruf.** AEO optimiert historisch auf die Null-Klick-Antwort, GEO auf den
   Zitatanteil. Für ein Notariat zählt am Ende der Anruf. Zitate ohne Anruf sind Reputation, kein Umsatz.

**Fazit der Begriffsprüfung:** Wir übernehmen „GEO“ als **Zielgröße** (Zitatanteil), „AEO“ als
**Formatregel** (Antwort zuerst), „SEO“ als **Disziplin** (Crawl, Index, Relevanz, Autorität) und
ignorieren „LLMO“ als Produktnamen. In Kundenkommunikation: „Sichtbarkeit in Suche und KI-Antworten“,
nicht vier Anglizismen.

---

## 2. Marktlage 2026 — Zahlen und ihre Grenzen

| Befund | Zahl | Quelle (Stand) | Belastbarkeit |
| --- | --- | --- | --- |
| Zero-Click-Suchen, US, alle Geräte | **68,01 %** (Jan–Apr 2026) | SparkToro/Similarweb, Juni 2026 | Panel-Modell, Google-App ausgeschlossen; Definition „kein Klick irgendwohin“ |
| Zero-Click, US-Desktop, andere Definition | 22,4 % (Q1 2026) | Datos State of Search | zählt Re-Search separat; **nicht** mit oben vergleichbar |
| AI Overviews: Anteil der Queries | 20 % / ~48 % / 39,4 % | SparkToro / BrightEdge / Comscore (2026) | drei Messungen, drei Panels — Spannweite ist die Aussage |
| CTR mit AI Overview | **8 % vs. 15 %** ohne | Pew Research, Juli 2025 (68.879 Suchen) | die methodisch sauberste Zahl im Feld |
| AI Mode: Zero-Click | 92–94 % | Semrush, Juli 2025 | Vendor-Daten, frühe Phase |
| AI Mode: Nutzung | 1 Mrd. MAU (Google), 0,34 % der Suchen (SparkToro) | I/O 2026 / Juni 2026 | Reichweite und Anteil widersprechen sich nicht: viele Nutzer, wenige Suchen |
| Überschneidung AIO ↔ organisch | 86 % gleiche Antwort, **13,7 % gleiche URL** | Ahrefs, 2026 (Sekundärquelle) | zeigt: gleiche Rankings, andere Quellenauswahl |
| `llms.txt` | kein messbarer Effekt bei 300.000 Domains | SE Ranking, 2026 (Sekundärquelle) | Google nutzt es nicht |
| AI-Referrals: Conversion | 4,4× organisch | Semrush, 2025 | Vendor, kleine Basis — Richtung, keine Planungszahl |

**Deutschland:** AI Overviews seit März 2025 aktiv (SISTRIX: ~20 % der Anfragen), AI Mode seit
7./8. Oktober 2025 in DACH. Seit Juni 2026 gibt es in der Search Console einen AI-Performance-Report
— ohne Klicks und ohne Queries. Das ist der Stand, mit dem wir planen müssen: **Sichtbarkeit wird
messbarer, Zustrom nicht.**

**Was daraus folgt:**

- Informationsanfragen verlieren Klicks. Transaktionale und lokale Anfragen behalten sie.
- Zitatanteil und Ranking korrelieren, sind aber nicht identisch. Wer nur Rang 1 misst, misst die
  falsche Größe.
- Google ist kein Sonderfall mehr, aber auch nicht der einzige Index. Bing/ Copilot ist für ein
  lokales Publikum der zweitwichtigste Kanal — und wird fast überall vergessen.

---

## 3. Was das für ein Notariat heißt

| Intent | Beispiel | Oberfläche 2026 | Was gewinnt |
| --- | --- | --- | --- |
| lokal / navigational | „Notar Heilbronn“ | Maps, GBP, organisch | Unternehmensprofil, NAP, Website |
| transaktional | „Kaufvertrag beurkunden lassen“ | organisch, Anruf | Leistungsseite, Telefonnummer, Ablauf |
| informativ | „Was kostet ein Notar bei 400.000 €?“ | AI Overview, AI Mode, ChatGPT | **zitierfähige Kostentabelle** |
| dokumentär | „Welche Unterlagen zum Notartermin?“ | AI-Antwort, PDF, Chat | **Checkliste als eigene Seite** |
| reputativ | „Notar Wingerter Erfahrungen“ | Brand-SERP, AI-Antwort | echte Signale, keine gekauften Bewertungen |

Zwei Konsequenzen:

1. **Der Traffic, den KI wegnimmt, war für uns ohnehin wertlos.** Wer „Was kostet ein Notar“ googelt,
   ruft nicht an — er informiert sich. Der Anruf kommt bei „Kaufvertrag Heilbronn“ und bei der
   Empfehlung. KI-Sichtbarkeit ist deshalb primär **Vertrauens- und Korrekturarbeit**, kein Akquisekanal.
2. **Das größte Risiko ist die falsche Zahl.** Notargebühren sind deterministisch (GNotKG), werden
   von Modellen aber regelmäßig falsch geschätzt („1–1,5 % vom Kaufpreis“). Wenn unsere Seite die
   belastbare Tabelle liefert, werden wir die Quelle, die den Fehler korrigiert. Wenn nicht, korrigiert
   uns niemand.

**Berufsrechtlicher Filter (PRUEFEN):** Keine Werbeversprechen, keine Erfolgsgarantien, keine
gekauften Bewertungen, sachliche Darstellung. Jede neue Textpassage geht vor Veröffentlichung durch
den Notar. Die bestehende Regel aus `09-optionen.md` (E3/E5) gilt unverändert.

---

## 4. Ist-Zustand von `site/`

### 4.1 Was bereits stark ist

| Dimension | Befund |
| --- | --- |
| Technik | statisch, 0 Byte JS, 24–32 KB, Lighthouse 100/100/100/100 |
| Crawlbarkeit | `robots.txt` mit Sitemap, 17 indexierbare URLs (+ 404), Canonicals, 301-Matrix |
| Semantik | saubere Landmarks, `lang="de"`, eine H1 je Seite, Breadcrumbs |
| strukturierte Daten | 14 von 18 Seiten: `Notary`, `Person`, `BreadcrumbList` |
| Vertrauen | Impressum, Datenschutz, Barrierefreiheit, echte Anschrift, Festnetz |
| Datenschutz | keine Cookies, kein Tracking, keine externen Requests |

Das ist die halbe Miete — und mehr, als die meisten Kanzleiseiten haben. Der Vorsprung liegt aber
in der Technik, nicht im Inhalt.

### 4.2 Lücken, sortiert nach Disziplin

| Disziplin | Befund | Schwere |
| --- | --- | --- |
| **SEO** | 283–545 Wörter je Seite; H2 sind erzählend („Warum der Notar mitwirkt“), nicht fragend; kein Glossar, keine FAQ, keine Checklisten | hoch |
| **SEO** | keine `Service`-/`OfferCatalog`-Knoten; `Notary` ohne `sameAs`, ohne `memberOf`, ohne `founder` | mittel |
| **SEO** | kein `WebSite`-Knoten, kein `dateModified`, kein sichtbares „Stand“ | mittel |
| **AEO** | keine Antwortblöcke unter der H1; Antworten stehen im dritten Absatz | hoch |
| **AEO** | keine Frage-Antwort-Seiten; `FAQPage` nirgends | hoch |
| **GEO** | keine belegbaren Aussagen (Gebührentabelle, Fristen, Paragrafen), die zitierfähig wären | hoch |
| **GEO** | Entity nur behauptet, nicht korroboriert: kein Profil auf `notar.de`, kein GBP, keine NAP-Konsistenz | hoch |
| **GEO** | keine Messung von Zitaten, Bot-Zugriffen, AI-Referrals | mittel |
| **LLMO** | kein `llms.txt` | irrelevant (siehe 6.4) |
| **Local** | Google-Unternehmensprofil, Bing Places, Verzeichnisse fehlen (E5 offen) | hoch |

### 4.3 Der eigentliche Befund

Die Seite ist eine **gute Broschüre, kein Nachschlagewerk**. Sie erklärt, was ein Notar tut — sie
beantwortet nicht die Fragen, die Menschen (und Modelle) stellen: *Was kostet das? Was muss ich
mitbringen? Wie lange dauert das? Was passiert, wenn ich nicht komme?*

Der Entity-Graph sagt derzeit: „Es gibt einen Notar in Heilbronn.“ Er sagt nicht: „Dieser Notar ist
die belegte Autorität für diese Fragen.“ Genau diese Lücke schließt kein weiteres Etikett, sondern
Inhalt plus Konsistenz.

---

## 5. Zielbild: ein Kanal, drei Ausgaben

```
Entity  →  Evidence  →  Extract  →  Surface  →  Outcome
(wer)      (belegt was)  (zitierbar)  (Google,     (Anruf,
                                      ChatGPT,      Termin,
                                      Perplexity)   Vertrauen)
```

Fünf Grundsätze:

1. **Zitierfähigkeit vor Reichweite.** Ein Absatz, der eine Frage in 50 Wörtern beantwortet, ist
   wertvoller als 500 Wörter Prosa.
2. **Fakten vor Adjektiven.** „Transparente Gebühren nach GNotKG“ ist belegbar. „Persönliche
   Betreuung auf höchstem Niveau“ ist es nicht.
3. **Entität vor Keyword.** Einmal klar definiert (Name, Rolle, Ort, Zulassung, Profile) und überall
   gleich — statt zehn Varianten.
4. **Eine Quelle der Wahrheit.** Die Website ist kanonisch; GBP, Bing, `notar.de`, Verzeichnisse
   verweisen darauf und stimmen in NAP überein.
5. **Messen, was ankommt.** Anruf und Termin, nicht Impression und „Sichtbarkeitsindex“.

---

## 6. Was ich ändern würde

### 6.1 Sofort — H0, ca. 1 PT (vor Livegang möglich)

| # | Maßnahme | Datei / Ort | Wirkung |
| --- | --- | --- | --- |
| A1 | **Entity-Graph ausbauen:** `@graph` mit `WebSite`, `Notary`, `Person`, `Service`; `sameAs`, `memberOf`, `founder`, `areaServed`, `knowsAbout` | `site/index.html`, `site/notar/index.html` | eindeutige Entität statt drei loser Knoten |
| A2 | **Antwortblock** „Auf einen Blick“ (25–35 Wörter, 3–4 Fakten) direkt unter der H1, auf jeder Leistungsseite | 6 Leistungsseiten | AEO-Format, zitierfähig |
| A3 | **Datum:** `dateModified` im JSON-LD plus sichtbares „Stand: November 2026“ | alle Inhaltsseiten | Frische-Signal, Vertrauen |
| A4 | **Interne Verlinkung** Leistung → Kosten → Formular → Kontakt, beschreibende Ankertexte | alle Seiten | Kontext für Crawler und Leser |
| A5 | **`robots.txt` explizit** statt `User-agent: *`; AI-Policy dokumentieren | `site/robots.txt` | bewusste Entscheidung statt Zufall |
| A6 | **`llms.txt`** nur als 15-Minuten-Hygiene, ohne Erwartung | `site/llms.txt` | keine |

**Umsetzungsstand 30.11.2026:** A1–A6 sind umgesetzt (Protokoll: `12-h0-umsetzung.md`).
`sameAs` bleibt bewusst offen, bis die Profil-URLs aus E5 verifiziert sind. Das sichtbare Datum
trägt bereits der Footer („Stand: November 2026“); ein zweites Datum im Artikel wäre Scheingenauigkeit.

### 6.2 In 2–4 Wochen — H1, ca. 3 PT

| # | Maßnahme | Umfang | Wirkung |
| --- | --- | --- | --- |
| B1 | **FAQ je Leistungsseite**, sichtbar, 4–6 Fragen, `FAQPage` | 6 Seiten | Long Tail, AI-Extraktion |
| B2 | **Checklisten „Das bringe ich mit“** als eigene Abschnitte/Seiten | 6 Sets | stärkstes AEO-Asset im Segment |
| B3 | **Kosten: Gebührentabelle plus 3–5 Beispiele** („Kaufpreis 400.000 € → …“), „Was den Preis treibt“ | `/kosten/` | deterministische, zitierfähige Fakten (PRUEFEN) |
| B4 | **Glossar**, 20 Begriffe (Auflassung, Grundschuld, Testamentsvollstreckung …) | `/glossar/` | Definitionsfläche, interne Verlinkung |
| B5 | **Local Entity:** GBP, Bing Places, `notar.de`, NAP, Kategorie, Fotos, Leistungen, Fragen | extern | lokale Auffindbarkeit (E5) |
| B6 | **Personenseite schärfen:** Werdegang, Zulassung, Sprachen, echte Publikationen, `sameAs` | `/notar/` | Expertise-Signal |

**Wichtig zu B1:** `FAQPage`-Markup erzeugt seit 2023 für normale Websites **keine** Rich Results
mehr. Es bleibt trotzdem nützlich — als maschinenlesbare Antwortstruktur. Kein Grund, es zu
übertreiben oder auf jeder Seite zu wiederholen.

### 6.3 Im Quartal — H2, laufend 0,5 PT/Monat

| # | Maßnahme | Werkzeug | Rhythmus |
| --- | --- | --- | --- |
| C1 | **Log-Auswertung:** Bot-Hits, Referrer, 404, meistgelesene Seiten | Server-Logs (E8) | monatlich |
| C2 | **Prompt-Panel:** 25 Fragen × 5 Engines, 3 Läufe | CSV, manuell | monatlich |
| C3 | **Search Console:** AI-Performance-Report plus Branded Queries | GSC | monatlich |
| C4 | **Faktenkorrektur:** falsche AI-Antworten dokumentieren, Seite schärfen | Redaktion | monatlich |
| C5 | **Off-Site-Signale:** Fachbeitrag, Kammer, lokale Presse, IHK — echte Erwähnungen | Redaktion | quartalsweise |

### 6.4 Was ich nicht machen würde

- **Kein separates GEO-/AEO-/LLMO-Budget.** Es ist dieselbe Arbeit mit anderem Namen.
- **Kein `llms.txt`-Projekt.** Kein messbarer Effekt, Google nutzt es nicht. 15 Minuten, nicht 15 Stunden.
- **Keine AI-generierten Massenseiten** („Notar + 40 Stadtteile“). Doorway-Risiko, Berufsrecht, Reputationsrisiko.
- **Kein Schema-Stuffing.** Insbesondere kein `AggregateRating` auf dem eigenen Betrieb — laut
  Google-Richtlinien unzulässig, wenn die Bewertungen von der Seite selbst stammen, und berufsrechtlich heikel.
- **Kein Cloaking** gegenüber AI-Bots. Wer Bots andere Inhalte zeigt als Menschen, verliert beides.
- **Keine Bot-Sperre aus Angst.** `User-agent: * / Allow: /` ist hier richtig; wer AI-Crawler
  aussperrt, verschwindet aus den Antworten.
- **Keine „AI-Reputation“-Tools** in dieser Größenordnung. 25 Prompts und ein CSV reichen.
- **Keine gekauften Bewertungen** und keine Bewertungsakquise per Anreiz.

---

## 7. Messen ohne Tracking

Die Seite hat bewusst keine Analytik. Das bleibt so. Messbar ist trotzdem genug — nur anders.

| Stufe | KPI | Quelle | Frequenz | Ziel nach 6 Monaten |
| --- | --- | --- | --- | --- |
| Sichtbarkeit | Zitierrate (Marke + Leistung) | Prompt-Panel | monatlich | ≥ 50 % |
| Sichtbarkeit | AIO-/AI-Mode-Impressions | GSC AI-Report | monatlich | Trend aufwärts |
| Zustrom | AI-Referrals (`chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, `gemini.google.com`) | Server-Log | monatlich | > 0, Korridor 5–20 |
| Zustrom | Branded Search | GSC | monatlich | +20 % |
| Ergebnis | Anrufe | Telefonstatistik / GBP | monatlich | Baseline + X |
| Qualität | Faktenkorrektheit (Gebühren, Unterlagen) | Prompt-Panel | monatlich | 100 % bei unseren Kernfakten |
| Technik | Bot-Hits je Crawler | Server-Log | monatlich | kontinuierlich |

**Grenzen offen benennen:** AI Mode erzeugt oft keinen Referrer, Klicks erscheinen als `google.com`
oder direkt. AI-Referrals sind deshalb eine **Untergrenze**, keine Messung. Einzelne Prompt-Läufe
sind nicht deterministisch (Personalisierung, Modellversion) — deshalb 3 Läufe und der Modalwert.

### Prompt-Panel (Methode)

- 5 Kategorien × 5 Fragen (Anhang C), exakter Wortlaut, keine Variation.
- 5 Engines: Google (AI Mode), ChatGPT, Perplexity, Copilot, Gemini.
- 3 Läufe je Frage, monatlich, immer gleicher Wochentag.
- Erfasst wird: Marke genannt (J/N), URL zitiert (welche), Antwort korrekt (J/teilweise/N),
  Wettbewerber genannt (wer).
- Ergebnis als CSV, ein Sheet pro Monat. Kein Tool, keine Lizenz.

---

## 8. Entscheidungsvorlage

**Für den Kunden:** „GEO“ ist kein Produkt, das man kauft, sondern eine Priorisierung innerhalb von
SEO und Content. Der Nutzen ist nicht mehr Traffic, sondern **richtig zitiert werden** — bei Gebühren,
Unterlagen und Ablauf. Der Aufwand ist überschaubar: rund 4 Personentage initial, danach 0,5 PT/Monat.

**Wenn eine Agentur „GEO“ anbietet, fünf Fragen:**

1. Welche Oberfläche optimieren Sie — Google, Bing/Copilot, ChatGPT, Perplexity? Mit welcher Datenquelle?
2. Mit welchen Prompts messen Sie, und wie oft?
3. Welche konkreten Inhalte ändern Sie auf *unserer* Seite?
4. Wie gehen Sie mit falschen AI-Antworten über uns um?
5. Was passiert, wenn Google die Zitierregeln ändert — was bleibt dann?

Wer diese fünf nicht beantwortet, verkauft ein Etikett.

**Zuordnung zu bestehenden Positionen:** B1/B2/B3/B4 = E3 (Inhaltsausbau, 2 PT). B5 = E5 (Local
SEO, 1 PT). C1 = E8 (Log-Auswertung, 0,5 PT initial). A1–A6 = Aufwand im Rahmen des Livegangs.
Es entsteht **keine neue Kostenstelle**.

---

## 9. Anhang

### A — JSON-LD `@graph` (Muster, `site/index.html`)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://notar-drwingerter.de/#website",
      "url": "https://notar-drwingerter.de/",
      "name": "Notariat Dr. Alexander Wingerter",
      "inLanguage": "de-DE",
      "publisher": { "@id": "https://notar-drwingerter.de/#notariat" }
    },
    {
      "@type": "Notary",
      "@id": "https://notar-drwingerter.de/#notariat",
      "name": "Notariat Dr. Alexander Wingerter",
      "url": "https://notar-drwingerter.de/",
      "telephone": "+49 7131 991000",
      "email": "info@notar-drwingerter.de",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Uhlandstraße 21",
        "postalCode": "74072",
        "addressLocality": "Heilbronn",
        "addressRegion": "Baden-Württemberg",
        "addressCountry": "DE"
      },
      "areaServed": [
        { "@type": "City", "name": "Heilbronn" },
        { "@type": "AdministrativeArea", "name": "Landkreis Heilbronn" }
      ],
      "founder": { "@id": "https://notar-drwingerter.de/notar/#person" },
      "employee": { "@id": "https://notar-drwingerter.de/notar/#person" },
      "sameAs": ["https://www.notar.de/…", "https://www.google.com/maps/place/…"],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Leistungen",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Beurkundung von Immobilienkaufverträgen",
              "url": "https://notar-drwingerter.de/leistungen/immobilien/"
            }
          }
        ]
      }
    },
    {
      "@type": "Person",
      "@id": "https://notar-drwingerter.de/notar/#person",
      "name": "Dr. Alexander Wingerter",
      "jobTitle": "Notar",
      "worksFor": { "@id": "https://notar-drwingerter.de/#notariat" },
      "knowsAbout": ["Immobilienrecht", "Erbrecht", "Familienrecht", "Gesellschaftsrecht", "Vorsorgevollmacht"],
      "sameAs": ["https://www.notar.de/…"]
    }
  ]
}
```

Regeln: `sameAs` **nur** mit real existierenden, geprüften URLs. Keine Koordinaten erfinden. Keine
`AggregateRating`. Jede Seite behält ihren `BreadcrumbList`; die Leistungsseiten erhalten zusätzlich
einen `Service`-Knoten mit `provider: { "@id": "…#notariat" }`.

### B — `robots.txt` (Vorschlag)

```txt
# Such- und Antwortmaschinen: erlaubt — wir wollen zitiert werden.
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-User
Allow: /

# Trainings-Crawler: gleiche Entscheidung, bewusst dokumentiert.
User-agent: GPTBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: CCBot
Allow: /

User-agent: *
Allow: /
Disallow: /404.html

Sitemap: https://notar-drwingerter.de/sitemap.xml
```

Hinweis: `Google-Extended` steuert Gemini-Training/Grounding, **nicht** das Search-Ranking. Die
Bot-Liste ist Pflegeaufwand — neue Crawler kommen regelmäßig. Jährlich prüfen, nicht monatlich.

### C — Prompt-Panel (25 Fragen)

**Lokal:** „Notar in Heilbronn“ · „Welcher Notar ist in Heilbronn zuständig?“ · „Notar Heilbronn
Innenstadt Termin“ · „Notar in der Nähe für Immobilienkauf Heilbronn“ · „Notariat Wingerter Heilbronn“

**Kosten:** „Was kostet ein Notar beim Hauskauf?“ · „Notarkosten bei 400.000 Euro Kaufpreis“ ·
„Was kostet eine Vorsorgevollmacht beim Notar?“ · „Notarkosten Erbvertrag Ehepaar“ · „Ist die
Notargebühr verhandelbar?“

**Unterlagen:** „Welche Unterlagen brauche ich beim Notartermin?“ · „Was muss ich zum
Grundstückskauf mitbringen?“ · „Brauche ich einen Ausweis beim Notar?“ · „Wer besorgt den
Grundbuchauszug?“ · „Was ist eine Unbedenklichkeitsbescheinigung?“

**Ablauf:** „Wie läuft eine Beurkundung beim Notar ab?“ · „Wie lange dauert ein Notartermin?“ ·
„Kann ich einen Notar frei wählen?“ · „Muss der Notar neutral sein?“ · „Was ist der Unterschied
zwischen Notar und Anwalt?“

**Vertrauen:** „Ist Dr. Wingerter ein guter Notar?“ · „Kann man den Notar wechseln?“ · „Wie wird
man Notar in Baden-Württemberg?“ · „Ist ein Notar Pflicht?“ · „Was passiert, wenn der Notar einen
Fehler macht?“

### D — Quellen

| Quelle | Datum | Nutzung |
| --- | --- | --- |
| Think with Google, Brendon Kraham: „Good SEO is good GEO“ | Juni 2026 | Google-Position, Primärquelle |
| Danny Sullivan, Search Engine Land | 2. Sept. 2025 | Einordnung der Etiketten |
| Aggarwal et al., „GEO: Generative Engine Optimization“, KDD | 2024 | wissenschaftliche Herkunft |
| SparkToro/Similarweb Zero-Click-Studie | Juni 2026 | 68,01 %, Definitionen |
| Pew Research Center, AI Overviews & CTR | 22. Juli 2025 | 8 % vs. 15 % |
| Semrush, AI-Mode-Studie | Juli 2025 | 92–94 % Zero-Click (Vendor) |
| BrightEdge / Comscore / SISTRIX | 2026 | AIO-Abdeckung, DE ~20 % |
| Ahrefs (über Digital Applied) | 2026 | 13,7 % URL-Überschneidung (Sekundär) |
| SE Ranking (über Sekundärquellen) | 2026 | `llms.txt`, 300.000 Domains |
| Google Blog: AI Mode in DACH | 7. Okt. 2025 | Marktstart Deutschland |

Zahlen aus Vendor-Studien sind als solche gekennzeichnet. Wo Primärquelle und Sekundärquelle
auseinandergehen, steht die Primärquelle.
