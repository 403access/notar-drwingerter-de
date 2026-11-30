# Website notar-drwingerter.de — Rebuild & Re-Launch

Neustart des Webauftritts von **Notar Dr. Alexander Wingerter**, Uhlandstraße 21, 74072 Heilbronn:
reine Statik (HTML/CSS, **0 Byte JavaScript**), kein Framework, kein Build-Step, kein Tracking,
kein Cookie-Banner — und **keine externen Requests** beim Seitenaufruf.

> **Vorschau (indexierungssicher):** <https://403access.github.io/notar-drwingerter-de/>
> — `noindex,nofollow` auf allen Seiten, `robots.txt` mit `Disallow: /`, Sitemap entfernt.
> **Dokumentation online:** <https://403access.github.io/notar-drwingerter-de/docs/>
> — dieselben Dokumente als HTML und als PDF (u. a. das Angebot), ebenfalls `noindex`.
> Details: `docs/05-hosting-und-uebergabe.md` §9.

> **Status:** Entwurf / Angebot. `site/` ist ein vollständiger, technisch geprüfter Prototyp mit den
> *echten* Inhalten der Bestandsseite (Texte übernommen, redaktionell gestrafft). Vor Livegang:
> Freigabe durch den Notar, rechtliche Prüfung (Impressum/Datenschutz), Fotoproduktion optional.

## Ergebnis in Zahlen (gemessen, nicht geschätzt)

| | Bestand | Neu |
| --- | --- | --- |
| Erreichbarkeit | 72,5 % der Aufrufe (Rest: Anmeldemaske) | 100 % |
| Transport | HTTPS → **HTTP**-Downgrade | HTTPS erzwungen, HSTS |
| Seitengewicht | ~3.100 KB | **33–44 KB** |
| JavaScript | 494 KB, 11 Bibliotheken | **0 Byte** |
| Lighthouse mobil | – | **100 / 100 / 100 / 100** |
| Strukturierte Daten | keine | Entity-Graph: `WebSite`, `Notary`, `Person`, `Service`, `WebPage` |
| Antwortblöcke | keine | 6 (Leistungsseiten), 25–35 Wörter je Block |
| KI-Crawler | keine eigene Steuerung (fremde `robots.txt`) | explizit erlaubt (Google, Bing, OpenAI, Perplexity, Anthropic) |
| Barrierefreiheit | `outline:0`, keine Landmarks, `alt=""` | axe/WCAG 2.2 AA: 0 Verstöße (2 Viewports) |
| Alt-URLs | – | 25 × 301 (gegen Apache 2.4 getestet) |
| Cookies / Banner | 2 Cookies + Banner | keine, kein Banner nötig |

## Inhalt des Repositories

| Pfad | Inhalt |
| --- | --- |
| `docs/00-roadmap.md` | Aufgabenplan mit Phasen, Abhängigkeiten, Aufwänden, Abnahmekriterien |
| `docs/01-ist-analyse.md` | Ist-Analyse: Technik, Recht, SEO, UX, Barrierefreiheit, Performance (mit Belegen) |
| `docs/02-soll-konzept.md` | Zielbild, Informationsarchitektur, Design-/Technikentscheidungen, Umsetzungsplan |
| `docs/03-vergleich.md` | Ist vs. Soll: Kennzahlen, Risiken, Aufwand/Nutzen |
| `docs/04-ci.md` | Continuous Integration: Ist-Zustand (keine), Gates, Workflows, Messergebnisse |
| `docs/05-hosting-und-uebergabe.md` | Wo die Seite heute liegt, Zielarchitektur, Deployment, Cutover, Übergabe, Rollback |
| `docs/06-angebot.md` | Angebot (Deutsch, kundenfähig) |
| `docs/07-anschreiben.md` | Out-Reach (Telefon-Einstieg, E-Mail, Follow-up, UWG-Hinweis) |
| `docs/08-umsetzungsprotokoll.md` | Positionsprotokoll B1–B9, C1–C4: was gebaut wurde und wie es geprüft ist |
| `docs/09-optionen.md` | Dossiers zu E1–E9 (Fotos, Marke, FAQ, Formular, Local SEO, DMARC …) |
| `docs/10-launch-checkliste.md` | Abhakliste für den Cutover inkl. Rollback und Abnahmekriterien |
| `docs/11-seo-geo-aeo-llmo.md` | Lagebild 2026: SEO vs. GEO vs. AEO vs. LLMO, Ist-Lücken, Maßnahmenplan, Messung |
| `docs/12-h0-umsetzung.md` | Umsetzungsprotokoll H0: Entity-Graph, Antwortblöcke, AI-Policy, Prüfergebnisse |
| `_research/` | Beweismittel: Crawl, extrahierte Inhalte, Screenshots, DNS-/TLS-/Header-Messungen |
| `site/` | Die neue Website — exakt das Deploy-Artefakt |
| `tools/` | Prüf- und Hilfsskripte (Budget, Links, axe, Apache-Test, Screenshots) |
| `.github/workflows/` | CI (4 Gates), Deploy (SFTP + Smoke-Test), wöchentlicher Linkcheck |

