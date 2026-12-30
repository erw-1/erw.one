---
title: "Map backgrounds"
url: "https://erw.one/apps/pmd-demo/demo/pages/maps_more/"
updated: "2026-12-29"
lang: "en"
---

# Map backgrounds

The same walk by a lake on three backgrounds.

## Following the theme

`"base": "auto"` is light or dark with the reader. Each area takes its color from its kind, under one `outline`, and the path is dashed.

```map
{
  "title": "By the lake, in the reader's theme",
  "base": "auto",
  "layers": [
    {
      "file": "assets/lake-walk.geojson",
      "name": "By the lake",
      "color": { "by": "kind", "park": "#8ab17d", "garden": "#e9c46a", "forest": "#2a9d8f", "path": "#e8833a" },
      "icon": { "by": "kind", "stop": ":round_pushpin:" },
      "outline": "#264653",
      "opacity": 0.45,
      "width": 3,
      "dash": true,
      "label": "{name}",
      "popup": "**{name}**  \n{note}"
    }
  ]
}
```

[assets/lake-walk.geojson](../../assets/lake-walk.geojson)

## Always light, always dark

::::columns 2
```map
{
  "title": "Always light",
  "base": "light",
  "legend": false,
  "layers": [{ "file": "assets/lake-walk.geojson", "color": "#c46d2f" }]
}
```

[assets/lake-walk.geojson](../../assets/lake-walk.geojson)

::::column
```map
{
  "title": "Always dark",
  "base": "dark",
  "legend": false,
  "layers": [{ "file": "assets/lake-walk.geojson", "color": "#f4a766" }]
}
```

[assets/lake-walk.geojson](../../assets/lake-walk.geojson)

::::
