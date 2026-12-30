---
title: "Récoltes"
url: "https://erw.one/apps/pmd-demo/demo-journal/pages/recoltes/"
updated: "2026-12-28"
lang: "fr"
---

# Récoltes

Tout ce qui est passé par la balance de la cuisine en 2026.

```chart
{
  "title": "Récolte de l'année, en kilos",
  "data": "assets/recoltes.csv",
  "mark": "bar",
  "x": { "field": "mois", "label": "Mois" },
  "y": { "field": "kilos", "label": "Kilos" },
  "color": "famille",
  "stack": true
}
```

[assets/recoltes.csv](../../assets/recoltes.csv)

## La pluie et la citerne

```chart
{
  "title": "Pluie recueillie, en millimètres",
  "data": "assets/pluie.csv",
  "mark": "area",
  "x": { "field": "mois", "label": "Mois" },
  "y": { "field": "mm", "label": "Pluie (mm)" }
}
```

[assets/pluie.csv](../../assets/pluie.csv)

## Le détail

![Les récoltes, mois par mois](../../assets/recoltes.csv)
