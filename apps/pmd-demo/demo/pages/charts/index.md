---
title: "Charts"
url: "https://erw.one/apps/pmd-demo/demo/pages/charts/"
updated: "2026-12-13"
lang: "en"
---

# Charts

A chart draws data on the page. A `chart` block holds JSON: where the data is, the kind of mark, and which column goes where. The data can be a CSV, TSV, JSON, GeoJSON or GPX file of the project, a captioned table on the same page, or rows written in the block. Point at a mark for its values. The bar above each chart shows its data as a table and saves it as a picture or a file.

## Bars side by side

Twelve months of rain at two weather stations, from one CSV file. `color` puts the stations side by side, in the palette that maps use too.

```chart
{
  "title": "Rain by month",
  "data": "assets/weather.csv",
  "mark": "bar",
  "x": "month",
  "y": { "field": "rain_mm", "label": "Rain (mm)" },
  "color": "station"
}
```

[assets/weather.csv](../../assets/weather.csv)

## Lines with a reference

The same file as lines. A rule marks a threshold, dashed and named in the text's color.

```chart
{
  "title": "Mean temperature",
  "data": "assets/weather.csv",
  "mark": "line",
  "x": "month",
  "y": { "field": "temp_c", "label": "Temperature (°C)" },
  "color": "station",
  "rules": [{ "y": 10, "label": "10 °C" }]
}
```

[assets/weather.csv](../../assets/weather.csv)

## A profile from a GPS track

A GPX file gives each track point with the distance walked and its elevation: the ridge hike of the [Maps](../../pages/maps/index.md) page, as a profile.

```chart
{
  "title": "Ridge hike profile",
  "data": "assets/ridge-hike.gpx",
  "mark": "area",
  "x": { "field": "km", "label": "Distance (km)" },
  "y": { "field": "elevation", "label": "Elevation (m)", "zero": false }
}
```

[assets/ridge-hike.gpx](../../assets/ridge-hike.gpx)

## Counts and groups

With `"y": "count"`, bars count rows. Here the capitals of the CSV the maps use, one bar per continent, longest first.

```chart
{
  "title": "Capitals per continent",
  "data": "assets/capitals.csv",
  "mark": "bar",
  "x": "continent",
  "y": "count",
  "sort": "descending"
}
```

[assets/capitals.csv](../../assets/capitals.csv)

Each dot is one capital, spread so none hides another.

```chart
{
  "title": "Population of each capital",
  "data": "assets/capitals.csv",
  "mark": "strip",
  "x": { "field": "population_m", "label": "Population (millions)" },
  "y": "continent"
}
```

[assets/capitals.csv](../../assets/capitals.csv)

## JSON with a path

`rows` names where the list is inside a JSON file. Numbers given as `x` lay the bars down, so long names read across.

```chart
{
  "title": "Who uses what",
  "data": "assets/survey.json",
  "rows": "results.answers",
  "mark": "bar",
  "x": { "field": "people", "label": "People" },
  "y": "feature",
  "color": "use",
  "stack": true
}
```

[assets/survey.json](../../assets/survey.json)

## A table of the page

A chart can draw a captioned table of its page: `"data": "#visitors"`. The table stays readable as it is.

:::table Visitors by season {#visitors}
| Season | Hut | Lake |
| --- | --- | --- |
| Winter | 120 | 340 |
| Spring | 410 | 520 |
| Summer | 980 | 1 210 |
| Autumn | 360 | 450 |
:::

```chart
{
  "title": "Hut visitors",
  "data": "#visitors",
  "mark": "waffle",
  "x": "Season",
  "y": "Hut"
}
```

## Cells and time

A heatmap colors each cell from pale to full, here the rain by month at each station.

```chart
{
  "title": "Rain, month by month",
  "data": "assets/weather.csv",
  "mark": "heatmap",
  "x": "month",
  "y": "station",
  "color": { "field": "rain_mm", "label": "Rain (mm)" },
  "height": 160
}
```

[assets/weather.csv](../../assets/weather.csv)

A timeline places spans between two dates. These rows are written in the block itself.

```chart
{
  "title": "Building the hut",
  "mark": "timeline",
  "x": "start",
  "x2": "end",
  "y": "step",
  "color": "team",
  "rows": [
    { "step": "Survey", "start": "2026-03-02", "end": "2026-03-20", "team": "Design" },
    { "step": "Plans", "start": "2026-03-16", "end": "2026-04-24", "team": "Design" },
    { "step": "Foundations", "start": "2026-05-04", "end": "2026-06-05", "team": "Build" },
    { "step": "Frame and roof", "start": "2026-06-01", "end": "2026-08-14", "team": "Build" },
    { "step": "Opening", "start": "2026-09-01", "end": "2026-09-04", "team": "Hosts" }
  ]
}
```

A histogram counts the values that fall in each range.

```chart
{
  "title": "Capitals by population",
  "data": "assets/capitals.csv",
  "mark": "histogram",
  "x": { "field": "population_m", "label": "Population (millions)" },
  "bins": 12
}
```

[assets/capitals.csv](../../assets/capitals.csv)
