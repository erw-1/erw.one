<!--pmd
id: "home"
title: "Tides"
kind: "home"
updated: {"date":"2026-12-29"}
showUpdated: false
description: "A short book about the tide: what it is, why the sea moves, how it is predicted, and what lives between its marks."
-->
# Tides

![A curve of springs and neaps over pale water](assets/cover.webp)

Twice a day, on most coasts, the sea climbs the shore and leaves it again. This short book says what that movement is, where it comes from, how people learned to predict it, and what lives in the strip of land it gives and takes.

It is also a demonstration. The chapters, the headings, the figures, the tables and the equations number themselves; the citations are numbers; a page lists every figure; and the printer beside the list of headings turns the whole thing into a paper book.

{{pages parent="home" view="list"}}

<!--pmd
id: "what"
title: "What a tide is"
parent: "home"
updated: {"date":"2026-12-29"}
-->
# What a tide is

A tide is a wave, though not one anybody sees arrive. Its crests are half a world apart, and they pass a given beach a little more than twelve hours after one another. The top of the wave is *high water*, the bottom is *low water*, and the difference between them is the *range*.

## The words of a tide table

:::table The words a tide table uses {#words}
| Word | Meaning |
| --- | --- |
| High water, low water | The moments when the level stops rising, or falling |
| Range | The height between one low water and the next high water |
| Flood, ebb | The rising tide, the falling tide |
| Slack water | The pause of the current when it turns |
| Chart datum | The level from which the heights of a sea chart are measured |
:::

A height in a tide table is counted from the chart datum, which is set so low that the sea seldom falls below it. That is a safe choice: a boat finds at least the depth its chart promises.[^datum]

[^datum]: Many countries take the lowest astronomical tide, the lowest level that can be predicted under average weather. Wind and air pressure can still push the sea lower.

## Two a day, or one

Most of the Atlantic has two high waters a day of nearly equal height: its tide is *semidiurnal*. Some coasts, along the Gulf of Mexico for instance, have only one, a *diurnal* tide. Many have two that differ, and are called *mixed*. The page on [constituents](#/constituents) explains why all three exist.

<!--pmd
id: "springs"
title: "Springs and neaps"
parent: "what"
updated: {"date":"2026-12-29"}
-->
# Springs and neaps

Twice a month the range grows for a week, then shrinks for a week. Around the new and the full Moon the highs are highest and the lows lowest: these are *spring tides*, a name that has nothing to do with the season. Around the quarters the range is smallest: these are *neap tides*.

## A month in one harbour

:::figure Thirty days of tide in an imaginary harbour, made of two waves {#month}
```chart
{
  "data": "assets/month.csv",
  "mark": "line",
  "x": { "field": "day", "label": "Days after a new Moon" },
  "y": { "field": "height_m", "label": "Height (m)" },
  "rules": [{ "x": 1.5, "label": "Springs" }, { "x": 8.9, "label": "Neaps" }, { "x": 16.3, "label": "Springs" }, { "x": 23.7, "label": "Neaps" }],
  "height": 300
}
```
:::

[](#month) adds only two waves: one of 12.42 hours, which belongs to the Moon, and one of 12 hours, which belongs to the Sun. When they rise together the range is large. A week later one rises while the other falls, and the range is small.

## Why the springs come late

The highest tides rarely fall on the day of the full Moon. In most places they come a day or two after, because the oceans take time to answer the forces that move them.[@pugh-1987]

<!--pmd
id: "gauge"
title: "Measuring a tide"
parent: "what"
updated: {"date":"2026-12-29"}
-->
# Measuring a tide

The simplest instrument is a painted board, the *tide staff*, read by eye. It has one fault: waves. A *stilling well* cures it. The water enters a vertical pipe through a small hole, so the level inside follows the tide and ignores the waves. A float in the pipe can then draw the tide by itself.

## From the float to the satellite

1. A person reads a staff, once an hour.
2. A float in a well moves a pen on a paper drum.
3. A radar or a pressure sensor sends a figure every minute.
4. A satellite measures the height of the open sea by timing the echo of a radar pulse.

The oldest written series are long enough to show more than tides: they show the slow rise of the sea itself.

<!--pmd
id: "why"
title: "Why the sea moves"
parent: "home"
updated: {"date":"2026-12-29"}
-->
# Why the sea moves

Sailors knew for centuries that the tide followed the Moon. Newton was the first to say why: the Moon pulls the near side of the Earth more strongly than its centre, and its centre more strongly than its far side.[@newton-1687] It is this *difference* that makes a tide, not the pull itself.

<!--pmd
id: "pull"
title: "A difference of pull"
parent: "why"
updated: {"date":"2026-12-29"}
-->
# A difference of pull

## The formula

Gravity weakens with the square of the distance. Its difference across the Earth weakens faster, with the cube:

:::equation {#tidal}
$$
a \approx \frac{2\,G\,M\,r}{d^3}
$$
:::

Here $M$ is the mass of the body that pulls, $d$ its distance, $r$ the radius of the Earth and $G$ the constant of gravitation.

## The Moon against the Sun

:::table The two bodies that raise tides, and what the formula gives for each {#bodies}
| | Mass (kg) | Distance (km) | $a$ (m/s²) |
| --- | ---: | ---: | ---: |
| Moon | $7.34 \times 10^{22}$ | 384,400 | $1.1 \times 10^{-6}$ |
| Sun | $1.99 \times 10^{30}$ | 149,600,000 | $0.5 \times 10^{-6}$ |
:::

The Sun is some 27 million times heavier, but 390 times farther away. The cube of the distance wins: by [](#tidal), the Sun's share is a little under half of the Moon's, as [](#bodies) shows. When both pull along one line, they make the springs of [](#/springs#month).

> [!NOTE] A millionth
> Both accelerations are tiny. The tide does not lift the water; it slides it sideways, over a whole ocean and for hours, until it piles up.

<!--pmd
id: "bulges"
title: "Two bulges"
parent: "why"
updated: {"date":"2026-12-29"}
-->
# Two bulges

:::figure The Moon stretches the sea toward it and away from it; not to scale {#bulge}
![A globe with a bulge of water on the side of the Moon and another on the far side](assets/bulges.svg)
:::

The side near the Moon is pulled more than the centre, so its water runs ahead. The far side is pulled less, so its water stays behind. The result is a bulge on each side, as in [](#bulge), and a point on the turning Earth passes both in a day.

## Fifty minutes later each day

While the Earth turns once, the Moon moves on in its orbit, in the same direction. The Earth needs about 50 minutes more to catch up with it, and so a high water comes back after 12 hours and 25 minutes, not 12 hours.

## What the drawing leaves out

The drawing supposes an ocean without continents, deep enough for the bulge to keep up with the Moon. The real one is neither. Laplace replaced the still bulges with moving waves, turned by the rotation of the Earth and bounced back by the coasts, and every later theory follows him.[@cartwright-1999]

<!--pmd
id: "basins"
title: "Basins that resonate"
parent: "why"
updated: {"date":"2026-12-29"}
-->
# Basins that resonate

Push a child on a swing at the right rhythm and small pushes make a large movement. A bay has a rhythm too: the time a wave takes to run to its head and back. When it is near twelve hours, each tide pushes at the right moment.

## The greatest ranges

:::figure The largest tides at a few places, in metres, rounded {#ranges}
```map
{
  "legend": false,
  "view": [-20, 28, 0.3],
  "layers": [
    { "file": "assets/ranges.csv", "size": { "by": "range_m", "max": 34 }, "color": "#1f6f8b", "opacity": 0.75, "label": "{name}, {range_m} m" }
  ]
}
```
:::

The Bay of Fundy, in Canada, is the best known case: its water swings with a period close to that of the Moon's tide, and the level at its head changes by as much as sixteen metres. The Mediterranean is nearly closed and too small to answer: at Naples the tide is measured in tens of centimetres.

<!--pmd
id: "predict"
title: "Predicting it"
parent: "home"
updated: {"date":"2026-12-29"}
-->
# Predicting it

Weather cannot be forecast for next year. The tide can, to the minute, because the Moon and the Sun keep their appointments. The method is to take the tide of a harbour apart into simple waves, and to run each of them forward.

<!--pmd
id: "constituents"
title: "Constituents"
parent: "predict"
aliases: ["harmonics"]
updated: {"date":"2026-12-29"}
-->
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

George Darwin, a son of Charles, made the method practical and explained it to the public in a book that still reads well.[@darwin-1898]

<!--pmd
id: "machines"
title: "Machines that added waves"
parent: "predict"
updated: {"date":"2026-12-29"}
-->
# Machines that added waves

To add a dozen cosines for every hour of a year takes a clerk months. William Thomson, later Lord Kelvin, had a machine do it. One wire ran over a row of pulleys; each pulley rose and fell with one constituent; the end of the wire moved by the sum, and drew it.

## A century of brass

Machines of this kind made the world's tide tables from the 1870s until computers replaced them in the 1960s.[@cartwright-1999] A curve that took a clerk months took the machine a few hours.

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

<!--pmd
id: "shore"
title: "Life between the marks"
parent: "home"
updated: {"date":"2026-12-29"}
-->
# Life between the marks

The strip between high and low water is drowned and dried twice a day. What lives there sorts itself by how long it can wait for the sea.

:::figure Four belts of a rocky shore, from the splash of the waves to the kelp {#belts}
![A rocky slope crossed by four belts, with the levels of high and low water](assets/shore.svg)
:::

## From top to bottom

:::table The belts of a rocky shore in north-west Europe {#life}
| Belt | Under water | Who lives there |
| --- | --- | --- |
| Splash zone | Almost never | Lichens, rough periwinkles |
| Upper shore | A few hours a day | Barnacles, channelled wrack |
| Middle shore | About half the time | Mussels, limpets, dog whelks |
| Lower shore | Almost always | Serrated wrack, sea stars, kelp at the very edge |
:::

The upper limit of a species is usually set by drying out, and the lower one by its neighbours: by who eats it, and who takes its place.

## Walking there

> [!WARNING]
> Look up the tide before you look for crabs. Go out on the ebb, and turn back before low water.

<!--pmd
id: "colophon"
title: "Colophon"
parent: "home"
updated: {"date":"2026-12-29"}
headingNumbers: "off"
-->
# Colophon

## How it was made

This book is one Markdown file. Nothing in it carries a typed number: the reader counts the chapters, the headings of each, the figures, the tables, the equations and the citations, and links follow when something moves. The headings of this page have no numbers, because it asks for none.

## The figures

The curve of the first chapter is computed. The two drawings are SVG files written by hand. The ranges on the map are rounded from published tables and are there to compare places, not to sail by.

<!--pmd
id: "glossary"
title: "Glossary"
parent: "home"
kind: "glossary"
updated: {"date":"2026-12-29"}
showUpdated: false
-->
# Glossary

## Chart datum

The level from which the depths of a sea chart and the heights of a tide table are measured.

## Constituent

Aliases: constituents

One of the regular waves whose sum is the tide of a place.

## Neap tide

Aliases: neaps, neap tides

The small tides near the quarters of the Moon.

## Range

The height between a low water and the high water next to it.

## Spring tide

Aliases: springs, spring tides

The large tides near the new and the full Moon.

<!--pmd
id: "references"
title: "References"
parent: "home"
kind: "references"
updated: {"date":"2026-12-29"}
showUpdated: false
-->
# References

## newton-1687

<!-- pmd-reference: {"id":"newton-1687","type":"book","title":"Philosophiæ Naturalis Principia Mathematica","author":[{"family":"Newton","given":"Isaac"}],"issued":{"date-parts":[[1687]]},"publisher-place":"London"} -->

Book III explains the tide by the attraction of the Moon and the Sun.

## darwin-1898

<!-- pmd-reference: {"id":"darwin-1898","type":"book","title":"The Tides and Kindred Phenomena in the Solar System","author":[{"family":"Darwin","given":"George Howard"}],"issued":{"date-parts":[[1898]]},"publisher":"John Murray","publisher-place":"London"} -->

Lectures for a general audience.

## pugh-1987

<!-- pmd-reference: {"id":"pugh-1987","type":"book","title":"Tides, Surges and Mean Sea-Level","author":[{"family":"Pugh","given":"David T."}],"issued":{"date-parts":[[1987]]},"publisher":"John Wiley & Sons","publisher-place":"Chichester"} -->

A handbook for engineers and scientists.

## cartwright-1999

<!-- pmd-reference: {"id":"cartwright-1999","type":"book","title":"Tides: A Scientific History","author":[{"family":"Cartwright","given":"David Edgar"}],"issued":{"date-parts":[[1999]]},"publisher":"Cambridge University Press","publisher-place":"Cambridge"} -->

From the first observations to the satellites.

<!--pmd
id: "figures"
title: "Figures, tables and equations"
parent: "home"
kind: "figures"
updated: {"date":"2026-12-29"}
showUpdated: false
-->
# Figures, tables and equations

Each entry leads to its place in the book. The numbers begin with the chapter's own.
