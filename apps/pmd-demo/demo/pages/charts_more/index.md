---
title: "More charts"
url: "https://erw.one/apps/pmd-demo/demo/pages/charts_more/"
updated: "2026-12-29"
lang: "en"
---

# More charts

The settings the [first page of charts](../../pages/charts/index.md) leaves out: sizes, scales, small multiples, groups and colors of your own.

## Two measures, a size and a log scale

On two logarithmic axes the planets fall on one line, which is Kepler's third law. The area of a dot follows the planet's radius.

```chart
{
  "title": "Distance and year of each planet",
  "data": "assets/planets.csv",
  "mark": "dot",
  "x": { "field": "distance_au", "label": "Distance from the Sun (au)", "log": true },
  "y": { "field": "year_days", "label": "Year (days)", "log": true },
  "size": { "field": "radius_km", "label": "Radius (km)" },
  "color": { "field": "kind", "label": "Kind" },
  "height": 380
}
```

[assets/planets.csv](../../assets/planets.csv)

## Small multiples

`facet` draws one chart per place, on the same scale, each as tall as `height` says. Tromsø has a summer without night and a winter without day.

```chart
{
  "title": "Hours of daylight through 2026",
  "data": "assets/daylight.csv",
  "mark": "area",
  "x": "date",
  "y": { "field": "daylight_h", "label": "Daylight (h)" },
  "facet": "place",
  "color": "place",
  "legend": false,
  "height": 120
}
```

[assets/daylight.csv](../../assets/daylight.csv)

## Dates on an axis

```chart
{
  "title": "Daylight, place by place",
  "data": "assets/daylight.csv",
  "mark": "line",
  "x": { "field": "date", "type": "date" },
  "y": { "field": "daylight_h", "label": "Daylight (h)" },
  "color": "place",
  "rules": [{ "x": "2026-03-20", "label": "Equinox" }, { "x": "2026-06-21", "label": "June solstice" }, { "x": "2026-09-23", "label": "Equinox" }]
}
```

[assets/daylight.csv](../../assets/daylight.csv)

## Groups

`group` turns many rows into one bar: the mean, the median, the least, the most or the sum. The shapes of a GeoJSON file are rows too, here the buildings of the [old town](../../pages/maps/index.md).

::::columns 2
```chart
{
  "title": "Mean rain",
  "data": "assets/weather.csv",
  "x": "station",
  "y": { "field": "rain_mm", "label": "Rain (mm)" },
  "group": "mean"
}
```

[assets/weather.csv](../../assets/weather.csv)

::::column
```chart
{
  "title": "Median height",
  "data": "assets/old-town.geojson",
  "x": "use",
  "y": { "field": "height", "label": "Height (m)" },
  "group": "median",
  "sort": "ascending"
}
```

[assets/old-town.geojson](../../assets/old-town.geojson)

::::

```chart
{
  "title": "Shortest day of each place",
  "data": "assets/daylight.csv",
  "mark": "bar",
  "x": "place",
  "y": { "field": "daylight_h", "label": "Daylight (h)" },
  "group": "min",
  "horizontal": true,
  "sort": "descending"
}
```

[assets/daylight.csv](../../assets/daylight.csv)

```chart
{
  "title": "Longest day of each place",
  "data": "assets/daylight.csv",
  "mark": "bar",
  "x": "place",
  "y": { "field": "daylight_h", "label": "Daylight (h)" },
  "group": "max",
  "horizontal": true,
  "sort": "descending"
}
```

[assets/daylight.csv](../../assets/daylight.csv)

## Colors of your own, stacked

`colors` gives each value its color, and `stack` piles the parts of a whole. `"type": "text"` reads the year as a name.

```chart
{
  "title": "Nights at the hut",
  "mark": "bar",
  "x": { "field": "year", "type": "text" },
  "y": "nights",
  "color": "guests",
  "stack": true,
  "group": "sum",
  "colors": { "Hikers": "#E8833A", "Schools": "#6B8FB3", "Climbers": "#8AB17D" },
  "rows": [
    { "year": 2024, "guests": "Hikers", "nights": 610 },
    { "year": 2024, "guests": "Schools", "nights": 180 },
    { "year": 2024, "guests": "Climbers", "nights": 95 },
    { "year": 2025, "guests": "Hikers", "nights": 720 },
    { "year": 2025, "guests": "Schools", "nights": 240 },
    { "year": 2025, "guests": "Climbers", "nights": 130 },
    { "year": 2026, "guests": "Hikers", "nights": 840 },
    { "year": 2026, "guests": "Schools", "nights": 210 },
    { "year": 2026, "guests": "Climbers", "nights": 160 }
  ]
}
```