Die Dokumente sind **deutsch**, weil sie dem Notariat und seiner Kanzlei vorgelegt werden.
Code, Commits und Kommentare sind englisch.

## Schnellstart

```bash
cd site && python3 -m http.server 8080     # → http://localhost:8080
```

Prüfen:

```bash
npm ci
npm run verify      # html-validate, stylelint, Budgets, interne Links/Anker/Canonicals
npm run a11y        # axe (WCAG 2.2 AA) in Desktop- und Mobil-Viewport
npm run lhci        # Lighthouse-Budgets
bash tools/check-redirects.sh http://127.0.0.1:8090   # mit tools/httpd-test.conf
npm run preview     # _preview/ bauen (noindex) und prüfen
```

## Grundsätze

1. **Keine Abhängigkeiten zur Laufzeit.** Kein Framework, kein CDN, keine Web-Fonts, keine
   Third-Party-Requests. Ein Seitenaufruf = 1 HTML + 1 CSS (+ Favicon).
2. **Datenschutz by Design.** Keine Cookies, keine Analyse, keine Einbettungen → kein Cookie-Banner.
3. **Barrierefreiheit als Abnahmekriterium** (WCAG 2.2 AA), nicht als Nachbesserung.
4. **Jede Änderung ist ein Commit, jeder Commit ist prüfbar** (CI-Gates vor Deploy).
5. **Rechtliche Aussagen sind Entwürfe** und vor Veröffentlichung anwaltlich/datenschutzfachlich zu
   prüfen — im Quelltext als `<!-- PRUEFEN -->` markiert. Ein Deploy nach **Produktion** ist
   gesperrt, solange offene Marker existieren; die CI selbst bleibt grün.

## Offene Punkte vor Livegang

1. Zugänge: STRATO-Panel, web4business, DNS (`ns.hrb.de` / ROX) — siehe `docs/05` §1.
2. Rechtstexte freigeben (`PRUEFEN`-Marker in Impressum, Datenschutz, Öffnungszeiten).
3. Hoster im Datenschutztext konkret benennen (Art. 13 DSGVO).
4. Bildrechte klären, falls Fotos ergänzt werden; Wappenfrage entscheiden (Marke statt Wappen).

## Screenshot

<p align="center">
  <img src="docs/assets/readme-desktop.webp" alt="Startseite auf dem Desktop, 1440 px" width="620">
  &nbsp;
  <img src="docs/assets/readme-mobile.webp" alt="Startseite auf dem Mobilgerät, 390 px" width="200">
</p>

Startseite aus `site/`, Desktop 1440 px und Mobil 390 px (Stand 30.11.2026). Vollständige,
indexierungssichere Vorschau: <https://403access.github.io/notar-drwingerter-de/>.
