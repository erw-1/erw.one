---
title: "Imports"
url: "https://erw.one/apps/pmd-demo/demo-lab/pages/imports/"
updated: "2026-12-29"
lang: "en"
---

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
