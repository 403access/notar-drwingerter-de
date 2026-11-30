# assets/img — Bildvorgaben

Die Seite kommt **ohne Fotografien** aus. Das ist Absicht: schneller, rechtlich unbedenklich
und ohne fremde Bildsprache. Sobald eigenes Material vorliegt, gelten diese Vorgaben.

> **Alternative Darstellung „Warm“:** In der zweiten, einladenderen Ansicht (Anker `#theme-warm`)
> erscheinen vorerst sieben Platzhalter-Motive als Inline-SVG — `hero-warm.svg` (Hero) sowie
> `immobilien|unternehmen|vererben|schenken|familie|notfallvorsorge.svg` (je ein Leistungsfeld).
> Sie sind bewusst unverbindlich und **nicht** als Produktion gedacht. Sobald Fotorechte geklärt
> sind, ersetzen echte Fotos diese SVGs — die `<img>`-Slots (`class="hero__figure"` und
> `class="ledger__thumb"`, im HTML bereits vorhanden) bleiben dieselben.

## Formate und Budgets

| Platz | Datei | Formatfolge | Maße | Budget |
| --- | --- | --- | --- | --- |
| Hero (optional) | `hero-{800,1200,1600}` | AVIF → WebP → JPEG | 1600 × 900 | ≤ 150 KB (1600 px) |
| Portrait Notar | `notar` | AVIF → WebP | 600 × 750 | ≤ 60 KB |
| Team | `team-<name>` | AVIF → WebP | 400 × 400 | ≤ 30 KB |
| Büro / Fassade | `buero` | AVIF → WebP | 800 × 600 | ≤ 70 KB |
| Social Preview | `og.png` | PNG | 1200 × 630 | ≤ 100 KB |

## Regeln

1. **Immer `width` und `height` setzen** — sonst entsteht Layout-Shift (CLS).
2. Unterhalb des ersten Viewports `loading="lazy"` und `decoding="async"`.
3. `alt` beschreibt den Inhalt, nicht das Motiv („Eingang Uhlandstraße 21", nicht „Bild").
   Rein dekorative Bilder: `alt=""`.
4. Keine Gesichter ohne schriftliche Einwilligung. Keine Wappen, keine Karten-Screenshots.
5. `srcset`/`sizes` statt einer großen Datei.
6. Nach dem Hinzufügen: `npm run budget` ausführen (prüft das Seitenbudget).

## Erzeugen der Formate (Beispiel, ImageMagick + avifenc)

```bash
# aus einem Original in 3:2
magick original.jpg -resize 1600x900^ -gravity center -extent 1600x900 -quality 82 hero-1600.jpg
avifenc --min 28 --max 34 hero-1600.jpg hero-1600.avif
cwebp -q 78 hero-1600.jpg -o hero-1600.webp
```

Danach im HTML:

```html
<picture>
  <source srcset="/assets/img/hero-1600.avif" type="image/avif">
  <source srcset="/assets/img/hero-1600.webp" type="image/webp">
  <img src="/assets/img/hero-1600.jpg" width="1600" height="900" alt="…">
</picture>
```

## favicon.svg / apple-touch-icon.png / og.png

Diese Dateien sind generiert (siehe `tools/og.svg`). Änderungen an der Marke zuerst dort
vornehmen und neu rendern:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --screenshot=site/assets/img/og.png \
  --window-size=1200,630 --force-device-scale-factor=1 "file://$PWD/tools/og.svg"
```
