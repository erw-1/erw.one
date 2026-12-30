---
title: "Libraries by name"
url: "https://erw.one/apps/pmd-demo/demo-lab/pages/libraries/"
updated: "2026-12-29"
lang: "en"
---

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
