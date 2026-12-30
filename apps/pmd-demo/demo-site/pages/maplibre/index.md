---
title: "MapLibre GL"
url: "https://erw.one/apps/pmd-demo/demo-site/pages/maplibre/"
updated: "2026-12-29"
lang: "en"
---

# MapLibre GL

MapLibre GL draws maps.

| License | First file, compressed | Home |
| --- | --- | --- |
| BSD-3-Clause | 251 KB | [maplibre.org](https://maplibre.org/) |

## What it does here

MapLibre draws a map with the graphics card, from shapes rather than from pictures, so it stays sharp at every zoom and can tilt, turn and become a globe.

```map
{
  "projection": "globe",
  "legend": false,
  "layers": [{ "file": "assets/places.csv", "color": "#8b7cf6", "size": 9, "label": "{name}", "popup": "{note}" }]
}
```

[assets/places.csv](../../assets/places.csv)
