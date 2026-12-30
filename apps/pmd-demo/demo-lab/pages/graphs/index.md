---
title: "Graphs"
url: "https://erw.one/apps/pmd-demo/demo-lab/pages/graphs/"
updated: "2026-12-29"
lang: "en"
---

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
