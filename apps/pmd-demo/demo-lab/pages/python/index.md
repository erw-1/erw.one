---
title: "Python with packages"
url: "https://erw.one/apps/pmd-demo/demo-lab/pages/python/"
updated: "2026-12-29"
lang: "en"
---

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

|  | Moon | Planet | Radius | Distance | Period |
| --- | --- | --- | --- | --- | --- |
| 3 | Ganymede | Jupiter | 2634 | 1070.4 | 7.15 |
| 5 | Titan | Saturn | 2575 | 1221.9 | 15.95 |
| 4 | Callisto | Jupiter | 2410 | 1882.7 | 16.69 |
| 1 | Io | Jupiter | 1822 | 421.7 | 1.77 |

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

![Seven large moons: the farther from its planet, the longer its period](../../assets/python/moons.png)

## An error

```python
int("two moons")
```

```text
Traceback (most recent call last):
  File "<exec>", line 1, in <module>
ValueError: invalid literal for int() with base 10: 'two moons'
```

## Changed since its last run

The number of this block was edited after it ran, so its result is marked as old.

```python
sum(range(1, 101))
```

```text
1275
```
