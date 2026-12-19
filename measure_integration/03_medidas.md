---
title: Medidas
short_title: Medidas
---

## Medidas

::::{admonition} Definição 1 — Medida
:label: def-measure
:class: note

Sejam $(X, \mcal{F})$ um espaço mensurável. Dizemos que $\mu: \mcal{F} \rightarrow \xbR$ é uma medida se satisfizer as seguintes condições:

:::{div}
:class: roman-list

1. $\mu(\emptyset) = 0$;
2. $\mu(E) \ge 0$, $\forall E \in \mcal{F}$;
3. Se $\{E_n\}_{n \in \bN}$ é uma coleção enumerável de conjuntos disjuntos em $\mcal{F}$, então

   ```{math}
   :enumerated: false

   \mu\left(\bigcup_{n \in \bN} E_n\right) = \sum_{n=1}^{+\infty} \mu(E_n).
   ```

   (Note que se a série for divergente, assume o valor $+\infty$.)
:::
::::

Dizemos que uma medida é **finita** se $\mu(X) < +\infty$. Dizemos que é **$\sigma$-finita** se existe uma sequência $\{E_n\}_{n \in \bN}$ em $\mcal{F}$ tal que $X = \bigcup_{n \in \bN} E_n$ e $\mu(E_n) < +\infty$.

**Exemplos:**

1. Seja $(X, \mcal{F})$ um espaço mensurável. Definindo $\mu_1 : \mcal{F} \rightarrow \xbR$ por $\mu_1(E) = 0$, $\forall E \in \mcal{F}$, obtemos uma medida finita.

   Definindo $\mu_2 : \mcal{F} \rightarrow \xbR$ por $\mu_2(\emptyset) = 0$ e $\mu_2(E) = +\infty$ se $E \neq \emptyset$, obtemos uma medida não finita e não $\sigma$-finita.

   Fixado $p \in X$, defina $\mu_p : \mcal{F} \rightarrow \xbR$ por $\mu_p(E) = 1$ se $p \in E$, e $\mu_p(E) = 0$ se $p \notin E$. Então $\mu_p$ é uma medida finita, chamada de *medida unitária concentrada em $p$* ou *medida de Dirac*.

2. Considere $(\bN, \pset{\bN})$. Defina $\mu : \pset{\bN} \rightarrow \xbR$ por

   ```{math}
   :enumerated: false

   \mu(E) = \begin{cases} \# E, & \text{se } E \text{ é finito} \\ +\infty, & \text{se } E \text{ é infinito} \end{cases}
   ```

   Então $\mu$ é uma medida, chamada de *medida de contagem* em $\bN$. Note que $\mu$ não é finita, mas é $\sigma$-finita: $\bN = \bigcup_{n \in \bN} \{n\}$, e $\mu(\{n\}) = 1$.

3. Considere $(\bR, \borelR)$. Definiremos nas próximas aulas uma medida $\mu: \borelR \rightarrow \xbR$ em que $\mu((a,b)) = b - a$. Essa medida coincide com o valor da medida de Lebesgue (que também definiremos nas próximas aulas). Essa medida é chamada de *medida de Borel*.

:::{admonition} Definição 2 — Espaço de medida
:label: def-measure-space
:class: note

Chamamos $(X, \mcal{F}, \mu)$ de espaço de medida, em que $(X, \mcal{F})$ é um espaço mensurável e $\mu$ é uma medida.
:::

::::{admonition} Lema 1
:label: lemma-disjointify
:class: important

Seja $(X, \mcal{F})$ um espaço mensurável e $\{A_n\}_{n \in \bN}$ uma sequência em $\mcal{F}$. Então existe uma sequência $\{B_n\}_{n \in \bN}$ em $\mcal{F}$ tal que:

:::{div}
:class: roman-list

1. $B_n \cap B_m = \emptyset$, para $n \neq m$;
2. $B_n \subseteq A_n$, $\forall n \in \bN$;
3. $\bigcup_{n \in \bN} A_n = \bigcup_{n \in \bN} B_n$.
:::

:::{admonition} Demonstração
:class: dropdown

