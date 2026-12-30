---
title: "Slides between rules"
url: "https://erw.one/apps/pmd-demo/demo/pages/slides_rules/"
updated: "2026-12-29"
lang: "en"
---

# Slides between rules

Here a horizontal rule starts a slide, so a slide needs no heading.

---

![A ridge at dusk, mirrored in a lake](../../assets/ridge.webp)

---

> A slide can be one sentence.

---

::::columns 2
$$
T^2 \propto a^3
$$
::::column
A formula on one side, its meaning on the other: the square of a planet's year grows as the cube of its distance.
::::

---

```chart
{
  "data": "assets/weather.csv",
  "mark": "line",
  "x": "month",
  "y": { "field": "temp_c", "label": "Temperature (°C)" },
  "color": "station",
  "height": 320
}
```

[assets/weather.csv](../../assets/weather.csv)
