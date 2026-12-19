---
title: A Medida de Lebesgue em ℝ
short_title: Medida de Lebesgue
---

Nosso objetivo será construir uma medida $m$ em $\bR$ que satisfaz as seguintes propriedades:

:::{div}
:class: roman-list

1. $m(I) = b-a$ (comprimento de um intervalo $I = (a,b), (a,b], [a,b)$ ou $[a,b]$) e $m(I) = +\infty$ se $I$ for um intervalo ilimitado;
2. $m(E+y) = m(E)$ (a medida é invariante para translações);
3. $m(\emptyset) = 0$; $m(E) \ge 0$ e $m\left(\bigcup E_k\right) = \sum m(E_k)$ (é de fato uma medida).
:::

Infelizmente tal medida não existe ao considerar $\pset{\bR}$ como domínio. Primeiro construiremos uma $\sigma$-álgebra em que (i), (ii) e (iii) serão satisfeitas.

## Medida Exterior de Lebesgue

Para um intervalo $I$ de $\bR$, definimos seu comprimento $l(I) = b-a$, se $I = (a,b), (a,b], [a,b), [a,b]$, e $l(I) = +\infty$ se $I$ não for limitado.

:::{admonition} Definição 1 — Medida exterior
:label: def-outer-measure
:class: note

Para um conjunto $A \in \pset{\bR}$, definimos sua medida exterior como

```{math}
:enumerated: false

m^*(A) = \inf \left\{ \sum_{k \in \bN} l(I_k) \; ; \; A \subseteq \bigcup_{k \in \bN} I_k \right\}
```

(Podemos restringir para que todos os $I_k$ sejam abertos.)
:::

Segue imediatamente da definição que $m^*(A) \ge 0, \forall A \in \pset{\bR}$, $m^*(\emptyset) = 0$ e que se $A \subseteq B$, então $m^*(A) \le m^*(B)$, uma vez que toda cobertura por intervalos de $B$ também cobrirá $A$.

**Exemplo:** Todo conjunto enumerável possui medida exterior zero. De fato, se $C = \{c_k\}_{k \in \bN}$, dado $\epsilon > 0$ defina

```{math}
:enumerated: false

I_k := \left(c_k - \frac{\epsilon}{2^{k+1}}, c_k + \frac{\epsilon}{2^{k+1}}\right).
```

Assim, $C \subseteq \bigcup_{k \in \bN} I_k$ e $\sum_{k \in \bN} l(I_k) = \sum_{k \in \bN} \frac{\epsilon}{2^k} = \epsilon \implies m^*(C) \le \epsilon$. Como vale para todo $\epsilon > 0$, obtemos $m^*(C) = 0$.

::::{admonition} Proposição 1
:label: prop-outer-measure-interval
:class: important

Para todo intervalo $I$ de $\bR$, $\extmu{I} = l(I)$.

:::{admonition} Demonstração
:class: dropdown

Comecemos com o caso $I = [a,b]$. Dado $\epsilon > 0$, temos que $[a,b] \subset (a-\epsilon, b+\epsilon)$. Assim, $m^*([a,b]) \le b-a+2\epsilon$. Como vale para todo $\epsilon > 0$, temos que $m^*([a,b]) \le b-a$.

Vejamos agora que $m^*([a,b]) \ge b-a$. Para isso, mostraremos que $b-a$ é uma cota inferior, ou seja, $\sum_{k \in \bN} l(I_k) \ge b-a$, em que $\{I_k\}_{k \in \bN}$ é uma cobertura enumerável por intervalos abertos de $[a,b]$, com $[a,b] \subseteq \bigcup_{k \in \bN} I_k$.

Como $[a,b]$ é compacto, existem finitos intervalos destes que cobrem $[a,b]$. Denotaremos por $\{I_k\}_{k=1}^n$.
Como $a \in [a,b]$, $a$ pertence a algum desses intervalos, que denotaremos por $(a_1, b_1)$, com $a_1 < a < b_1$.

Se $b_1 > b$, então $\sum_{k=1}^n l(I_k) \ge b_1 - a_1 > b - a$.
Se $b_1 \le b$, então $b_1 \in [a,b]$ e, portanto, existe um intervalo na coleção que contém $b_1$. Chamaremos de $(a_2, b_2)$, com $a_2 < b_1 < b_2$. Então

```{math}
:enumerated: false

\sum_{k=1}^n l(I_k) \ge (b_1 - a_1) + (b_2 - a_2) = b_2 + (b_1 - a_2) - a_1 > b_2 - a_1.
```

