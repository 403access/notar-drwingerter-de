# Website notar-drwingerter.de — Rebuild & Re-Launch

Neustart des Webauftritts von **Notar Dr. Alexander Wingerter**, Uhlandstraße 21, 74072 Heilbronn:
reine Statik (HTML/CSS, eine winzige Progressive-Enhancement-JS-Datei), kein Framework, kein Build-Step,
kein Tracking, kein Cookie-Banner.

> **Status:** Entwurf / Angebot. `site/` ist ein vollständig klickbarer, technisch
> prüfbarer Prototyp mit den *echten* Inhalten der Bestandsseite (Texte übernommen,
> redaktionell gestrafft). Vor Livegang: Freigabe durch den Notar, rechtliche Prüfung
> (Impressum/Datenschutz), Fotoproduktion.

## Was hier liegt

| Pfad | Inhalt |
| --- | --- |
| `docs/00-roadmap.md` | Aufgabenplan mit Phasen, Abhängigkeiten, Aufwänden, Abnahmekriterien |
| `docs/01-ist-analyse.md` | Ist-Analyse: Technik, Recht, SEO, UX, Barrierefreiheit, Performance (mit Belegen) |
| `docs/02-soll-konzept.md` | Zielbild, Informationsarchitektur, Design-/Technikentscheidungen, Umsetzungsplan |
| `docs/03-vergleich.md` | Ist vs. Soll: Feature-/Kennzahlen-/Risikovergleich |
| `docs/04-ci.md` | Continuous Integration: Ist-Zustand (keine), Vorschlag, Gates, Workflow |
| `docs/05-hosting-und-uebergabe.md` | Wo die Seite heute liegt, Zielarchitektur, Deployment, Übergabe, Rollback |
| `docs/06-angebot.md` | Angebot (Deutsch, kundenfähig) |
| `docs/07-anschreiben.md` | Out-Reach-E-Mail (Deutsch) |
| `_research/` | Beweismittel: Crawl, extrahierte Inhalte, Screenshots, Messskripte |
| `site/` | Die neue Website (Deploy-Artefakt) |
| `.github/workflows/` | CI/CD |

## Schnellstart

```bash
cd site && python3 -m http.server 8080
# → http://localhost:8080
```

## Grundsätze

1. **Keine Abhängigkeiten zur Laufzeit.** Kein Framework, kein CDN, keine Web-Fonts,
   keine Third-Party-Requests. Ein Seitenaufruf = 1 HTML + 1 CSS (+ Favicon).
2. **Datenschutz by Design.** Keine Cookies, keine Analyse, keine Einbettungen →
   kein Cookie-Banner, kein TDDDG-Risiko.
3. **Barrierefreiheit als Abnahmekriterium** (WCAG 2.2 AA), nicht als Nachbesserung.
4. **Jede Änderung ist ein Commit, jeder Commit ist prüfbar** (CI-Gates vor Deploy).
5. **Rechtliche Aussagen sind Entwürfe** und vor Veröffentlichung anwaltlich/datenschutz-
   fachlich zu prüfen — sie sind im Quelltext mit `<!-- PRUEFEN -->` markiert.
