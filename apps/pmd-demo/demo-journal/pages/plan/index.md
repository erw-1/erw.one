---
title: "Le plan du jardin"
url: "https://erw.one/apps/pmd-demo/demo-journal/pages/plan/"
updated: "2026-12-28"
lang: "fr"
---

# Le plan du jardin

![Douze carrés de culture autour d'une allée, une citerne en haut à droite et un pommier en bas à gauche](../../assets/plan.svg)

## La rotation

Une famille ne revient au même endroit qu'après trois ans.

```mermaid
flowchart LR
  A[Légumineuses] --> B[Feuilles] --> C[Fruits] --> D[Racines] --> A
```

| Année | Carrés 1 à 3 | Carrés 4 à 6 | Carrés 7 à 9 | Carrés 10 à 12 |
| --- | --- | --- | --- | --- |
| 2025 | Fruits | Racines | Légumineuses | Feuilles |
| 2026 | Racines | Légumineuses | Feuilles | Fruits |
| 2027 | Légumineuses | Feuilles | Fruits | Racines |

## Le calendrier des semis

```mermaid
gantt
  dateFormat YYYY-MM-DD
  axisFormat %d/%m
  section À l'abri
  Tomates, piments      :2026-02-07, 98d
  section Dehors
  Fèves, petits pois    :2026-03-01, 45d
  Carottes, radis       :2026-03-21, 70d
  Pommes de terre       :2026-04-04, 155d
  Haricots              :2026-05-16, 60d
  Épinards, mâche       :2026-09-13, 90d
```