Se $b_2 \le b$, podemos continuar esse processo até encontrar $b_N > b$. Uma vez que temos um número finito de intervalos $\{I_k\}_{k=1}^n$, o processo termina.

Assim, obtemos uma subcoleção $\{(a_j, b_j)\}_{j=1}^N$ de $\{I_k\}$ tal que $a_1 < a$, $a_j < b_{j-1} < b_j$ para $j=2, \dots, N$ e $b_N > b$.
Portanto,

```{math}
:enumerated: false

\sum_{k \in \bN} l(I_k) \ge \sum_{k=1}^n l(I_k) \ge \sum_{j=1}^N l(a_j, b_j) = (b_N - a_N) + \dots + (b_1 - a_1)
```

```{math}
:enumerated: false

= b_N + (b_{N-1} - a_N) + (b_{N-2} - a_{N-1}) + \dots + (b_1 - a_2) - a_1 > b_N - a_1 > b - a.
```

Com isso, $b-a \le m^*([a,b])$.

Se $I$ é um intervalo limitado, dado $\epsilon > 0$, existem intervalos fechados $J_1$ e abertos $J_2$ tais que $J_1 \subseteq I \subseteq J_2$ com $l(I) - \epsilon < l(J_1) \le l(J_2) < l(I) + \epsilon$.
Assim,

```{math}
:enumerated: false

l(I) - \epsilon < l(J_1) = m^*(J_1) \le m^*(I) \le m^*(J_2) = l(J_2) < l(I) + \epsilon.
```

Como vale para todo $\epsilon > 0$, obtemos $m^*(I) = l(I)$.

Por fim, se $I$ é ilimitado, para cada $n \in \bN$, existe um intervalo $J \subseteq I$ com $l(J) = n$. Assim, $m^*(I) \ge m^*(J) = l(J) = n \implies m^*(I) = +\infty = l(I)$.
:::
::::

::::{admonition} Proposição 2
:label: prop-outer-measure-translation
:class: important

A medida exterior $m^*$ é invariante por translações, isto é, $m^*(A+y) = m^*(A)$, em que $A+y = \{a+y \; ; \; a \in A\}$.

:::{admonition} Demonstração
:class: dropdown

Note que $\{I_k\}_{k \in \bN}$ é uma cobertura por intervalos de $A$ se, e somente se, $\{I_k+y\}_{k \in \bN}$ é uma cobertura para $A+y$.
Além disso, $l(I_k) = l(I_k+y)$. Portanto $\sum_{k \in \bN} l(I_k) = \sum_{k \in \bN} l(I_k+y)$. Logo, $m^*(A) = m^*(A+y)$.
:::
::::

::::{admonition} Proposição 3
:label: prop-outer-measure-subadditive
:class: important

A medida exterior é enumeravelmente subaditiva, isto é, se $\{E_k\}_{k \in \bN}$ é qualquer coleção enumerável de conjuntos, então

```{math}
:enumerated: false

m^*\left(\bigcup_{k \in \bN} E_k\right) \le \sum_{k \in \bN} m^*(E_k).
```

:::{admonition} Demonstração
:class: dropdown

Se algum $E_k$ satisfizer $m^*(E_k) = +\infty$, então a desigualdade segue trivialmente. Suponhamos então que $m^*(E_k) < +\infty$, para todo $k \in \bN$.

Dado $\epsilon > 0$, para cada $k \in \bN$, existe uma coleção enumerável de intervalos $\{I_j^k\}_{j \in \bN}$ tais que $E_k \subseteq \bigcup_{j \in \bN} I_j^k$ com

```{math}
:enumerated: false

\sum_{j \in \bN} l(I_j^k) < m^*(E_k) + \frac{\epsilon}{2^k}.
```

Assim, $\{I_j^k\}_{j,k \in \bN}$ é uma coleção enumerável de intervalos. Como $\bigcup_{k \in \bN} E_k \subseteq \bigcup_{k \in \bN} \bigcup_{j \in \bN} I_j^k$, temos

```{math}
:enumerated: false

m^*\left(\bigcup_{k \in \bN} E_k\right) \le \sum_{k \in \bN} \sum_{j \in \bN} l(I_j^k) < \sum_{k \in \bN} \left(m^*(E_k) + \frac{\epsilon}{2^k}\right) = \sum_{k \in \bN} m^*(E_k) + \epsilon.
```

Como vale para todo $\epsilon > 0$, concluímos que $m^*\left(\bigcup_{k \in \bN} E_k\right) \le \sum_{k \in \bN} m^*(E_k)$.

A subaditividade finita segue da proposição anterior ao tomar $E_k = \emptyset$ para $k > n$, obtendo:

