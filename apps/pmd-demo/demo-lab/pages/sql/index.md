---
title: "SQL on files"
url: "https://erw.one/apps/pmd-demo/demo-lab/pages/sql/"
updated: "2026-12-29"
lang: "en"
---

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
