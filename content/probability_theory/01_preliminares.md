---
title: Preliminares
---

## Espaços de Probabilidade

:::{definicao} 1.1 (Espaço de probabilidade)
:label: def-probability-space

Um **espaço de probabilidade** é uma tripla $(\Omega, \mcal F, P)$ em que:

1. $\Omega$ é um conjunto de **resultados** (ou **amostras**);
2. $\mcal F$ é uma $\sigma$-álgebra de subconjuntos de $\Omega$, cujos elementos chamamos de **eventos**;
3. $P: \mcal F \rightarrow [0,1]$ é uma medida que atribui uma probabilidade a cada evento, com $P(\Omega) = 1$.
:::

Ou seja, um espaço de probabilidade nada mais é do que um espaço de medida $(\Omega, \mcal F, P)$ em que a medida $P$ é finita e normalizada para valer $1$ no espaço todo.
