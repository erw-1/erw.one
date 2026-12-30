---
title: "A package of its own"
url: "https://erw.one/apps/pmd-demo/demo-lab/pages/packages/"
updated: "2026-12-29"
lang: "en"
---

# A package of its own

humanize is not among the packages that come with Python in the browser. It is a file of this project, so it runs from here and at the same version for everyone.

```python
import humanize

print(humanize.intcomma(149_597_871), "km to the Sun")
print(humanize.intword(4_540_000_000), "years old")
print(humanize.ordinal(3), "planet")
humanize.precisedelta(27.32 * 86400, minimum_unit="hours", format="%d")
```

```text
149,597,871 km to the Sun
4.5 billion years old
3rd planet
```

```text
'27 days and 7 hours'
```