```{math}
:enumerated: false

m^*\left(\bigcup_{k=1}^n E_k\right) = m^*\left(\bigcup_{k \in \bN} E_k\right) \le \sum_{k \in \bN} m^*(E_k) = \sum_{k=1}^n m^*(E_k).
```
:::
::::

## Conjuntos Lebesgue Mensuráveis

Embora $m^*$ possua todas essas boas propriedades, ela falha em ser aditiva! Veremos a seguir que existem conjuntos disjuntos $A$ e $B$ tais que $m^*(A \cup B) < m^*(A) + m^*(B)$. Assim, precisaremos restringir o domínio de $m^*$ para conseguirmos a propriedade da aditividade enumerável.

:::{admonition} Definição 2 — Mensurabilidade de Lebesgue (condição de Carathéodory)
:label: def-caratheodory
:class: note

Dizemos que $E \in \pset{\bR}$ é (Lebesgue) mensurável se

```{math}
:enumerated: false

m^*(A) = m^*(A \cap E) + m^*(A \cap E^c), \quad \forall A \in \pset{\bR}
```

(Condição de Carathéodory.)
:::

Note que se $A$ e $B$ forem disjuntos e um deles for mensurável (digamos $A$ mensurável), então

```{math}
:enumerated: false

m^*(A \cup B) = m^*((A \cup B) \cap A) + m^*((A \cup B) \cap A^c) = m^*(A) + m^*(B).
```

Além disso, note que $A = (A \cap E) \cup (A \cap E^c), \forall A \in \pset{\bR}$, e portanto,

```{math}
:enumerated: false

m^*(A) \le m^*(A \cap E) + m^*(A \cap E^c).
```

Assim, para verificar se $E$ é mensurável, basta apenas mostrar que

```{math}
:enumerated: false

m^*(A) \ge m^*(A \cap E) + m^*(A \cap E^c), \quad \forall A \in \pset{\bR}.
```

Como a desigualdade é satisfeita para $m^*(A) = +\infty$, basta se restringir para conjuntos com $m^*(A) < +\infty$.

::::{admonition} Proposição 4
:label: prop-4-empty-whole-measurable
:class: important

Temos que $\emptyset$ e $\bR$ são mensuráveis e se $E$ é mensurável, então $E^c$ é mensurável.

:::{admonition} Demonstração
:class: dropdown

```{math}
:enumerated: false

m^*(A \cap \emptyset) + m^*(A \cap \emptyset^c) = m^*(\emptyset) + m^*(A) = m^*(A), \quad \forall A \in \pset{\bR}.
```

```{math}
:enumerated: false

m^*(A \cap \bR) + m^*(A \cap \bR^c) = m^*(A) + m^*(\emptyset) = m^*(A), \quad \forall A \in \pset{\bR}.
```

Como $(E^c)^c = E$, segue que se $E$ é mensurável, então

```{math}
:enumerated: false

m^*(A \cap E^c) + m^*(A \cap (E^c)^c) = m^*(A \cap E^c) + m^*(A \cap E) = m^*(A), \quad \forall A \in \pset{\bR}.
```
:::
::::

::::{admonition} Proposição 5
:label: prop-5-null-measurable
:class: important

Se $m^*(E) = 0$, então $E$ é mensurável.

:::{admonition} Demonstração
:class: dropdown

Seja $A \in \pset{\bR}$. Como $A \cap E \subseteq E$, então $m^*(A \cap E) \le m^*(E) = 0 \implies m^*(A \cap E) = 0$.
Além disso, $A \cap E^c \subseteq A \implies m^*(A \cap E^c) \le m^*(A)$.
Assim,

```{math}
:enumerated: false

m^*(A \cap E) + m^*(A \cap E^c) \le 0 + m^*(A) = m^*(A).
```

Portanto $E$ é mensurável.
:::
::::

::::{admonition} Proposição 6
:label: prop-6-finite-union-measurable
:class: important

A união finita de conjuntos mensuráveis é mensurável.

:::{admonition} Demonstração
:class: dropdown

Inicialmente, provaremos que se $E_1, E_2$ são mensuráveis, então $E_1 \cup E_2$ é mensurável. Seja $A \in \pset{\bR}$. Então

```{math}
:enumerated: false

m^*(A) = m^*(A \cap E_1) + m^*(A \cap E_1^c) = m^*(A \cap E_1) + m^*([A \cap E_1^c] \cap E_2) + m^*([A \cap E_1^c] \cap E_2^c)
```

