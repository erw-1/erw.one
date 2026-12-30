<!--pmd
id: "home"
title: "The lab"
kind: "home"
updated: {"date":"2026-12-29"}
showUpdated: false
description: "Pages that compute: SQL, React, Graphviz, Vega-Lite, imports from npm and Observable, pandas and matplotlib."
-->
# The lab

Pages that compute in your browser, with no server behind them. The main demo keeps to what works offline; here everything asks for something from outside.

{{pages parent="home" view="cards"}}

## Who each page asks

| Page | Fetches | From |
| --- | --- | --- |
| [SQL on files](#/sql) | DuckDB, SQLite | cdn.jsdelivr.net |
| [Libraries by name](#/libraries) | Vega-Lite, Arquero, Leaflet and others | cdn.jsdelivr.net, tile.openstreetmap.org |
| [React components](#/react), [Graphs](#/graphs) | React, the TypeScript compiler, Graphviz | cdn.jsdelivr.net |
| [Imports](#/imports) | One package, one notebook | cdn.jsdelivr.net, api.observablehq.com |
| [Data from other sites](#/remote) | A file, a picture, a PDF | cdn.jsdelivr.net |
| [Python with packages](#/python) | Python, pandas, matplotlib | cdn.jsdelivr.net, once you press **Run** |
| [Pages from other sites](#/embeds) | A map, a video | openstreetmap.org, youtube-nocookie.com |

<!--pmd
id: "sql"
title: "SQL on files"
parent: "home"
updated: {"date":"2026-12-29"}
-->
# SQL on files

The files stay where they are. A database engine comes to the page and reads them there.

## DuckDB on two CSV files

Which planet has the most large moons, and how large is the largest beside it?

```js run echo
const sky = DuckDBClient.of({
  planets: FileAttachment("assets/planets.csv"),
  moons: FileAttachment("assets/moons.csv")
});
```

```js run echo
const smallest = view(Inputs.range([0, 2000], {label: "Smallest radius (km)", step: 100, value: 500}));
```

```js run echo
const counted = await sky.sql`
  SELECT p.planet, count(*)::INT AS moons, max(m.radius_km)::DOUBLE AS largest_km,
         round(max(m.radius_km) / any_value(p.radius_km), 3)::DOUBLE AS beside_planet
  FROM moons m JOIN planets p ON p.planet = m.planet
  WHERE m.radius_km >= ${smallest}
  GROUP BY p.planet ORDER BY moons DESC, p.planet`;
display(Inputs.table(counted, {select: false}));
```

## SQLite, from one file

```js run echo
const file = FileAttachment("assets/sky.sqlite").sqlite();
```

```js run echo
const far = await file.query("SELECT name, planet, period_days FROM moons WHERE period_days > 10 ORDER BY period_days DESC");
display(Inputs.table(far, {select: false}));
```

<!--pmd
id: "libraries"
title: "Libraries by name"
parent: "home"
updated: {"date":"2026-12-29"}
-->
# Libraries by name

A name is enough: each library is fetched when a cell first says it.

## Vega-Lite

```js run echo
const chart = await vl.markCircle({tooltip: true, size: 90})
  .data(await FileAttachment("assets/moons.csv").csv({typed: true}))
  .encode(
    vl.x().fieldQ("distance_1000km").scale({type: "log"}).title("Distance from the planet (thousands of km)"),
    vl.y().fieldQ("period_days").scale({type: "log"}).title("Period (days)"),
    vl.color().fieldN("planet").title("Planet")
  )
  .width(480).height(260)
  .render();
display(chart);
```

The moons of each planet fall on a line of their own: the heavier the planet, the lower the line.

## Arquero

```js run echo
const table = aq.from(await FileAttachment("assets/moons.csv").csv({typed: true}))
  .groupby("planet")
  .rollup({moons: d => aq.op.count(), widest: d => aq.op.max(d.radius_km)})
  .orderby(aq.desc("moons"));
display(Inputs.table(table.objects(), {select: false}));
```

## Leaflet

```js run echo
const box = display(html`<div style="height:280px;border-radius:6px"></div>`);
const map = L.map(box).setView([47.62, 1.33], 5);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {attribution: "© OpenStreetMap contributors"}).addTo(map);
L.circleMarker([48.836, 2.336]).addTo(map).bindPopup("Paris Observatory, founded in 1667");
L.circleMarker([43.931, 5.713]).addTo(map).bindPopup("Haute-Provence Observatory, where the first planet around a Sun-like star was found in 1995");
```

## ECharts

```js run echo
const gauge = display(html`<div style="height:260px"></div>`);
const dial = echarts.init(gauge, dark ? "dark" : null);
dial.setOption({backgroundColor: "transparent", series: [{type: "gauge", max: 24, data: [{value: 15.95, name: "Titan's days"}], detail: {formatter: "{value} d"}}]});
```

## Lodash

```js run echo
display(_.countBy(await FileAttachment("assets/moons.csv").csv(), "planet"));
```

<!--pmd
id: "react"
title: "React components"
parent: "home"
updated: {"date":"2026-12-29"}
-->
# React components

A `tsx run` cell draws a component, types included.

```tsx run echo
interface Props { name: string; hours: number }

function Day({name, hours}: Props) {
  const [turns, setTurns] = React.useState(1);
  return (
    <p>
      {name} turns {turns === 1 ? "once" : `${turns} times`} in <strong>{(turns * hours).toFixed(1)} hours</strong>.{" "}
      <button onClick={() => setTurns(turns + 1)}>Once more</button>
    </p>
  );
}

display(<>
  <Day name="Jupiter" hours={9.9} />
  <Day name="Mars" hours={24.6} />
</>);
```

The two components count apart from each other.

<!--pmd
id: "graphs"
title: "Graphs"
parent: "home"
updated: {"date":"2026-12-29"}
-->
# Graphs

## Graphviz

```js run echo
display(dot`digraph {
  rankdir=LR
  node [shape=box style=rounded]
  cloud -> disk [label=" falls in"]
  disk -> star
  disk -> planets
  planets -> moons
}`);
```

## Mermaid, from a value

A cell can write its diagram from data:

```js run echo
const stars = view(Inputs.checkbox(["Mercury", "Venus", "Earth", "Mars"], {label: "Planets", value: ["Earth", "Mars"]}));
```

```js run echo
display(await mermaid`flowchart LR
  Sun((Sun)) ${stars.map(p => `--> ${p}`).join("\n  Sun ")}`);
```

## A formula and a drawing

```js run echo
const r = view(Inputs.range([10, 60], {label: "Radius", step: 1, value: 40}));
```

```js run echo
display(tex.block`V = \tfrac{4}{3}\pi \cdot ${r}^3 = ${Math.round(4 / 3 * Math.PI * r ** 3).toLocaleString("en")}`);
display(svg`<svg width="140" height="140" viewBox="-70 -70 140 140" role="img" aria-label="A disc of the chosen radius"><circle r="${r}" fill="var(--color-accent)"/></svg>`);
```

<!--pmd
id: "imports"
title: "Imports"
parent: "home"
updated: {"date":"2026-12-29"}
-->
# Imports

## A package of npm

```js run echo
import {sankey, sankeyLinkHorizontal} from "npm:d3-sankey";

const flow = sankey().nodeWidth(12).nodePadding(18).extent([[1, 8], [559, 232]])({
  nodes: ["Sunlight", "Reflected", "Air", "Ground", "Back to space"].map(name => ({name})),
  links: [[0, 1, 30], [0, 2, 23], [0, 3, 47], [2, 4, 23], [3, 4, 47]].map(([source, target, value]) => ({source, target, value}))
});
display(svg`<svg viewBox="0 0 700 240" style="max-width:100%" font-size="12" fill="currentColor" role="img" aria-label="Where sunlight goes">
  <g fill="none" stroke="var(--color-accent)" stroke-opacity=".35">${flow.links.map(l => svg`<path d="${sankeyLinkHorizontal()(l)}" stroke-width="${l.width}"/>`)}</g>
  ${flow.nodes.map(n => svg`<rect x="${n.x0}" y="${n.y0}" width="${n.x1 - n.x0}" height="${n.y1 - n.y0}" fill="var(--color-accent)"/><text x="${n.x1 + 6}" y="${(n.y0 + n.y1) / 2}" dy=".35em">${n.name}, ${n.value}%</text>`)}
</svg>`);
```

Of a hundred parts of sunlight that reach the Earth, some thirty go straight back.

## A notebook of Observable

```ojs echo
import {Legend} from "@d3/color-legend"
```

```ojs echo
Legend(d3.scaleSequential([-200, 460], d3.interpolateTurbo), {title: "Surface temperature (°C)", width: 420, marginLeft: 20, marginRight: 20})
```

## In Observable's own JavaScript

```ojs echo
topology = require("topojson-client@3")
```

```ojs echo
Object.keys(topology).length
```

<!--pmd
id: "files"
title: "Files of the project"
parent: "home"
updated: {"date":"2026-12-29"}
-->
# Files of the project

`FileAttachment` reads a file whatever its form.

## A workbook

```js run echo
const book = await FileAttachment("assets/sky.xlsx").xlsx();
display(book.sheetNames);
display(Inputs.table(book.sheet("Moons", {headers: true}), {rows: 6, select: false}));
```

## An archive

```js run echo
const archive = await FileAttachment("assets/sky.zip").zip();
display(archive.filenames);
display(await archive.file("about.txt").text());
```

## XML

```js run echo
const sky2 = await FileAttachment("assets/sky.xml").xml();
display([...sky2.querySelectorAll("planet")].map(p => p.getAttribute("name")).join(", "));
```

## The same files, shown without code

:::spoiler Three text files

![The planets, as XML](assets/sky.xml)

![The telescope, as TOML](assets/lab.toml)

![The telescope, as INI](assets/lab.ini)

:::

![The workbook, to download](assets/sky.xlsx) ![The archive, to download](assets/sky.zip)

<!--pmd
id: "remote"
title: "Data from other sites"
parent: "home"
updated: {"date":"2026-12-29"}
-->
# Data from other sites

## Rows

The flippers and the weights of 344 penguins, from the vega-datasets package.

```js run echo
const penguins = await d3.json("https://cdn.jsdelivr.net/npm/vega-datasets@2.11.0/data/penguins.json");
display(Plot.plot({
  height: 260, grid: true, color: {legend: true},
  x: {label: "Flipper (mm)"}, y: {label: "Mass (g)"},
  marks: [Plot.dot(penguins, {x: "Flipper Length (mm)", y: "Body Mass (g)", stroke: "Species", tip: true})]
}));
```

## A picture

<img src="https://cdn.jsdelivr.net/npm/@discordapp/twemoji@16.0.1/dist/svg/1f52d.svg" alt="A telescope, drawn as an emoji" width="96" height="96">

## A PDF

![A research paper, from the repository of PDF.js](https://cdn.jsdelivr.net/gh/mozilla/pdf.js@v4.0.379/web/compressed.tracemonkey-pldi-09.pdf)

## Refused

The other site decides. This one does not let pages read it, and the cell says so:

```js run echo
display(await d3.text("https://example.com/"));
```

<!--pmd
id: "python"
title: "Python with packages"
parent: "home"
updated: {"date":"2026-12-29"}
-->
# Python with packages

These results were saved with the page. **Run** computes them again; the first run downloads Python, pandas and matplotlib, about 25 MB.

## A table

```python
import pandas as pd

moons = pd.DataFrame({
    "Moon": ["Moon", "Io", "Europa", "Ganymede", "Callisto", "Titan", "Triton"],
    "Planet": ["Earth", "Jupiter", "Jupiter", "Jupiter", "Jupiter", "Saturn", "Neptune"],
    "Radius": [1737, 1822, 1561, 2634, 2410, 2575, 1353],
    "Distance": [384.4, 421.7, 671.1, 1070.4, 1882.7, 1221.9, 354.8],
    "Period": [27.32, 1.77, 3.55, 7.15, 16.69, 15.95, 5.88],
})
moons.sort_values("Radius", ascending=False).head(4)
```

<!-- pmd:outputs code=44ba61c0 -->

|  | Moon | Planet | Radius | Distance | Period |
| --- | --- | --- | --- | --- | --- |
| 3 | Ganymede | Jupiter | 2634 | 1070.4 | 7.15 |
| 5 | Titan | Saturn | 2575 | 1221.9 | 15.95 |
| 4 | Callisto | Jupiter | 2410 | 1882.7 | 16.69 |
| 1 | Io | Jupiter | 1822 | 421.7 | 1.77 |

<!-- /pmd:outputs -->

## A figure

```python
import matplotlib.pyplot as plt

figure, axes = plt.subplots(figsize=(7, 3.2))
for planet, group in moons.groupby("Planet"):
    axes.scatter(group["Distance"], group["Period"], s=group["Radius"] / 12, label=planet, alpha=0.8)
axes.set(xscale="log", yscale="log", xlabel="Distance (thousands of km)", ylabel="Period (days)")
axes.legend(frameon=False, ncols=4, loc="upper center", bbox_to_anchor=(0.5, 1.17))
plt.show()
```

<!-- pmd:outputs code=0248fb6e -->

![Seven large moons: the farther from its planet, the longer its period](assets/python/moons.png)

<!-- /pmd:outputs -->

## An error

```python
int("two moons")
```

<!-- pmd:outputs code=98571425 -->

```text
Traceback (most recent call last):
  File "<exec>", line 1, in <module>
ValueError: invalid literal for int() with base 10: 'two moons'
```

<!-- /pmd:outputs -->

## Changed since its last run

The number of this block was edited after it ran, so its result is marked as old.

```python
sum(range(1, 101))
```

<!-- pmd:outputs code=00000000 -->

```text
1275
```

<!-- /pmd:outputs -->

<!--pmd
id: "packages"
title: "A package of its own"
parent: "python"
updated: {"date":"2026-12-29"}
-->
# A package of its own

humanize is not among the packages that come with Python in the browser. It is a file of this project, so it runs from here and at the same version for everyone.

```python
import humanize

print(humanize.intcomma(149_597_871), "km to the Sun")
print(humanize.intword(4_540_000_000), "years old")
print(humanize.ordinal(3), "planet")
humanize.precisedelta(27.32 * 86400, minimum_unit="hours", format="%d")
```

<!-- pmd:outputs code=6f48aafc -->

```text
149,597,871 km to the Sun
4.5 billion years old
3rd planet
```

```text
'27 days and 7 hours'
```

<!-- /pmd:outputs -->

<!--pmd
id: "embeds"
title: "Pages from other sites"
description: "A map and a video of other sites, embedded in the page, each with a plain link beside it."
parent: "home"
updated: {"date":"2026-12-29"}
-->
# Pages from other sites

## A map

<iframe src="https://www.openstreetmap.org/export/embed.html?bbox=2.3300%2C48.8330%2C2.3420%2C48.8390&amp;layer=mapnik&amp;marker=48.8362%2C2.3365" title="The Paris Observatory on OpenStreetMap" loading="lazy"></iframe>

[See it larger](https://www.openstreetmap.org/?mlat=48.8362&mlon=2.3365#map=17/48.8362/2.3365)

## A video

<iframe src="https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ" title="Big Buck Bunny, an animated film by the Blender Foundation" loading="lazy" allowfullscreen></iframe>

[Watch it on YouTube](https://www.youtube.com/watch?v=aqz-KE-bpKQ)
