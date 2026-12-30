---
title: "Observable Plot"
url: "https://erw.one/apps/pmd-demo/demo-site/pages/plot/"
updated: "2026-12-29"
lang: "en"
---

# Observable Plot

Observable Plot draws charts.

| License | First file, compressed | Home |
| --- | --- | --- |
| ISC | 59 KB | [observablehq.com/plot](https://observablehq.com/plot/) |

## What it does here

Plot describes a chart as marks on scales: a bar for each row, a line through them, an axis for each measure.

```chart
{
  "title": "Weight of each library's first file, compressed",
  "data": "assets/libraries.csv",
  "mark": "bar",
  "x": { "field": "library", "label": "Library" },
  "y": { "field": "kilobytes", "label": "Kilobytes" },
  "horizontal": true,
  "sort": "descending",
  "height": 340
}
```

[assets/libraries.csv](../../assets/libraries.csv)