Como $(A \cap E_1^c) \cap E_2^c = A \cap (E_1 \cup E_2)^c$ e $(A \cap E_1) \cup (A \cap E_1^c \cap E_2) = A \cap (E_1 \cup E_2)$, temos pela subaditividade que

```{math}
:enumerated: false

m^*(A \cap (E_1 \cup E_2)) + m^*(A \cap (E_1 \cup E_2)^c) \le m^*(A \cap E_1) + m^*(A \cap E_1^c \cap E_2) + m^*(A \cap E_1^c \cap E_2^c) = m^*(A).
```

Portanto $E_1 \cup E_2$ é mensurável. O caso geral segue por indução no número de conjuntos.
:::
::::

::::{admonition} Proposição 7
:label: prop-7-finite-disjoint-additive
:class: important

Seja $A \in \pset{\bR}$ e $\{E_k\}_{k=1}^n$ uma coleção finita de conjuntos disjuntos mensuráveis. Então

```{math}
:enumerated: false

m^*\left(A \cap \left(\bigcup_{k=1}^n E_k\right)\right) = \sum_{k=1}^n m^*(A \cap E_k).
```

Em particular, $m^*\left(\bigcup_{k=1}^n E_k\right) = \sum_{k=1}^n m^*(E_k)$.

:::{admonition} Demonstração
:class: dropdown

Provaremos por indução em $n$. O caso $n=1$ é trivial. Suponhamos a validade para $n-1$ e considere $\{E_k\}_{k=1}^n$ conjuntos disjuntos mensuráveis.
Como eles são disjuntos, $A \cap \left(\bigcup_{k=1}^n E_k\right) \cap E_n = A \cap E_n$ e $A \cap \left(\bigcup_{k=1}^n E_k\right) \cap E_n^c = A \cap \left(\bigcup_{k=1}^{n-1} E_k\right)$.
Assim, como $E_n$ é mensurável, obtemos

```{math}
:enumerated: false

m^*\left(A \cap \left(\bigcup_{k=1}^n E_k\right)\right) = m^*\left(A \cap \left(\bigcup_{k=1}^n E_k\right) \cap E_n\right) + m^*\left(A \cap \left(\bigcup_{k=1}^n E_k\right) \cap E_n^c\right)
```

```{math}
:enumerated: false

= m^*(A \cap E_n) + m^*\left(A \cap \left(\bigcup_{k=1}^{n-1} E_k\right)\right) = m^*(A \cap E_n) + \sum_{k=1}^{n-1} m^*(A \cap E_k) = \sum_{k=1}^n m^*(A \cap E_k).
```

A última igualdade segue pela hipótese de indução.
:::
::::

::::{admonition} Proposição 8
:label: prop-8-countable-union-measurable
:class: important

A união enumerável de conjuntos mensuráveis é mensurável.

:::{admonition} Demonstração
:class: dropdown

Seja $\{B_k\}_{k \in \bN}$ uma coleção enumerável de conjuntos mensuráveis. Pela mesma construção do Lema 1 (sobre disjuntificação de sequências), existe uma coleção enumerável disjunta $\{E_k\}_{k \in \bN}$ mensurável tal que $E_k \subseteq B_k, \forall k \in \bN$ e $\bigcup_{k \in \bN} B_k = \bigcup_{k \in \bN} E_k = E$.

Para cada $n \in \bN$, defina $F_n = \bigcup_{k=1}^n E_k$. Assim, cada $F_n$ é mensurável e $F_n \subseteq E \implies E^c \subseteq F_n^c$.
Assim, para $A \in \pset{\bR}$,

```{math}
:enumerated: false

m^*(A) = m^*(A \cap F_n) + m^*(A \cap F_n^c) \ge m^*(A \cap F_n) + m^*(A \cap E^c).
```

Pela Proposição 7, $m^*(A \cap F_n) = \sum_{k=1}^n m^*(A \cap E_k)$. Assim,

```{math}
:enumerated: false

m^*(A) \ge \sum_{k=1}^n m^*(A \cap E_k) + m^*(A \cap E^c).
```

Como essa desigualdade vale para todo $n \in \bN$, temos que $m^*(A) \ge \sum_{k=1}^{+\infty} m^*(A \cap E_k) + m^*(A \cap E^c)$.
Assim, pela subaditividade enumerável de $m^*$, obtemos

```{math}
:enumerated: false

m^*(A \cap E) + m^*(A \cap E^c) \le \sum_{k \in \bN} m^*(A \cap E_k) + m^*(A \cap E^c) \le m^*(A).
```

Portanto $E$ é mensurável.
:::
::::

