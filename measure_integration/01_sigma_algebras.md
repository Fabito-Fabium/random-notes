---
title: σ-álgebras e Funções Mensuráveis
short_title: σ-álgebras e Funções Mensuráveis
---

## σ-álgebras

:::{admonition} Definição 1 — σ-álgebra
:label: def-sigma-algebra
:class: note

Seja $X$ um conjunto e $\mcal F$ uma família de subconjuntos de $X$. Dizemos que $\mcal F$
é uma $\sigma$-álgebra se satisfizer as seguintes condições:

1. $\emptyset \in \mcal F$ e $X \in \mcal F$;
2. (cond-sigma-algebra-2)=
   Se $A \in \mcal F$, então $A^C \coloneq X\setminus A \in \mcal F$;
3. (cond-sigma-algebra-3)=
   Se $\{A_n\}$ é uma sequência de subconjuntos de $X$ com $A_n \in \mcal F$,
   $\forall n \in \mbb N$, então $\bigcup\limits_{n \in \mbb N} A_n \in \mcal F$.
:::

Chamamos de *Espaço Mensurável* o par $(X,\mcal F)$.
As condições [2](#cond-sigma-algebra-2) e [3](#cond-sigma-algebra-3) implicam que toda $\sigma$-álgebra também é fechada para interseções
enumeráveis.

De fato, seja $\{A_n\}$ uma sequência de conjuntos com $A_n \in \mcal F$,
$\forall n \in \mbb N$. Vejamos que $\bigcap A_n \in \mcal F$.
Por [2](#cond-sigma-algebra-2), temos que $A_n^C \in \mcal F$, $\forall n \in \mbb N$ e, por [3](#cond-sigma-algebra-3),
obtemos que $\bigcup_{n \in \mbb N} A_n^C \in \mcal F$. Agora novamente por [2](#cond-sigma-algebra-2),
concluímos que:

```{math}
:enumerated: false

\left(\bigcup\limits_{n \in \mbb N} A_n^C\right)^C = \bigcap_{n \in \mbb N} A_n \in \mcal F.
```

**Exemplos de $\sigma$-álgebra:**

1. $\mcal F= \{\emptyset, X\}$;
2. $\mcal F = \mcal P(X) = \{A \; ; \; A\subseteq X\}$;
3. Dado $A \subseteq X$, $\mcal F = \{\emptyset, A, A^C, X\}$ é uma
   $\sigma$-álgebra;
4. Suponha $X$ não-enumerável e seja $\mcal F = \set{A \subseteq X \st A \text{ é
   enumerável ou } A^C \text{ é enumerável}}$;
5. (ex-sigma-algebra-5)=
   Se $\seqn F i I$ é uma coleção de $\sigma$-álgebras de $X$, então
   $\mcal F = \mycap i I \mcal F_i$ é uma $\sigmaalg$.

::::{admonition} Proposição 1 — Caracterização de σ-álgebra gerada
:label: prop-generated-sigma-algebra
:class: important

Seja $\mcal C$ uma coleção qualquer de subconjuntos de $X$. Então
existe uma única $\sigma$-álgebra $\sigg{\mcal C}$ tal que:

1. $\mcal C \subseteq \siggmc C$;
2. Se $\mcal F$ é uma $\sigma$-álgebra tal que $\mcal C \subseteq \mcal F$,
  então $\siggmc C \subseteq \mcal F$.

:::{admonition} Demonstração
:class: dropdown

Considere $\Lambda = \set{\mcal F \st \mcal F \text{ é } \sigma \text{-álgebra e } \mcal C \subseteq  \mcal F}$. Note que $\Lambda \neq \emptyset$
pois $\pset X \in \Lambda$. Defina

```{math}
:enumerated: false

\siggmc C \coloneq \mycap{\mcal F} \Lambda F.
```

Pelo [Exemplo 5](#ex-sigma-algebra-5) temos que $\siggmc C$ é uma $\sigma$-álgebra e como cada
$\mcal F \in \Lambda$, temos que $\mcal C \subseteq \siggmc C$.
Segue também direto da definição que se $\mcal F$ é uma $\sigmaalg$ com
$\mcal C \subseteq \mcal F$, então $\mcal F \in \Lambda$ e, portanto, $\siggmc C \subseteq
\mcal F$. A unicidade segue novamente de (ii).
:::
::::

:::{admonition} Corolário 1
:label: cor-sigma-algebra-monotone
:class: tip

Sejam $\mcal C$ e $\mcal D$ coleções de subconjuntos tais que $\mcal C \subseteq \siggmc D$.
Então $\siggmc C \subseteq \siggmc D$.
:::

:::{admonition} Definição 2 — Álgebra de Borel
:label: def-borel-algebra
:class: note

Seja $(X, \tau)$ um espaço topológico. A *álgebra de Borel* de $(X,\tau)$ é
a $\sigmaalg$ gerada por $\tau$, $\sigg \tau$ e é indicada por $\borel{X, \tau}$.
:::

Dizemos que $A \in \borel{X, \tau}$ é um $G_\delta$ se $A$ é uma interseção
enumerável de conjuntos abertos. No caso de $A$ ser uma união enumerável
de conjuntos fechados, dizemos que $A$ é um $F_\sigma$.

Por simplicidade, adotaremos a convenção de que, para $\bR$ com a topologia usual,
a álgebra de Borel é simplesmente $\borelR$.

::::{admonition} Proposição 2 — Caracterização da σ-álgebra de Borel na reta
:label: prop-borel-characterization
:class: important

$\borelR$ é gerada por cada uma das coleções:

:::{div}
:class: roman-list

1. Intervalos abertos limitados: $\mcal E_1 = \set{(a, b) \st a<b}$;
2. Intervalos fechados limitados: $\mcal E_2 = \set{[a, b] \st a<b}$;
3. Intervalos limitados meio-abertos: $\mcal E_3 = \set{(a, b] \st a<b}$
   ou $\mcal E_4 = \set{[a, b)\st a< b}$;
4. Raios abertos: $\mcal E_5 = \set{(a, +\infty)\st a \in \bR}$
   ou $\mcal E_6 = \set{(-\infty, a)\st a \in \bR}$;
5. Raios fechados: $\mcal E_7 = \set{[a, +\infty)\st a \in \bR}$
   ou $\mcal E_8 = \set{(-\infty, a]\st a \in \bR}$.
:::

:::{admonition} Demonstração
:class: dropdown

**Demonstração do item (i):** Note que $\mcal E_1 \subseteq \tau \subseteq \borelR$,
da Proposição 1 ({ref}`prop-generated-sigma-algebra`),
temos $\siggmc {E_1} \subseteq \borelR$. Por outro lado, temos que todo aberto pode
ser escrito como união enumerável de elementos de $\mcal E_1$. Logo,
$\tau \subseteq \siggmc{E_1}$, e novamente da proposição citada anteriormente,
temos $\borelR \subseteq \siggmc{E_1}$. Com isso, temos o que queríamos.

A demonstração dos demais itens é análoga.
:::
::::

## Funções Mensuráveis

:::{admonition} Definição 3 — Funções mensuráveis
:label: def-measurable-function
:class: note

Seja $(X, \mcal F)$ um espaço mensurável. Uma função $f: X \rightarrow \bR$ é
dita *mensurável* se para cada $\alpha \in \bR$, vale que

```{math}
:enumerated: false

\set{x \in X\st f(x)> \alpha} \in \mcal F.
```
:::

::::{admonition} Lema 1 — Caracterização de funções mensuráveis
:label: lemma-measurable-characterization
:class: important

As seguintes afirmações são equivalentes para uma função $f:X\rightarrow \bR$:

:::{div}
:class: alpha-list

1. $A_\alpha = \set{x \in X \st f(x) > \alpha} \in \mcal F, \forall \alpha \in \mbb R$;
2. $B_\alpha = \set{x \in X \st f(x) \le \alpha} \in \mcal F, \forall \alpha \in \mbb R$;
3. $C_\alpha = \set{x \in X \st f(x) \ge \alpha} \in \mcal F, \forall \alpha \in \mbb R$;
4. $D_\alpha = \set{x \in X \st f(x) < \alpha} \in \mcal F, \forall \alpha \in \mbb R$.
:::

:::{admonition} Demonstração
:class: dropdown

Como $B_\alpha = A_\alpha^C$ e $D_\alpha = C_\alpha^C$,
temos $(a) \Leftrightarrow (b)$ e $(c) \Leftrightarrow (d)$, visto que $\mcal F$
é $\sigmaalg$.

**($(a) \myimplies (c)$)** Suponhamos que para todo $\alpha \in \bR$
temos $A_\alpha \in \mcal F$. Dado $x \in C_\alpha$,
então

```{math}
:enumerated: false

f(x) \ge \alpha > \alpha - \frac{1}{n},
```

para todo $n \in \bN$, ou seja, $x \in A_{\alpha - 1/n}$, para todo $n \in \mbb N$,
isto é, $x \in \mycap n \bN A_{\alpha - 1/n}$. Similarmente, se $x \in \mycap n
\bN A_{\alpha - 1/n}$, então $f(x)> \alpha - 1/n$, para todo $n \in \bR$ e, portanto,
$f(x) \ge \alpha$, isto é, $x \in C_\alpha$. Desse modo, segue que
$C_\alpha = \mycap n \bN A_{\alpha - 1/n} \in \mcal F$.

**($(c) \myimplies (a)$)** Semelhante à construção anterior, já que $A_\alpha = \mycup
n \bN C_{\alpha + 1/n}$, concluímos que $A_\alpha$ está na $\sigmaalg$.
:::
::::

Logo, para $f: X \rightarrow \bR$ ser mensurável, basta satisfazer uma (e consequentemente
todas) das afirmações do Lema 1 ({ref}`lemma-measurable-characterization`).

**Exemplos de funções mensuráveis:**

1. Toda função constante é mensurável;
2. Seja $E \in \mcal F$. A função característica $\chi_E: X \rightarrow \bR$ é mensurável;
3. Seja $f:(\bR, \borelR) \rightarrow \bR$ uma função contínua. Então
   $f$ é mensurável.

:::{admonition} Proposição 3
:label: prop-measurable-algebra
:class: important

Sejam $(X, \mcal F)$ um espaço mensurável e considere $f, g: X \rightarrow \bR$
funções mensuráveis e $c \in \bR$. Então as funções

```{math}
:enumerated: false

cf, \quad f^2, \quad f+g, \quad f\cdot g, \quad |f|
```

são mensuráveis.
:::

Dada uma função $f: X \rightarrow \bR$, definimos

```{math}
:enumerated: false

\fplus f(x) \coloneq \sup\set{f(x), 0}, \quad\quad \fminus f(x)\coloneq \sup\set{-f(x),0}.
```

Note que $\fplus f$ e $\fminus f$ são funções não-negativas e satisfazem:

```{math}
:enumerated: false

f(x) = \fplus f(x) + \fminus f(x) \quad \text{ e }\quad |f(x)| = \fplus f(x) + \fminus f(x)
```

portanto,

```{math}
:enumerated: false

\fplus f(x) = \frac{|f(x)| +f(x)}{2} \quad \text{ e }\quad
\fminus f(x) = \frac{|f(x)| - f(x)}{2}.
```

:::{admonition} Corolário 2
:label: cor-measurable-parts
:class: tip

Uma função $f: X \rightarrow \bR$ é mensurável se, e somente se, $f^+$ e $f^-$ são mensuráveis.
:::
