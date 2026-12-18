---
title: Applications of the Baire Category Theorem
short_title: Applications
---

This page is nested under [](../baire.md) in `myst.yml`: it appears below
it in the sidebar, and as a subsection of it in the PDF. Labels from other
pages can be referenced directly, e.g. {prf:ref}`thm-baire`.

## Dimension of Banach spaces

```{prf:proposition} No countable Hamel basis
:label: prop-no-countable-basis

An infinite-dimensional Banach space $X$ has no countable Hamel basis.
```

```{prf:proof}
:class: dropdown

Suppose $\{e_1, e_2, \dots\}$ is a Hamel basis and let
$F_n = \operatorname{span}\{e_1, \dots, e_n\}$. Each $F_n$ is a
finite-dimensional, hence closed, subspace, and $X = \bigcup_n F_n$.
By {prf:ref}`thm-baire` some $F_n$ has non-empty interior. A subspace
with an interior point is the whole space, so $X = F_n$ is
finite-dimensional, a contradiction.
```

### An example

Use `###` for a subsection inside a section, and `####` for one more level.

```{prf:example} Polynomials
:label: ex-polynomials

The space of polynomials has the countable Hamel basis
$\{1, x, x^2, \dots\}$, so by {prf:ref}`prop-no-countable-basis` it is not
complete under **any** norm.
```