**Conclusão:** A coleção $\mcal{M} = \{E \in \pset{\bR} \; ; \; E \text{ é Lebesgue mensurável}\}$ é uma $\sigma$-álgebra.

::::{admonition} Proposição 9
:label: prop-9-intervals-measurable
:class: important

Todo intervalo é mensurável.

:::{admonition} Demonstração
:class: dropdown

Como $\mcal{M}$ é uma $\sigma$-álgebra, basta provar que $(a, +\infty) \in \mcal{M}$, para todo $a \in \bR$.

Seja $A \in \pset{\bR}$. Como $m^*(A) = m^*(A \setminus \{a\})$, podemos supor que $a \notin A$. Mostremos que

```{math}
:enumerated: false

m^*(A \cap (a, +\infty)) + m^*(A \cap (-\infty, a)) \le m^*(A).
```

Seja $\{I_k\}_{k \in \bN}$ uma cobertura por intervalos abertos limitados de $A$. Considere $I_k' = I_k \cap (-\infty, a)$ e $I_k'' = I_k \cap (a, +\infty)$.
Assim, $I_k'$ e $I_k''$ são intervalos e $l(I_k) = l(I_k') + l(I_k'')$.
Note que

```{math}
:enumerated: false

A \cap (-\infty, a) \subseteq \bigcup_{k \in \bN} I_k' \quad \text{e} \quad A \cap (a, +\infty) \subseteq \bigcup_{k \in \bN} I_k''.
```

Assim,

```{math}
:enumerated: false

m^*(A \cap (-\infty, a)) + m^*(A \cap (a, +\infty)) \le \sum_{k \in \bN} l(I_k') + \sum_{k \in \bN} l(I_k'') = \sum_{k \in \bN} l(I_k).
```

Como essa desigualdade é válida para toda cobertura $\{I_k\}$, tomando o ínfimo, obtemos:

```{math}
:enumerated: false

m^*(A \cap (-\infty, a)) + m^*(A \cap (a, +\infty)) \le m^*(A) \implies (a, +\infty) \text{ é mensurável!}
```
:::
::::

**Conclusão:** $\borelR \subseteq \mcal{M}$.
De fato, como $\borelR = \sigg{\{(a, +\infty) \; ; \; a \in \bR\}} \implies \borelR \subseteq \mcal{M}$.
Portanto todo conjunto aberto, fechado, $G_\delta$, e $F_\sigma$ são mensuráveis!

::::{admonition} Proposição 10
:label: prop-10-translation-measurable
:class: important

A translação de conjuntos mensuráveis é mensurável.

:::{admonition} Demonstração
:class: dropdown

Seja $E$ um conjunto mensurável e $y \in \bR$. Assim, para $A \in \pset{\bR}$, temos

```{math}
:enumerated: false

m^*(A) = m^*(A - y) = m^*([A - y] \cap E) + m^*([A - y] \cap E^c)
```

```{math}
:enumerated: false

= m^*([A - y] \cap E + y) + m^*([A - y] \cap E^c + y) = m^*(A \cap [E + y]) + m^*(A \cap [E + y]^c) \implies E + y \text{ é mensurável!}
```
:::
::::

## Medida de Lebesgue

:::{admonition} Definição 3 — Medida de Lebesgue
:label: def-lebesgue-measure
:class: note

A restrição da medida exterior para os conjuntos mensuráveis é chamada de medida de Lebesgue, $m: \mcal{M} \rightarrow \xbR$, $m(E) := m^*(E)$.
:::

::::{admonition} Proposição 11
:label: prop-11-lebesgue-countably-additive
:class: important

A medida de Lebesgue é enumeravelmente aditiva, isto é, se $\{E_k\}_{k \in \bN}$ é uma sequência de conjuntos mensuráveis disjuntos, então $m\left(\bigcup_{k \in \bN} E_k\right) = \sum_{k \in \bN} m(E_k)$.

:::{admonition} Demonstração
:class: dropdown

Da subaditividade enumerável da medida exterior, temos que

```{math}
:enumerated: false

m\left(\bigcup_{k \in \bN} E_k\right) = m^*\left(\bigcup_{k \in \bN} E_k\right) \le \sum_{k \in \bN} m^*(E_k) = \sum_{k \in \bN} m(E_k).
```

Por outro lado, para cada $n \in \bN$ fixado temos que $\bigcup_{k=1}^n E_k \subseteq \bigcup_{k \in \bN} E_k$. Como $\{E_k\}_{k=1}^n$ é uma família finita disjunta, pela Proposição 7 temos que

