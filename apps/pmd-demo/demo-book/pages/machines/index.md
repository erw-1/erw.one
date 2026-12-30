---
title: "Machines that added waves"
url: "https://erw.one/apps/pmd-demo/demo-book/pages/machines/"
updated: "2026-12-29"
lang: "en"
---

# Machines that added waves

To add a dozen cosines for every hour of a year takes a clerk months. William Thomson, later Lord Kelvin, had a machine do it. One wire ran over a row of pulleys; each pulley rose and fell with one constituent; the end of the wire moved by the sum, and drew it.

## A century of brass

Machines of this kind made the world's tide tables from the 1870s until computers replaced them in the 1960s.[^source-cartwright-1999] A curve that took a clerk months took the machine a few hours.

## The rule of twelfths

A sailor without a table can still guess the depth between two tides. In the six hours of a rising tide the water climbs 1, 2, 3, 3, 2 and 1 twelfths of the range:

:::figure How a rising tide is shared among its six hours {#twelfths}
```chart
{
  "mark": "bar",
  "x": { "field": "hour", "label": "Hour after low water" },
  "y": { "field": "twelfths", "label": "Twelfths of the range" },
  "rows": [
    { "hour": "1st", "twelfths": 1 },
    { "hour": "2nd", "twelfths": 2 },
    { "hour": "3rd", "twelfths": 3 },
    { "hour": "4th", "twelfths": 3 },
    { "hour": "5th", "twelfths": 2 },
    { "hour": "6th", "twelfths": 1 }
  ],
  "height": 220
}
```
:::

Half of the range comes in the two middle hours, which is when a beach disappears fastest.

[^source-cartwright-1999]: David Edgar Cartwright. (1999). Tides: A Scientific History. Cambridge University Press.
