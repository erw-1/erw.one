---
title: "Captions and cross-references"
url: "https://erw.one/apps/pmd-demo/demo/pages/captions/"
updated: "2026-12-29"
lang: "en"
---

# Captions and cross-references

A caption gives any item a number that follows from where it stands, and a link with no text names it.

:::figure The accent palette, drawn as an SVG and named for links {#palette}
![An accent palette drawn as an SVG](../../assets/palette.svg)
:::

:::table The three kinds of caption {#kinds}
| Kind | Label | Sits |
| --- | --- | --- |
| figure | Figure | below the item |
| table | Table | above it |
| equation | (1) | beside the formula |
:::

:::equation {#pythagoras}
$$
a^2 + b^2 = c^2
$$
:::

:::figure A local page, set apart as a figure {#sandbox}
<iframe src="../../assets/embed.html" title="A page set apart as a figure" width="420" height="120"></iframe>
:::

:::figure A diagram with a caption {#flow}
```mermaid
flowchart LR
  Label["{#flow}"] --> Number[Figure number] --> Link["An empty link"]
```
:::

:::figure Rain at two stations {#rain}
```chart
{
  "data": "assets/weather.csv",
  "mark": "line",
  "x": "month",
  "y": { "field": "rain_mm", "label": "Rain (mm)" },
  "color": "station",
  "height": 200
}
```

[assets/weather.csv](../../assets/weather.csv)

:::

:::figure A map with a caption {#walk}
```map
{ "base": "none", "legend": false, "layers": [{ "file": "assets/lake-walk.geojson", "color": "#e8833a", "label": "{name}" }] }
```

[assets/lake-walk.geojson](../../assets/lake-walk.geojson)

:::

:::figure Three lines of code, captioned like any figure {#listing}
```python
def number(items):
    for place, item in enumerate(items, start=1):
        yield f"Figure {place}. {item}"
```
:::

:::figure A caption can hold *emphasis*, $x^2$ and [a link](../../pages/images/index.md) {#loop}
![A day over the ridge, looping](../../assets/day.mp4 "GIF mode")
:::

## Links that name their target

On this page: [Figure 4](#palette), [Table 3](#kinds), [(2)](#pythagoras), [Figure 5](#sandbox), [Figure 6](#flow), [Figure 7](#rain), [Figure 8](#walk), [Figure 9](#listing) and [Figure 10](#loop). On others: the cover in [Figure 1](../../pages/images/index.md#cover), the table in [Table 1](../../pages/layout/index.md#alignment) and the formula in [(1)](../../pages/math/index.md#quadratic). A page link works the same way: [Math](../../pages/math/index.md).

Obsidian's wiki links may name a page by its title and a heading by its text, in any case: [Math](../../pages/math/index.md) and [Matrices, sums and cases](../../pages/math/index.md#matrices-sums-and-cases) lead to the same places as their addresses.

Every caption of the project is also listed on one page: [all figures, tables and equations](#/figures).