```{math}
:enumerated: false

m\left(\bigcup_{k=1}^n E_k\right) = m^*\left(\bigcup_{k=1}^n E_k\right) = \sum_{k=1}^n m^*(E_k) = \sum_{k=1}^n m(E_k).
```

Logo,

```{math}
:enumerated: false

\sum_{k=1}^n m(E_k) \le m^*\left(\bigcup_{k \in \bN} E_k\right) = m\left(\bigcup_{k \in \bN} E_k\right), \quad \forall n \in \bN.
```

Desta forma, tomando $n \to +\infty$,

```{math}
:enumerated: false

\sum_{k \in \bN} m(E_k) \le m\left(\bigcup_{k \in \bN} E_k\right).
```

Portanto $m\left(\bigcup_{k \in \bN} E_k\right) = \sum_{k \in \bN} m(E_k)$.
:::
::::

::::{admonition} Proposição 12
:label: prop-12-lebesgue-complete
:class: important

O espaço de medida $\lebesgueM$ é completo.

:::{admonition} Demonstração
:class: dropdown

Seja $A \subseteq E$, com $E \in \mcal{M}$ e $m(E) = 0$. Assim, $m^*(E) = 0$, e como $A \subseteq E$, $m^*(A) \le m^*(E) = 0$. Logo $m^*(A) = 0$ e, pela Proposição 5, concluímos que $A \in \mcal{M}$.
:::
::::

### Aproximação de Conjuntos Mensuráveis

Vimos que se $E$ é mensurável, $m^*(E) < +\infty$ e $E \subseteq A$, então $m^*(A) = m^*(A \cap E) + m^*(A \cap E^c) \implies m^*(A \setminus E) = m^*(A) - m^*(E)$.

::::{admonition} Teorema 1 — Aproximação por abertos e Gδ
:label: thm-approx-open
:class: important

Seja $E \in \pset{\bR}$. São equivalentes:

:::{div}
:class: roman-list

1. $E$ é mensurável;
2. $\forall \epsilon > 0$, existe um aberto $\mcal O$, com $E \subseteq \mcal O$, tal que $m^*(\mcal O \setminus E) < \epsilon$;
3. Existe um conjunto $G_\delta$, $G$, com $E \subseteq G$, tal que $m^*(G \setminus E) = 0$.
:::

:::{admonition} Demonstração
:class: dropdown

$(i) \Rightarrow (ii)$ Seja $E$ um conjunto mensurável. Suponha que $m^*(E) < +\infty$.
Dado $\epsilon > 0$, existe uma coleção enumerável de intervalos abertos $\{I_k\}_{k \in \bN}$ tais que

```{math}
:enumerated: false

E \subseteq \bigcup_{k \in \bN} I_k \quad \text{ e }\quad \sum_{k \in \bN} l(I_k) < m^*(E) + \epsilon.
```

Defina $\mcal O = \bigcup_{k \in \bN} I_k$.
Assim, $\mcal O$ é um conjunto aberto e

```{math}
:enumerated: false

m^*(\mcal O) \le \sum_{k \in \bN} l(I_k) < m^*(E) + \epsilon.
```

Como $m^*(E) < +\infty$, temos $m^*(\mcal O \setminus E) = m^*(\mcal O) - m^*(E) < \epsilon$.

Suponha, agora, que $m^*(E) = +\infty$. Neste caso, podemos escrever $E = \bigcup_{k \in \bN} E_k$, com $E_k$ mensuráveis, disjuntos e $m^*(E_k) < +\infty$.
Do caso anterior, para cada $k \in \bN$ existe um aberto $\mcal O_k$ tal que $E_k \subseteq \mcal O_k$ e $m^*(\mcal O_k \setminus E_k) < \frac{\epsilon}{2^k}$.
Tome $\mcal O = \bigcup_{k \in \bN} \mcal O_k$. Assim, $\mcal O$ é aberto, $E \subseteq \mcal O$, e

```{math}
:enumerated: false

\mcal O \setminus E = \mcal O \cap E^c = \left(\bigcup_k \mcal O_k\right) \cap \left(\bigcup_j E_j\right)^C = \left(\bigcup_k \mcal O_k\right) \cap \left(\bigcap_j E_j^c\right) \subseteq \bigcup_k (\mcal O_k \cap E_k^c) = \bigcup_k (\mcal O_k \setminus E_k).
```

Portanto,

```{math}
:enumerated: false

m^*(\mcal O \setminus E) \le m^*\left(\bigcup_k (\mcal O_k \setminus E_k)\right) \le \sum_k m^*(\mcal O_k \setminus E_k) < \sum_k \frac{\epsilon}{2^k} = \epsilon.
```