Defina $B_1 := A_1$ e $B_n := A_n \cap \left[ \bigcup_{j=1}^{n-1} A_j \right]^c$ para $n \ge 2$.
Como $\mcal{F}$ é $\sigmaalg$, segue que $B_n \in \mcal{F}, \forall n \in \bN$. Para $n \neq m$, temos por construção que $B_n \cap B_m = \emptyset$, bem como $B_n \subseteq A_n, \forall n \in \bN$.

Vejamos agora que $\bigcup_{n \in \bN} A_n = \bigcup_{n \in \bN} B_n$.

($\subseteq$) Seja $x \in \bigcup_{n \in \bN} A_n$. Assim, existe $n \in \bN$ tal que $x \in A_n$. Tome

```{math}
:enumerated: false

n_0 = \min \{m \in \bN \; ; \; x \in A_m\}.
```

Então $x \in A_{n_0}$ e $x \notin A_j$, para $j=1,\dots,n_0-1$, ou seja, $x \in B_{n_0}$ e, portanto, $x \in \bigcup_{n \in \bN} B_n$.

($\supseteq$) Como $B_n \subseteq A_n, \forall n \in \bN$, temos que $\bigcup_{n \in \bN} B_n \subseteq \bigcup_{n \in \bN} A_n$.
:::
::::

### Propriedades de Medidas

::::{admonition} Proposição 1
:label: prop-measure-properties
:class: important

Seja $(X, \mcal{F}, \mu)$ um espaço de medida.

1) **Aditividade Finita:** Se $\{E_k\}_{k=1}^n$ é uma coleção finita disjunta de conjuntos em $\mcal{F}$, então $\mu\left(\bigcup_{k=1}^n E_k\right) = \sum_{k=1}^n \mu(E_k)$.
2) **Monotonicidade:** Se $A, B \in \mcal{F}$ e $A \subseteq B$, então $\mu(A) \le \mu(B)$.
3) **Excisão:** Se $A, B \in \mcal{F}$ com $A \subseteq B$ e $\mu(A) < +\infty$, então $\mu(B \setminus A) = \mu(B) - \mu(A)$. Em particular, se $\mu(A) = 0$, então $\mu(B \setminus A) = \mu(B)$.
4) **Subaditividade Enumerável:** Se $E \in \mcal{F}$ e $\{E_k\}_{k \in \bN}$ é uma coleção enumerável de conjuntos em $\mcal{F}$ tal que $E \subseteq \bigcup_{k \in \bN} E_k$, então $\mu(E) \le \sum_{k \in \bN} \mu(E_k)$.

:::{admonition} Demonstração
:class: dropdown

**1)** Dada uma sequência disjunta $\{E_k\}$ em $\mcal F$ com $E_k \neq \emptyset$ para finitos $k \in \bN$, reordene a sequência de modo que $E_k = \emptyset$ para $k > n \in \bN$. Dessa forma, $\{E_k\}_{k \in \bN}$ é uma coleção enumerável de conjuntos disjuntos. Como $\mu(\emptyset) = 0$, obtemos:

```{math}
:enumerated: false

\mu\left(\bigcup_{k=1}^n E_k\right) = \mu\left(\bigcup_{k \in \bN} E_k\right) = \sum_{k=1}^{+\infty} \mu(E_k) = \sum_{k=1}^n \mu(E_k).
```

**2)** Sejam $A, B \in \mcal{F}$ com $A \subseteq B$. Assim, $B = A \cup (B \setminus A)$ e $B \setminus A = B \cap A^c \in \mcal{F}$. Pelo item 1,

```{math}
:enumerated: false

\mu(B) = \mu(A \cup (B \setminus A)) = \mu(A) + \mu(B \setminus A) \ge \mu(A),
```

pois $A \cap (B \setminus A) = \emptyset$ e $\mu(B \setminus A) \ge 0$.

**3)** Do item anterior, obtemos $\mu(B) = \mu(A) + \mu(B \setminus A)$. Como $\mu(A) < +\infty$, podemos subtrair $\mu(A)$ e obter $\mu(B \setminus A) = \mu(B) - \mu(A)$. Em particular, se $\mu(A) = 0$, $\mu(B \setminus A) = \mu(B)$.

