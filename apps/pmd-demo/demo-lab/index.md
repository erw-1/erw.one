---
title: "The lab"
description: "Pages that compute: SQL, React, Graphviz, Vega-Lite, imports from npm and Observable, pandas and matplotlib."
url: "https://erw.one/apps/pmd-demo/demo-lab/"
updated: "2026-12-29"
lang: "en"
---

# The lab

Pages that compute in your browser, with no server behind them. The main demo keeps to what works offline; here everything asks for something from outside.

- [SQL on files](./pages/sql/index.md)
- [Libraries by name](./pages/libraries/index.md)
- [React components](./pages/react/index.md)
- [Graphs](./pages/graphs/index.md)
- [Imports](./pages/imports/index.md)
- [Files of the project](./pages/files/index.md)
- [Data from other sites](./pages/remote/index.md)
- [Python with packages](./pages/python/index.md)
- [Pages from other sites](./pages/embeds/index.md)

## Who each page asks

| Page | Fetches | From |
| --- | --- | --- |
| [SQL on files](./pages/sql/index.md) | DuckDB, SQLite | cdn.jsdelivr.net |
| [Libraries by name](./pages/libraries/index.md) | Vega-Lite, Arquero, Leaflet and others | cdn.jsdelivr.net, tile.openstreetmap.org |
| [React components](./pages/react/index.md), [Graphs](./pages/graphs/index.md) | React, the TypeScript compiler, Graphviz | cdn.jsdelivr.net |
| [Imports](./pages/imports/index.md) | One package, one notebook | cdn.jsdelivr.net, api.observablehq.com |
| [Data from other sites](./pages/remote/index.md) | A file, a picture, a PDF | cdn.jsdelivr.net |
| [Python with packages](./pages/python/index.md) | Python, pandas, matplotlib | cdn.jsdelivr.net, once you press **Run** |
| [Pages from other sites](./pages/embeds/index.md) | A map, a video | openstreetmap.org, youtube-nocookie.com |