$(ii) \Rightarrow (iii)$ Para cada $k \in \bN$, tome um aberto $\mcal O_k$ tal que $E \subseteq \mcal O_k$ e $m^*(\mcal O_k \setminus E) < \frac{1}{k}$.
Defina $G = \bigcap_{k \in \bN} \mcal O_k$. Assim, $G$ é um conjunto $G_\delta$ e $E \subseteq G$. Como $G \setminus E \subseteq \mcal O_k \setminus E$, para todo $k \in \bN$, temos que $m^*(G \setminus E) \le m^*(\mcal O_k \setminus E) < \frac{1}{k}$, para todo $k \in \bN$. Portanto $m^*(G \setminus E) = 0$.

$(iii) \Rightarrow (i)$ Temos que todo $G_\delta$ é mensurável. Além disso, como $m^*(G \setminus E) = 0$, temos que $G \setminus E$ é mensurável. Como $E = G \setminus (G \setminus E) = G \cap (G \setminus E)^c$, concluímos que $E$ é mensurável.
:::
::::

O próximo teorema segue diretamente das leis de De Morgan e do teorema anterior.

::::{admonition} Teorema 2 — Aproximação por fechados e Fσ
:label: thm-approx-closed
:class: important

Seja $E \in \pset{\bR}$. São equivalentes:

:::{div}
:class: roman-list

1. $E$ é mensurável;
2. $\forall \epsilon > 0$, existe um fechado $F$, com $F \subseteq E$, tal que $m^*(E \setminus F) < \epsilon$;
3. Existe um conjunto $F_\sigma$, $H$, com $H \subseteq E$, tal que $m^*(E \setminus H) = 0$.
:::
::::

::::{admonition} Teorema 3 — Aproximação por uniões finitas de intervalos
:label: thm-approx-finite-intervals
:class: important

Seja $E$ um conjunto mensurável com $m(E) < +\infty$. Então, para cada $\epsilon > 0$, existe uma coleção finita de intervalos abertos disjuntos $\{I_k\}_{k=1}^n$ tais que, se $\mcal O = \bigcup_{k=1}^n I_k$, então

```{math}
:enumerated: false

m^*(E \setminus \mcal O) + m^*(\mcal O \setminus E) < \epsilon.
```

:::{admonition} Demonstração
:class: dropdown

Pelos teoremas anteriores, como $E$ é mensurável, existe um aberto $U$ tal que $E \subseteq U$ e $m^*(U \setminus E) < \frac{\epsilon}{2}$.
Como $m^*(U) = m^*(U \cap E) + m^*(U \cap E^c) = m^*(E) + m^*(U \setminus E)$, temos que $m^*(U) < +\infty$.

Já que todo aberto de $\bR$ pode ser escrito como união enumerável disjunta de intervalos abertos, em particular, $U = \bigcup_{k \in \bN} I_k$.
Daqui, para todo $n \in \bN$, temos

```{math}
:enumerated: false

\sum_{k=1}^n l(I_k) = \sum_{k=1}^n m^*(I_k) = m^*\left(\bigcup_{k=1}^n I_k\right) \le m^*(U) < +\infty
```

Portanto, $\sum_{k=1}^{+\infty} l(I_k) < +\infty$. Escolha $N \in \bN$ tal que $\sum_{k=N+1}^{+\infty} l(I_k) < \frac{\epsilon}{2}$ e defina $\mcal O = \bigcup_{k=1}^N I_k$.

Como $\mcal O \setminus E \subseteq U \setminus E$, temos que $m^*(\mcal O \setminus E) \le m^*(U \setminus E) < \frac{\epsilon}{2}$. Por outro lado, como $E \subseteq U$,

```{math}
:enumerated: false

E \setminus \mcal O \subseteq U \setminus \mcal O = \bigcup_{k=N+1}^{+\infty} I_k,
```

e portanto,

```{math}
:enumerated: false

m^*(E \setminus \mcal O) \le m^*\left(\bigcup_{k=N+1}^{+\infty} I_k\right) \le \sum_{k=N+1}^{+\infty} l(I_k) < \frac{\epsilon}{2}.
```

Concluímos então que $m^*(\mcal O \setminus E) + m^*(E \setminus \mcal O) < \epsilon$.
:::
::::

Para $A$ e $B$ conjuntos quaisquer, definimos a diferença simétrica de $A$ e $B$ por

```{math}
:enumerated: false

A \Delta B = (A \setminus B) \cup (B \setminus A).
```

