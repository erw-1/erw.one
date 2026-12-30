---
title: "Maps"
url: "https://erw.one/apps/pmd-demo/demo/pages/maps/"
updated: "2026-12-13"
lang: "en"
---

# Maps

A map is a data file drawn on the page. One file is an image-style link, `![A walk](assets/lake-walk.geojson)`. A `map` block holds JSON for the rest: several layers, colors, symbols, labels, popups, a view, a globe or 3D. GeoJSON, GPX, KML and CSV points all work, in longitude and latitude or in Web Mercator.

Point at a shape for its name and click it for its details. In the page, the wheel scrolls on: hold <kbd>Ctrl</kbd> to zoom, or use two fingers on a phone. The legend switches layers on and off, and the corner button saves the view as a picture.

> [!NOTE]
> Background maps come from OpenFreeMap, another site, so a project shows them only once **Background maps** is on in Reader options (`baseMaps`). This demo turns it on. Without them a map draws its data over the faint outlines of countries, or on a plain grid, as the made-up town below does by choice.

## A symbol for each kind

The market stalls come from a KML file. Each kind of stall gets its emoji, and the legend lists them. The stall names are labels, and a click shows the opening time. A `view` opens the map on the square rather than on all the data.

```map
{
  "title": "Saturday market",
  "base": "none",
  "view": { "center": [6.12647, 45.89862], "zoom": 18.9 },
  "layers": [
    {
      "file": "assets/old-town.geojson",
      "name": "Blocks",
      "color": "#8d99ae",
      "opacity": 0.25
    },
    {
      "file": "assets/market.kml",
      "name": "Stalls",
      "icon": { "by": "stall", "bakery": ":bread:", "cheese": ":cheese_wedge:", "fruit": ":apple:", "coffee": ":coffee:", "flowers": ":tulip:" },
      "size": 30,
      "label": "{name}",
      "popup": "**{name}**  \nOpens at {opens}"
    }
  ]
}
```

[assets/old-town.geojson](../../assets/old-town.geojson) [assets/market.kml](../../assets/market.kml)

## Classes of a number

A number that describes each shape on its own, such as the height of a building, falls into five classes from pale to full, each holding about as many shapes. The legend gives each class its range. Lightness says "more" or "less", never "how many": a total is a size, as on the globe below.

```map
{
  "title": "Old town by height",
  "base": "none",
  "layers": [
    {
      "file": "assets/old-town.geojson",
      "name": "Height, in meters",
      "color": { "by": "height", "color": "#7F77DD" },
      "opacity": 0.85,
      "popup": "**{name}**  \n{floors} floors, {height} m"
    }
  ]
}
```

[assets/old-town.geojson](../../assets/old-town.geojson)

## Sizes of a number, on a globe

A quantity, such as how many people live in a city, is drawn as a size: each circle's area follows the number, so a city twice as big covers twice the ground. Here the capitals' populations, one color per continent, on a globe: drag to turn it. The legend gives three reference circles; small circles are drawn over large ones. A popup can hold a link built from a field, here the city's encyclopedia page.

```map
{
  "title": "Capitals by population",
  "projection": "globe",
  "layers": [
    {
      "file": "assets/capitals.csv",
      "name": "Population, in millions",
      "color": { "by": "continent" },
      "size": { "by": "population_m", "max": 44 },
      "label": "{name}",
      "popup": "**{name}**, {country}  \n*{continent}*, about {population_m} million people  \n[Read about {name}](https://en.wikipedia.org/wiki/{page})"
    }
  ]
}
```

[assets/capitals.csv](../../assets/capitals.csv)

## Layers, a fixed view and 3D

Three files on one map of a made-up town: blocks colored by use and raised by their height, a dashed bus line stored in Web Mercator, and the market, hidden until its switch in the legend is on. The map opens turned and tilted. The cube button tilts it flat and back, and a right drag turns it.

```map
{
  "title": "A made-up old town",
  "base": "none",
  "view": { "center": [6.1266, 45.8987], "zoom": 16, "bearing": -24, "pitch": 50 },
  "tilt": true,
  "attribution": "Town data: made up for this demo",
  "layers": [
    {
      "file": "assets/old-town.geojson",
      "name": "Blocks",
      "color": { "by": "use", "homes": "#d4a373", "shops": "#e76f51", "offices": "#457b9d", "school": "#2a9d8f", "square": "#8ab17d" },
      "extrude": "height",
      "opacity": 0.9,
      "label": "{name}",
      "popup": "**{name}**  \n{use}, {floors} floors"
    },
    {
      "file": "assets/bus-line.geojson",
      "name": "Bus line 2",
      "color": "#ffb703",
      "width": 5,
      "dash": true,
      "size": 12,
      "label": "{name}"
    },
    {
      "file": "assets/market.kml",
      "name": "Market",
      "icon": { "by": "stall", "bakery": ":bread:", "cheese": ":cheese_wedge:", "fruit": ":apple:", "coffee": ":coffee:", "flowers": ":tulip:" },
      "hidden": true
    }
  ]
}
```

[assets/old-town.geojson](../../assets/old-town.geojson) [assets/bus-line.geojson](../../assets/bus-line.geojson) [assets/market.kml](../../assets/market.kml)

## Terrain

A GPX hike on the mountain it climbs. The terrain comes from elevation tiles named by the map (`terrain`), and the background is OpenFreeMap's Liberty style, named by its web address. Both are drawn only with background maps on.

```map
{
  "title": "Up the ridge",
  "base": "https://tiles.openfreemap.org/styles/liberty",
  "terrain": "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png",
  "tilt": true,
  "view": { "center": [6.2655, 45.8262], "zoom": 13.4, "bearing": 35, "pitch": 62 },
  "attribution": "Elevation: Mapzen Terrain Tiles",
  "layers": [
    {
      "file": "assets/ridge-hike.gpx",
      "name": "Ridge path",
      "color": "#d00000",
      "width": 4,
      "label": "{name}",
      "popup": "**{name}**  \n{desc}  \n{ele} m"
    }
  ]
}
```

[assets/ridge-hike.gpx](../../assets/ridge-hike.gpx)

## A satellite background, no legend

A background can also be a tile address with `{z}`, `{x}` and `{y}`, here EOX's cloudless Sentinel-2 imagery, credited in the corner as its license asks. With `"legend": false` the map shows no legend.

```map
{
  "title": "The ridge from space",
  "view": { "center": [6.2648, 45.8262], "zoom": 13.8 },
  "base": "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg",
  "attribution": "Sentinel-2 cloudless by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016)",
  "legend": false,
  "layers": [
    {
      "file": "assets/ridge-hike.gpx",
      "color": "#ffd60a",
      "width": 3,
      "label": "{name}"
    }
  ]
}
```

[assets/ridge-hike.gpx](../../assets/ridge-hike.gpx)
