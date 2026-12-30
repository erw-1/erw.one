---
title: "Math"
url: "https://erw.one/apps/pmd-demo/demo/pages/math/"
updated: "2026-12-29"
lang: "en"
---

# Math

KaTeX formulas, inline and display, with prices left alone.

## Inline

The mass–energy relation $E=mc^2$ stays in the sentence, and so does a braced number ${2+3}$. Prices such as $5 to $10 remain text.

## Display

:::equation {#quadratic}
$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$
:::

$$
\begin{aligned}
f(x) &= x^2 + 1 \\
f'(x) &= 2x \\
\int_0^1 f(x)\,dx &= \tfrac{4}{3}
\end{aligned}
$$

## Matrices, sums and cases

$$
A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \qquad
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}
$$

$$
|x| = \begin{cases} x & \text{if } x \ge 0 \\ -x & \text{otherwise} \end{cases}
$$

## A number, colors and a box

$$
\textcolor{#e8833a}{T^2} = \frac{4\pi^2}{GM}\,a^3 \tag{Kepler}
$$

$$
\boxed{e^{i\pi} + 1 = 0} \qquad \underbrace{1 + 2 + \cdots + n}_{n\ \text{terms}} = \frac{n(n+1)}{2}
$$

## A formula wider than the page

It scrolls by itself, and the page stays where it is.

$$
\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \frac{x^8}{8!} - \frac{x^{10}}{10!} + \frac{x^{12}}{12!} - \frac{x^{14}}{14!} + \frac{x^{16}}{16!} - \frac{x^{18}}{18!} + \frac{x^{20}}{20!} - \frac{x^{22}}{22!} + \frac{x^{24}}{24!} - \frac{x^{26}}{26!} + \cdots
$$

## In a table, and in a heading: $a^2 + b^2$

| Shape | Area |
| --- | --- |
| Disc | $\pi r^2$ |
| Triangle | $\frac{1}{2}bh$ |

## Sets and symbols

$\mathbb{R} \subset \mathbb{C}$, $\forall \epsilon > 0\ \exists \delta > 0$, $\binom{n}{k}$, $\sqrt[3]{27} = 3$, $\vec{v} \cdot \vec{w}$.

## Math stays out of code

Inside code `$not math$` is literal, and so is a fence:

```text
$$ not math $$
```