Assim, o teorema anterior pode ser escrito por $m^*(E \Delta \mcal O) < \epsilon$.

### Conjuntos Não-Mensuráveis

Vejamos agora que existem conjuntos que não são mensuráveis. Primeiramente, vejamos alguns resultados técnicos.

::::{admonition} Lema 2
:label: lemma-2-bounded-translations
:class: important

Seja $E$ um conjunto limitado. Suponha que existe um conjunto enumerável limitado $\Lambda$ para o qual a coleção de translações de $E$, $\{E + \lambda\}_{\lambda \in \Lambda}$ seja disjunta. Então $m^*(E) = 0$.

:::{admonition} Demonstração
:class: dropdown

Como a translação de um conjunto mensurável é mensurável, temos que

```{math}
:enumerated: false

m\left(\bigcup_{\lambda \in \Lambda} (E + \lambda)\right) = \sum_{\lambda \in \Lambda} m(E + \lambda).
```

Além disso, como $E$ e $\Lambda$ são limitados, o conjunto $\bigcup_{\lambda \in \Lambda} (E + \lambda)$ é limitado, o que implica o lado esquerdo ser finito.
Por outro lado, como a medida é invariante por translação, $m(E + \lambda) = m(E)$. Assim, o único modo para o lado direito ser finito é tendo $m(E) = 0$.
:::
::::

Seja $E$ um conjunto qualquer em $\bR$. Dizemos que $x, y \in E$ são **racionalmente equivalentes** se $x - y \in \mbb Q$ e escrevemos $x \sim y$.
Facilmente verifica-se que, de fato, é uma relação de equivalência e podemos decompor $E$ como união disjunta das classes de equivalência.
O conjunto de escolha desta relação é um conjunto $C$ que consiste de exatamente um elemento de cada classe de equivalência. A existência de tal conjunto é garantida pelo Axioma da Escolha.

Um conjunto de escolha $C$ possui as seguintes propriedades:

:::{div}
:class: roman-list

1. Se $x, y \in C$ e $x \neq y$, então $x - y \notin \mbb Q$;
2. Para todo $x \in E$, existe $c \in C$ tal que $x = c + q$, com $q \in \mbb Q$.
:::

Desta forma, para todo $\Lambda \subseteq \mbb Q$, temos que $\{C + \lambda\}_{\lambda \in \Lambda}$ é uma coleção disjunta.

::::{admonition} Teorema 4 — Vitali
:label: thm-vitali
:class: important

Todo conjunto $E$ de números reais com medida exterior positiva possui um subconjunto não mensurável.

:::{admonition} Demonstração
:class: dropdown

Podemos supor sem perda de generalidade que $0 < m^*(E) < +\infty$. Seja $C_E$ qualquer conjunto de escolha de $E$. Provaremos que não é mensurável.

Suponha que $C_E$ seja mensurável. Como $E$ é limitado, existe $b > 0$ tal que $E \subseteq [-b, b]$.
Seja $\Lambda_0 = [-2b, 2b] \cap \mbb Q$. Como $\{C_E + \lambda\}_{\lambda \in \Lambda_0}$ são disjuntos, pelo Lema 2 concluímos que $m(C_E) = 0$.
Assim, pela aditividade e invariância por translação da medida, temos que

```{math}
:enumerated: false

m\left(\bigcup_{\lambda \in \Lambda_0} (C_E + \lambda)\right) = \sum_{\lambda \in \Lambda_0} m(C_E + \lambda) = \sum_{\lambda \in \Lambda_0} m(C_E) = 0.
```

Note agora que $E \subseteq \bigcup_{\lambda \in \Lambda_0} (C_E + \lambda)$. Seja $x \in E$, então existe $c \in C_E$ e $q \in \mbb Q$ tal que $x = c + q$. Assim,

```{math}
:enumerated: false

|q| = |x - c| \le |x| + |c| \le 2b \implies q \in [-2b, 2b] \implies q \in \Lambda_0 \implies x \in \bigcup_{\lambda \in \Lambda_0} (C_E + \lambda).
```

Pela monotonicidade de $m^*$, obtemos então que

```{math}
:enumerated: false

m^*(E) \le m^*\left(\bigcup_{\lambda \in \Lambda_0} (C_E + \lambda)\right) = 0,
```

contradizendo o fato que $m^*(E) > 0$. Portanto $C_E$ não é mensurável!
:::
::::

:::{admonition} Corolário 1
:label: cor-1-non-additive-sets
:class: tip

Existem conjuntos disjuntos $A$ e $B$ tais que $m^*(A \cup B) < m^*(A) + m^*(B)$.
:::
