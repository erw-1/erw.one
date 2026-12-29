---
title: "Data from other sites"
updated: "2026-12-29"
lang: "en"
---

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

![A telescope, drawn as an emoji|96](https://cdn.jsdelivr.net/npm/@discordapp/twemoji@16.0.1/dist/svg/1f52d.svg)

## A PDF

![A research paper, from the repository of PDF.js](https://cdn.jsdelivr.net/gh/mozilla/pdf.js@v4.0.379/web/compressed.tracemonkey-pldi-09.pdf)

## Refused

The other site decides. This one does not let pages read it, and the cell says so:

```js run echo
display(await d3.text("https://example.com/"));
```
