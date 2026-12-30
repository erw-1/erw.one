---
title: "Transclusion"
url: "https://erw.one/apps/pmd-demo/demo/pages/transclusion/"
updated: "2026-12-29"
lang: "en"
---

# Transclusion

Write once, include elsewhere. The block below lives on another page and is shown here with its source named.

> **From [A reusable source](../../pages/transclusion_source/index.md#a-reusable-block)**
>
> :::info
> Keep the original observation, label your interpretation, and link the evidence.
> :::

A whole page can be included too, named by its ID or by its title. This one includes another in its turn:

> **From [A reusable source](../../pages/transclusion_source/index.md)**
>
> ## A reusable block
> 
> :::info
> Keep the original observation, label your interpretation, and link the evidence.
> :::
> 
> ## A section not included by name
> 
> The page that includes only the block above leaves this sentence behind.
> 
> ## A section that includes another
> 
> > **From [Per-page options](../../pages/page_options/index.md#a-header-as-source)**
> >
> > ````md
> > <!--pmd
> > id: "example"
> > title: "An example page"
> > parent: "home"
> > tags: ["gallery","visual"]
> > updated: {"date":"2026-10-05","note":"Added the example"}
> > -->
> > # An example page
> > ````
>
