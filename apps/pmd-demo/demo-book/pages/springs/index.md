---
title: "Springs and neaps"
url: "https://erw.one/apps/pmd-demo/demo-book/pages/springs/"
updated: "2026-12-29"
lang: "en"
---

# Springs and neaps

Twice a month the range grows for a week, then shrinks for a week. Around the new and the full Moon the highs are highest and the lows lowest: these are *spring tides*, a name that has nothing to do with the season. Around the quarters the range is smallest: these are *neap tides*.

## A month in one harbour

:::figure Thirty days of tide in an imaginary harbour, made of two waves {#month}
```chart
{
  "data": "assets/month.csv",
  "mark": "line",
  "x": { "field": "day", "label": "Days after a new Moon" },
  "y": { "field": "height_m", "label": "Height (m)" },
  "rules": [{ "x": 1.5, "label": "Springs" }, { "x": 8.9, "label": "Neaps" }, { "x": 16.3, "label": "Springs" }, { "x": 23.7, "label": "Neaps" }],
  "height": 300
}
```

[assets/month.csv](../../assets/month.csv)

:::

[Figure 1.1.1](#month) adds only two waves: one of 12.42 hours, which belongs to the Moon, and one of 12 hours, which belongs to the Sun. When they rise together the range is large. A week later one rises while the other falls, and the range is small.

## Why the springs come late

The highest tides rarely fall on the day of the full Moon. In most places they come a day or two after, because the oceans take time to answer the forces that move them.[^source-pugh-1987]

[^source-pugh-1987]: David T. Pugh. (1987). Tides, Surges and Mean Sea-Level. John Wiley & Sons.