**4)** Seja $\{E_k\}_{k \in \bN}$ uma coleção enumerável de conjuntos em $\mcal{F}$ tal que $E \subseteq \bigcup_{k \in \bN} E_k$ com $E \in \mcal{F}$. Pelo item 2, $\mu(E) \le \mu\left(\bigcup_{k \in \bN} E_k\right)$. Pelo Lema 1, existe uma sequência $\{B_k\}_{k \in \bN}$ em $\mcal{F}$, disjunta, tais que $B_k \subseteq E_k, \forall k \in \bN$ e $\bigcup_{k \in \bN} B_k = \bigcup_{k \in \bN} E_k$. Portanto,

```{math}
:enumerated: false

\mu(E) \le \mu\left(\bigcup_{k \in \bN} E_k\right) = \mu\left(\bigcup_{k \in \bN} B_k\right) = \sum_{k \in \bN} \mu(B_k) \le \sum_{k \in \bN} \mu(E_k).
```
:::
::::

:::{admonition} Definição 3 — Sequências monótonas de conjuntos
:label: def-monotone-sequence
:class: note

Seja $\{A_k\}_{k \in \bN}$ uma sequência de conjuntos. Dizemos que a sequência é crescente se $A_k \subseteq A_{k+1}, \forall k \in \bN$, e decrescente se $A_k \supseteq A_{k+1}, \forall k \in \bN$.
:::

::::{admonition} Proposição 2 — Continuidade da Medida
:label: prop-measure-continuity
:class: important

Seja $(X, \mcal{F}, \mu)$ um espaço de medida.

:::{div}
:class: alpha-list

1. Se $\{E_k\}_{k \in \bN}$ é uma sequência crescente em $\mcal{F}$, então $\mu\left(\bigcup_{k \in \bN} E_k\right) = \lim_{k \to \infty} \mu(E_k)$.
2. Se $\{F_k\}_{k \in \bN}$ é uma sequência decrescente em $\mcal{F}$ com $\mu(F_1) < +\infty$, então $\mu\left(\bigcap_{k \in \bN} F_k\right) = \lim_{k \to \infty} \mu(F_k)$.
:::

:::{admonition} Demonstração
:class: dropdown

**a)** Se para algum $n \in \bN$ tivermos $\mu(E_n) = +\infty$, a igualdade já é satisfeita. Suponha então que $\mu(E_n) < +\infty, \forall n \in \bN$. Considere a sequência $\{A_k\}_{k \in \bN}$ dada por $A_1 = E_1$ e $A_k = E_k \setminus E_{k-1}$ para $k \ge 2$. Note que $A_k \cap A_m = \emptyset$ se $k \neq m$, e que $\bigcup_{k=1}^n A_k = E_n, \forall n \in \bN$, logo $\bigcup_{k \in \bN} A_k = \bigcup_{k \in \bN} E_k$. Portanto, pelas propriedades de medida, obtemos:

```{math}
:enumerated: false

\mu\left(\bigcup_{k \in \bN} E_k\right) = \mu\left(\bigcup_{k \in \bN} A_k\right) = \sum_{k=1}^{+\infty} \mu(A_k) = \lim_{n \to \infty} \sum_{k=1}^n \mu(A_k) = \lim_{n \to \infty} \mu\left(\bigcup_{k=1}^n A_k\right) = \lim_{n \to \infty} \mu(E_n).
```

**b)** Seja $\{F_k\}_{k \in \bN}$ uma sequência decrescente em $\mcal{F}$ com $\mu(F_1) < +\infty$. Defina $E_n := F_1 \setminus F_n, \forall n \in \bN$. Note que $\{E_n\}_{n \in \bN}$ é uma sequência crescente em $\mcal{F}$ (pois $F_{n+1} \subseteq F_n \implies F_1 \setminus F_n \subseteq F_1 \setminus F_{n+1} \implies E_n \subseteq E_{n+1}$).
Pelo item anterior e por excisão ($\mu(F_1) < +\infty$):

```{math}
:enumerated: false

\mu\left(\bigcup_{k \in \bN} E_k\right) = \lim_{k \to \infty} \mu(E_k) = \lim_{k \to \infty} \mu(F_1 \setminus F_k) = \lim_{k \to \infty} [\mu(F_1) - \mu(F_k)] = \mu(F_1) - \lim_{k \to \infty} \mu(F_k).
```

Por outro lado,

