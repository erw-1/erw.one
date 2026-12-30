---
title: "Constituents"
url: "https://erw.one/apps/pmd-demo/demo-book/pages/constituents/"
updated: "2026-12-29"
lang: "en"
---

# Constituents

Every tide is a sum of regular waves, the *constituents*. Their periods come from astronomy and are the same everywhere. Their heights and their delays belong to each harbour, and must be measured there.

:::equation {#harmonic}
$$
h(t) = h_0 + \sum_{k} A_k \cos\!\left(\frac{2\pi t}{T_k} - \varphi_k\right)
$$
:::

## The five that matter most

:::table Five constituents and their periods {#five}
| Name | Comes from | Period (hours) |
| --- | --- | ---: |
| M₂ | The Moon, twice a day | 12.42 |
| S₂ | The Sun, twice a day | 12.00 |
| N₂ | The Moon's changing distance | 12.66 |
| K₁ | The tilt of the Sun's and Moon's paths, once a day | 23.93 |
| O₁ | The tilt of the Moon's path, once a day | 25.82 |
:::

Where M₂ and S₂ are large, the tide is semidiurnal. Where K₁ and O₁ are, it is diurnal. Where neither pair wins, it is mixed.

## How the sum is done

:::figure From a year of readings to next year's table {#method}
```mermaid
flowchart LR
  A[A year of heights] --> B[Fit each wave] --> C[Height and delay of each] --> D[Run them forward] --> E[Next year's table]
```
:::

George Darwin, a son of Charles, made the method practical and explained it to the public in a book that still reads well.[^source-darwin-1898]

[^source-darwin-1898]: George Howard Darwin. (1898). The Tides and Kindred Phenomena in the Solar System. John Murray.
