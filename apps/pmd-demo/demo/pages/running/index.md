---
title: "Code that runs"
url: "https://erw.one/apps/pmd-demo/demo/pages/running/"
updated: "2026-12-29"
lang: "en"
---

# Code that runs

Two kinds of code block can do something here, without a server: Python runs when you press **Run**, and live cells run by themselves.

## Python, when you press Run

These results were saved with the page. Press **Run**, the triangle beside Copy, and roll again: every run gives other dice. The first run downloads Python, about 6 MB.

```python
import random
from collections import Counter

rolls = [random.randint(1, 6) + random.randint(1, 6) for _ in range(2000)]
for total, count in sorted(Counter(rolls).items()):
    print(f"{total:>2} {'█' * round(count / 12)} {count}")
```

```text
 2 █████ 65
 3 █████████ 105
 4 ████████████ 149
 5 ████████████████████ 240
 6 ██████████████████████ 270
 7 ██████████████████████████ 309
 8 ████████████████████████ 283
 9 ███████████████████ 228
10 ████████████████ 188
11 █████████ 109
12 ████ 54
```

Blocks share their variables, so this one reads your `rolls`. Run it after the first.

```python
from statistics import mean

print(f"{len(rolls)} rolls, {mean(rolls):.2f} on average")
print(f"{rolls.count(7) / len(rolls):.1%} were sevens")
```

```text
2000 rolls, 7.03 on average
15.4% were sevens
```

What you run stays on your screen: opening the page again shows the saved results.

## Live cells

Move the sliders. The flower is a cell that uses both values, so it draws itself again each time one changes.

```ojs
viewof waves = Inputs.range([2, 12], {label: "Waves", step: 1, value: 5})
```

```ojs
viewof turns = Inputs.range([1, 7], {label: "Turns", step: 1, value: 2})
```

```ojs
Plot.plot({
  width: 320, height: 320, axis: null, x: {domain: [-1, 1]}, y: {domain: [-1, 1]},
  ariaLabel: "A flower drawn from the two sliders",
  marks: [Plot.line(d3.range(0, 720 * turns + 1, 2).map(degrees => degrees * Math.PI / 180), {
    x: a => Math.cos(waves / turns * a) * Math.cos(a),
    y: a => Math.cos(waves / turns * a) * Math.sin(a),
    stroke: "var(--color-accent)", strokeWidth: 2
  })]
})
```

## A cell that reads a file

The rows come from `assets/weather.csv`, the file behind the [Charts](../../pages/charts/index.md) page. Here the code is shown too (`echo`).

```ojs
viewof measure = Inputs.radio(new Map([["Rain (mm)", "rain_mm"], ["Temperature (°C)", "temp_c"]]), {label: "Show", value: "rain_mm"})
```

```ojs echo
Plot.plot({
  height: 220,
  x: {label: null, domain: [...new Set(weather.map(d => d.month))]},
  y: {label: null, grid: true},
  color: {legend: true},
  marks: [
    Plot.ruleY([0]),
    Plot.lineY(weather, {x: "month", y: measure, stroke: "station", marker: true, tip: true})
  ]
})
```

```ojs echo
weather = FileAttachment("assets/weather.csv").csv({typed: true})
```

The chart uses `weather` before the cell that loads it: cells run in the order they need one another, not the order on the page.

## Ordinary JavaScript

A `js run` cell shows what it gives to `display`:

```js run
const phrase = view(Inputs.text({label: "Type here", value: "Change this sentence"}));
```

```js run
const words = phrase.split(/\s+/).filter(Boolean);
display(html`<p><strong>${phrase.length}</strong> characters, <strong>${words.length}</strong> words, longest: <strong>${d3.greatest(words, word => word.length) ?? "none"}</strong></p>`);
```

With `echo` a cell shows its code too, and `ts run` takes TypeScript:

```ts run echo
interface Step { from: string; to: string; climb: number }
const steps: Step[] = [
  { from: "Bridge", to: "Spring", climb: 240 },
  { from: "Spring", to: "Shoulder", climb: 410 },
  { from: "Shoulder", to: "Summit", climb: 290 }
];
const total: number = d3.sum(steps, step => step.climb);
display(`${total} m of climbing, in ${steps.length} steps`);
```

## Cells that change by themselves

A cell can follow the clock, the theme or the width of the page:

```ojs
md`It is **${new Date(now).toLocaleTimeString("en")}**, on a ${dark ? "dark" : "light"} page ${Math.round(width)} pixels wide.`
```

One that yields shows each value in turn:

```ojs echo
moon = {
  const phases = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"];
  for (let i = 0; ; i++) yield Promises.delay(700, html`<span style="font-size:3rem;line-height:1.2">${phases[i % 8]}</span>`);
}
```

A `mutable` value can be changed by another cell:

```ojs
mutable steps_taken = 0
```

```ojs
Inputs.button([["One step up", () => ++mutable steps_taken], ["Back to the hut", () => (mutable steps_taken = 0)]], {label: "Walk"})
```

```ojs
html`<progress max="12" value="${steps_taken}"></progress> ${steps_taken} of 12 steps`
```

A notebook file (`.ipynb`) is shown without running, on [Documents and data](../../pages/documents/index.md).
