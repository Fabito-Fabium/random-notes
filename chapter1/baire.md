---
title: The Baire Category Theorem
short_title: Baire Category
---

This page is a template showing the MyST features used for math notes.
Inline math uses dollar signs, e.g. $E \subset X$, and macros defined in
`myst.yml` such as $\R^d$ and $\norm{x}$ work everywhere. Citations come from
`references.bib`: {cite:p}`tao2009`.

## Numbered equations

Display math with a label can be referenced later:

```{math}
:label: eq-density
\lim_{r \to 0} \frac{\mu(E \cap B(x,r))}{\mu(B(x,r))} = 1
```

Equation {eq}`eq-density` holds for almost every $x \in E$.
A shorter form uses `$$ ... $$ (label)`:

$$
\mu\Big(\bigcup_{n} E_n\Big) \le \sum_n \mu(E_n)
$$ (eq-subadditivity)

## Definitions

```{prf:definition} Nowhere dense
:label: def-nowhere-dense

A set $E$ in a topological space $X$ is *nowhere dense* if its closure has
empty interior, i.e. $\operatorname{int}(\overline{E}) = \emptyset$.
```

```{prf:definition} Meagre (first category)
:label: def-meagre

A set is *meagre* if it is a countable union of nowhere dense sets
({prf:ref}`def-nowhere-dense`).
```

## Theorems and proofs

Write proofs in a `prf:proof` block. With `:class: dropdown` the proof is
collapsible on the website, and it is printed in full (ending with ∎) in the
PDF.

```{prf:theorem} Baire Category Theorem
:label: thm-baire

Let $(X, d)$ be a non-empty complete metric space. If
$X = \bigcup_{n=1}^\infty E_n$ with each $E_n$ closed, then at least one
$E_n$ has non-empty interior.
```

```{prf:proof}
:class: dropdown

Suppose every $E_n$ has empty interior. Build a nested sequence of closed
balls $\overline{B}(x_n, r_n)$ with $r_n \to 0$ avoiding $E_1, \dots, E_n$.
The centres form a Cauchy sequence, whose limit lies in no $E_n$, a
contradiction.
```

Without the class, the proof is always shown:

```{prf:corollary} A complete metric space is not meagre
:label: cor-not-meagre

A non-empty complete metric space is not meagre ({prf:ref}`def-meagre`).
```

```{prf:proof}
Apply {prf:ref}`thm-baire` to the closures of the nowhere dense sets.
```

```{prf:example} The rationals are meagre
:label: ex-rationals

$\Q = \bigcup_{q \in \Q} \{q\}$ is a countable union of singletons, each
nowhere dense in $\R$.
```

```{prf:remark}
Other kinds that also work in the PDF: `lemma`, `proposition`,
`conjecture`, `axiom`, `observation`.
```

## Exercises

Exercises use admonitions, which appear in both the website and the PDF
(MyST's `exercise`/`solution` directives are left out of the PDF).

:::{admonition} Exercise
Show that the irrationals are **not** meagre in $\R$.
:::

:::{admonition} Solution
:class: dropdown

If both $\Q$ and $\R \setminus \Q$ were meagre, so would be $\R$,
contradicting {prf:ref}`cor-not-meagre`.
:::

## Figures

```{figure} ../_static/img/example.svg
:label: fig-example
:alt: A placeholder figure.
:width: 60%

A placeholder figure. Refer to it as [](#fig-example).
```

## Admonitions

:::{note}
Admonitions: `note`, `tip`, `important`, `warning`, `caution`, `danger`,
`seealso`. Add `:class: dropdown` to collapse one.
:::
