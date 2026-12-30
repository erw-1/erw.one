<!--pmd
id: "home"
title: "The Marmot Hut"
kind: "home"
updated: {"date":"2026-12-30"}
showUpdated: false
description: "A mountain hut with 38 beds, 2,310 m up, and its website in three languages."
-->
# The Marmot Hut

Thirty-eight beds on a ledge at 2,310 m, open from {{season}}. The path ends at the door, and so does the phone signal.

> [!TIP]
> These pages are written in English, French and German. The button in the top bar changes the language and keeps you on the page you are reading.

{{pages parent="home" view="cards"}}

## Before you come

- Book: the hut is full on most Saturdays. See [how to book](#/prices#booking).
- Read [[weather]] on the morning you leave.
- Do not miss [the last bus](#/getting_there#last-bus).

What to look at in this demo is on [its own page](#/look).

<!--pmd
id: "getting_there"
title: "Getting there"
parent: "home"
tags: ["walking"]
updated: {"date":"2026-12-30","note":"New bus times"}
description: "Three hours on foot from Saint-Orin, and when the last bus leaves."
-->
# Getting there

The hut is three hours on foot from Saint-Orin, at 1,140 m. There is no road and no lift.

:::figure The sign at the end of the village {#sign}
![A yellow trail sign: Marmot Hut, 3 h. Orse Lake, 1 h 15.](assets/sign-en.svg)
:::

## The path

```chart
{
  "title": "Height along the path",
  "mark": "area",
  "height": 220,
  "x": { "field": "km", "label": "Distance (km)" },
  "y": { "field": "m", "label": "Height (m)" },
  "rows": [
    { "km": 0, "m": 1140 },
    { "km": 1.5, "m": 1320 },
    { "km": 3, "m": 1610 },
    { "km": 4.2, "m": 1650 },
    { "km": 5.5, "m": 1930 },
    { "km": 7, "m": 2180 },
    { "km": 7.8, "m": 2310 }
  ]
}
```

1. **Forest**, one hour. Wide and in the shade.
2. **Orse Lake**, a quarter of an hour on the flat. The last water before the hut.
3. **Scree**, an hour and a half. Follow each cairn, even when a shorter way looks good.

## Last bus

:::table Buses between the station and Saint-Orin {#buses}
| From the station | From Saint-Orin |
| ---: | ---: |
| 8:10 | 9:05 |
| 12:40 | 13:35 |
| 17:15 | 18:10 |
:::

The 18:10 is the last one down. Leave the hut before 15:30 to catch it.

<!--pmd
id: "stay"
title: "Staying"
parent: "home"
kind: "folder"
-->

<!--pmd
id: "night"
title: "A night at the hut"
parent: "stay"
tags: ["hut"]
updated: {"date":"2026-12-30"}
description: "Dinner at seven, lights out at ten, and who gets up at four."
-->
# A night at the hut

:::table The hut's day {#day}
| Time | What happens |
| --- | --- |
| 15:00 | Each dormitory opens |
| 19:00 | Dinner, everyone together |
| 22:00 | Lights out |
| 4:00 | Breakfast for the climbers |
| 7:00 | Breakfast for everyone else |
:::

## What to bring

- [ ] A sleeping bag liner: blankets are there, sheets are not
- [ ] A headlamp
- [ ] Earplugs
- [ ] Cash, in case the network is down

> [!NOTE]
> Boots stay in the entrance. Slippers are lent, in every size but yours.

## Water

The spring gives less in September. Showers stop then, and drinking water never does.

<!--pmd
id: "prices"
title: "Beds and prices"
parent: "stay"
tags: ["hut"]
updated: {"date":"2026-12-30","note":"Cards are accepted"}
description: "What a night costs, how to book and how to pay."
-->
# Beds and prices

:::table Prices for one night {#rates}
| | Bed | Half board |
| --- | ---: | ---: |
| Adults | €24.50 | €52.00 |
| Under 18 | €16.00 | €41.50 |
| Under 6 | free | €12.00 |
:::

## Booking

Call {{phone}}, or write to [the hut](mailto:hut@example.com). A bed is kept until 18:00.

## Cancelling

Free until the day before. After that, the dinner is cooked: half board is due.

## Paying

By card, since this summer, or in cash. The nearest cash machine is three hours away.

<!--pmd
id: "weather"
title: "Weather on the ridge"
parent: "home"
tags: ["walking","safety"]
updated: {"date":"2026-12-30"}
description: "When to leave, when to turn back, and who to call."
-->
# Weather on the ridge

In summer the storms come in the afternoon. Be at the hut by 14:00.

## Turn back when

- the ridge is in cloud and you cannot see the next cairn;
- you hear thunder, however far;
- one of you wants to.

## If something happens

Call **112**. Say where you are first: the call may not last. The hut's own number is {{phone}}.

<!--pmd
id: "words"
title: "Words of the mountain"
parent: "home"
kind: "glossary"
updated: {"date":"2026-12-30"}
showUpdated: false
description: "The few words these pages use that a first visit may not know."
-->
# Words of the mountain

## Cairn

A pile of stones that marks the way where there is no path to see.

## Dormitory

A room with one long row of beds. Here, 12 to 14 people.

## Half board

The night, dinner and breakfast.

## Scree

A slope of loose stones, fallen from the wall above.

<!--pmd
id: "look"
title: "What to look at"
parent: "home"
updated: {"date":"2026-12-30"}
showUpdated: false
description: "What a project in several languages does, and the page that shows it."
-->
# What to look at

One project, one tree of pages, three languages: English, all of it in French, but for one page, and three pages in German.

| Do this | What happens |
| --- | --- |
| Press the language button on [[getting_there]] | The page, the tree, the title, the header link, the footer and the numbers' format change together. You stay at the same heading |
| Look at [the sign](#/getting_there#sign) in each language | A picture with words has a file for each |
| Open [[weather]] in French | It is not translated yet: the original is shown, and a line says so |
| Change to German | The reader has no words of its own in German: its buttons are in English, the project's words in German |
| Search for "marche" in French | The search reads the language on the screen. The tag is `walking` in every language, and has a name in each |
| Copy the address of a page | It says the language: `fr/pages/prices/` on a site, `#/fr/prices` elsewhere |
| Point at a cairn on [[weather]] | The glossary is a page like the others, translated with its terms |

## In the editor

Open this project in the [portable.md editor](https://editor.portable.md/):

- `EN`, `FR` and `DE` are above the tree. In German, four pages and a folder are dimmed: not translated.
- In French, **Beds and prices** has an orange dot. Its original has changed since: it says that cards are accepted.
- **Issues** has a line for each of these.

The texts are in one file for each language: `portable.md`, `portable.fr.md` and `portable.de.md`.
