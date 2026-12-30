---
title: "Seamless viewers"
url: "https://erw.one/apps/pmd-demo/demo/pages/seamless/"
updated: "2026-12-29"
lang: "en"
---

# Seamless viewers

Five viewers with no frame around them, set in the text like a figure. Their buttons show when you point at one.

## A model

![An orrery on the page](../../assets/orrery.glb "seamless autorotate")

## A drawing

![The water cycle on the page](../../assets/water-cycle.excalidraw "seamless")

## A chart

```chart
{
  "data": "assets/weather.csv",
  "mark": "area",
  "x": "month",
  "y": { "field": "rain_mm", "label": "Rain (mm)" },
  "color": "station",
  "seamless": true
}
```

[assets/weather.csv](../../assets/weather.csv)

## A map

```map
{
  "projection": "globe",
  "legend": false,
  "seamless": true,
  "layers": [
    { "file": "assets/capitals.csv", "size": { "by": "population_m", "max": 36 }, "color": "#e8833a", "label": "{name}" }
  ]
}
```

[assets/capitals.csv](../../assets/capitals.csv)

A map file says it in its title: `![A walk](assets/lake-walk.geojson "seamless")`.

## A Canvas

```canvas
{
  "seamless": true,
  "nodes": [
    { "id": "s-idea", "type": "text", "text": "**An idea**", "x": 0, "y": 40, "width": 180, "height": 70, "color": "2" },
    { "id": "s-draft", "type": "text", "text": "**A draft**", "x": 270, "y": 40, "width": 180, "height": 70, "color": "3" },
    { "id": "s-page", "type": "text", "text": "**A page**", "x": 540, "y": 40, "width": 180, "height": 70, "color": "4" }
  ],
  "edges": [
    { "id": "s-1", "fromNode": "s-idea", "toNode": "s-draft", "fromSide": "right", "toSide": "left" },
    { "id": "s-2", "fromNode": "s-draft", "toNode": "s-page", "fromSide": "right", "toSide": "left" },
    { "id": "s-3", "fromNode": "s-page", "toNode": "s-idea", "fromSide": "top", "toSide": "top", "label": "and again" }
  ]
}
```