```{math}
:enumerated: false

\bigcup_{k \in \bN} E_k = \bigcup_{k \in \bN} (F_1 \setminus F_k) = \bigcup_{k \in \bN} (F_1 \cap F_k^c) = F_1 \cap \left(\bigcup_{k \in \bN} F_k^c\right) = F_1 \cap \left(\bigcap_{k \in \bN} F_k\right)^c = F_1 \setminus \bigcap_{k \in \bN} F_k.
```

Assim, por excisão:

```{math}
:enumerated: false

\mu\left(\bigcup_{k \in \bN} E_k\right) = \mu\left(F_1 \setminus \bigcap_{k \in \bN} F_k\right) = \mu(F_1) - \mu\left(\bigcap_{k \in \bN} F_k\right).
```

Combinando as duas igualdades e usando novamente que $\mu(F_1) < +\infty$, segue a igualdade que queríamos.
:::
::::

:::{admonition} Definição 4 — Propriedades válidas em quase-μ todo ponto (μ-q.t.p.)
:label: def-qtp
:class: note

Dizemos que uma propriedade $P$ vale em quase-$\mu$ todo ponto num espaço de medida $(X, \mcal{F}, \mu)$ se existe um conjunto $N \in \mcal{F}$ com $\mu(N) = 0$, tal que a propriedade $P$ é válida em $X \setminus N$.
:::

Por exemplo, dizemos que $f, g: X \to \xbR$ são **iguais em quase todo ponto** se existe $N \in \mcal{F}$ com $\mu(N) = 0$ tal que $f(x) = g(x), \forall x \in X \setminus N$. Neste caso, escrevemos $f = g$, $\mu$-q.t.p.

Dizemos que $f_n$ **converge para $f$ pontualmente em quase todo ponto** se existe $N \in \mcal{F}$ com $\mu(N) = 0$ tal que $f_n(x) \to f(x), \forall x \in X \setminus N$. Neste caso, escrevemos $f_n \to f$ q.t.p.

:::{admonition} Definição 5 — Espaços de medida completos
:label: def-complete-measure-space
:class: note

Dizemos que um espaço de medida $(X, \mcal{F}, \mu)$ é completo se todo subconjunto de um conjunto mensurável de medida nula é mensurável, isto é:

```{math}
:enumerated: false

A \subseteq E, \; E \in \mcal{F} \; \text{e} \; \mu(E) = 0 \implies A \in \mcal{F}.
```

Note que neste caso, $\mu(A) = 0$.
:::

::::{admonition} Proposição 3
:label: prop-complete-ae-measurable
:class: important

Seja $(X, \mcal{F}, \mu)$ um espaço de medida completo e $f, g: X \to \xbR$ funções. Se $f$ é mensurável e $f=g$ $\mu$-q.t.p., então $g$ é mensurável.

:::{admonition} Demonstração
:class: dropdown

Suponha que $f$ é mensurável e $f=g$ $\mu$-q.t.p., ou seja, existe $N \in \mcal{F}$ tal que $\mu(N) = 0$ e $f(x) = g(x), \forall x \in N^c$.
Defina $A = \set{x \in X \st f(x) \neq g(x)}$. Temos que $A \subseteq N$. Como $(X, \mcal{F}, \mu)$ é completo, $A \in \mcal{F}$ e $\mu(A) = 0$.

Dado $\alpha \in \bR$, o conjunto $B_\alpha = \set{x \in A \st g(x) > \alpha}$ satisfaz $B_\alpha \subseteq A$, e, novamente pela completude do espaço, $B_\alpha \in \mcal{F}$ e $\mu(B_\alpha) = 0$.

Como $f$ é mensurável, o conjunto $\set{x \in X \st f(x) > \alpha} \in \mcal{F}$. Portanto,

```{math}
:enumerated: false

\set{x \in X \st g(x) > \alpha} = \set{x \in A \st g(x) > \alpha} \cup \set{x \in A^c \st g(x) > \alpha} = B_\alpha \cup \set{x \in A^c \st f(x) > \alpha} \in \mcal{F}.
```

Assim, $g$ é mensurável.

A segunda parte da proposição segue do fato que para $E \in \mcal{F}$, vale:

```{math}
:enumerated: false

\set{x \in E \st f(x) > \alpha} = \set{x \in X \st f(x) > \alpha} \cap E.
```

Com isso, temos o que queríamos.
:::
::::
