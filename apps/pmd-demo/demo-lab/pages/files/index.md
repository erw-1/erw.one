---
title: "Files of the project"
url: "https://erw.one/apps/pmd-demo/demo-lab/pages/files/"
updated: "2026-12-29"
lang: "en"
---

# Files of the project

`FileAttachment` reads a file whatever its form.

## A workbook

```js run echo
const book = await FileAttachment("assets/sky.xlsx").xlsx();
display(book.sheetNames);
display(Inputs.table(book.sheet("Moons", {headers: true}), {rows: 6, select: false}));
```

## An archive

```js run echo
const archive = await FileAttachment("assets/sky.zip").zip();
display(archive.filenames);
display(await archive.file("about.txt").text());
```

## XML

```js run echo
const sky2 = await FileAttachment("assets/sky.xml").xml();
display([...sky2.querySelectorAll("planet")].map(p => p.getAttribute("name")).join(", "));
```

## The same files, shown without code

:::spoiler Three text files

![The planets, as XML](../../assets/sky.xml)

![The telescope, as TOML](../../assets/lab.toml)

![The telescope, as INI](../../assets/lab.ini)

:::

![The workbook, to download](../../assets/sky.xlsx) ![The archive, to download](../../assets/sky.zip)
