---
title: σ-álgebras e Funções Mensuráveis
short_title: σ-álgebras e Funções Mensuráveis
---

## σ-álgebras

:::{definicao} 1.1 (σ-álgebra)
:label: def-sigma-algebra

Seja $X$ um conjunto e $\mcal F$ uma família de subconjuntos de $X$. Dizemos que $\mcal F$
é uma **$\sigma$-álgebra** se satisfizer as seguintes condições:

1. $\emptyset \in \mcal F$ e $X \in \mcal F$;
2. (cond-sigma-algebra-2)=
   Se $A \in \mcal F$, então $A^c \coloneq X\setminus A \in \mcal F$;
3. (cond-sigma-algebra-3)=
   Se $\{A_n\}$ é uma sequência de subconjuntos de $X$ com $A_n \in \mcal F$,
   $\forall n \in \mbb N$, então $\bigcup\limits_{n \in \mbb N} A_n \in \mcal F$.
:::

Chamamos de **Espaço Mensurável** o par $(X,\mcal F)$.
As condições [2](#cond-sigma-algebra-2) e [3](#cond-sigma-algebra-3) implicam que toda $\sigma$-álgebra também é fechada para interseções
enumeráveis.

De fato, seja $\{A_n\}$ uma sequência de conjuntos com $A_n \in \mcal F$,
$\forall n \in \mbb N$. Vejamos que $\bigcap A_n \in \mcal F$.
Por [2](#cond-sigma-algebra-2), temos que $A_n^c \in \mcal F$, $\forall n \in \mbb N$ e, por [3](#cond-sigma-algebra-3),
obtemos que $\bigcup_{n \in \mbb N} A_n^c \in \mcal F$. Agora novamente por [2](#cond-sigma-algebra-2),
concluímos que:

```{math}
:enumerated: false

\left(\bigcup\limits_{n \in \mbb N} A_n^c\right)^c = \bigcap_{n \in \mbb N} A_n \in \mcal F.
```

**Exemplos de $\sigma$-álgebra:**

1. $\mcal F= \{\emptyset, X\}$;
2. $\mcal F = \mcal P(X) = \{A \; ; \; A\subseteq X\}$;
3. Dado $A \subseteq X$, $\mcal F = \{\emptyset, A, A^c, X\}$ é uma
   $\sigma$-álgebra;
4. Suponha $X$ não-enumerável e seja $\mcal F = \set{A \subseteq X \st A \text{ é
   enumerável ou } A^c \text{ é enumerável}}$;
5. (ex-sigma-algebra-5)=
   Se $(F_i)_{i \in I}$ é uma coleção de $\sigma$-álgebras de $X$, então
   $\mcal F = \mycap i I \mcal F_i$ é uma $\sigmaalg$.

::::{proposicao} 1.1 (Caracterização de σ-álgebra gerada)
:label: prop-generated-sigma-algebra

Dada uma coleção arbitrária $\mcal C$ de subconjuntos de $X$, existe uma única
$\sigma$-álgebra $\sigg{\mcal C}$, chamada de $\sigma$-álgebra gerada por $\mcal C$,
com as seguintes propriedades:

:::{div}
:class: roman-list

1. (prop-generated-sigma-algebra-i)=
   $\mcal C \subseteq \siggmc C$;
2. (prop-generated-sigma-algebra-ii)=
   toda $\sigma$-álgebra $\mcal F$ que contém $\mcal C$ também contém $\siggmc C$,
   ou seja, $\mcal C \subseteq \mcal F \implies \siggmc C \subseteq \mcal F$.
:::

:::{demonstracao}

Seja $\Lambda$ a coleção de todas as $\sigma$-álgebras de $X$ que contêm $\mcal C$,

```{math}
:enumerated: false

\Lambda = \set{\mcal F \st \mcal F \text{ é } \sigma \text{-álgebra e } \mcal C \subseteq  \mcal F}.
```

Essa coleção não é vazia, já que $\pset X \in \Lambda$. Considere

```{math}
:enumerated: false

\sigma \coloneq \mycap{\mcal F} \Lambda F,
```
vejamos que ela é a $\sigma$-álgebra gerada por $\mcal C$.

Pelo [Exemplo 5](#ex-sigma-algebra-5), toda interseção de $\sigma$-álgebras também é uma
$\sigma$-álgebra, logo $\sigma$ está bem definida como tal. Como cada $\mcal F \in \Lambda$
contém $\mcal C$, a interseção também contém $\mcal C$, o que garante a propriedade [(i)](#prop-generated-sigma-algebra-i).

Para a propriedade [(ii)](#prop-generated-sigma-algebra-ii), observe que se $\mcal F$ é qualquer $\sigma$-álgebra com $\mcal C \subseteq \mcal F$,
então, pela própria definição de $\Lambda$, temos $\mcal F \in \Lambda$. Sendo $\sigma$ a
interseção de todos os elementos de $\Lambda$, segue imediatamente que $\sigma \subseteq \mcal F$. Assim, $\sigma$ satisfaz as propriedades de $\sigma$-álgebra gerada.

A unicidade é consequência direta da propriedade [(ii)](#prop-generated-sigma-algebra-ii): se
$\mcal D$ fosse outra $\sigma$-álgebra satisfazendo [(i)](#prop-generated-sigma-algebra-i) e [(ii)](#prop-generated-sigma-algebra-ii); aplicando [(ii)](#prop-generated-sigma-algebra-ii) em
ambas as direções tem-se $\sigma \subseteq \mcal D$ e $\mcal D \subseteq \sigma$,
donde $\mcal D = \sigma$.
:::
::::

:::{corolario} 1.1
:label: cor-sigma-algebra-monotone

Sejam $\mcal C$ e $\mcal D$ coleções de subconjuntos tais que $\mcal C \subseteq \siggmc D$.
Então $\siggmc C \subseteq \siggmc D$.
:::

:::{definicao} 1.2 (Álgebra de Borel)
:label: def-borel-algebra

Seja $(X, \tau)$ um espaço topológico. A **álgebra de Borel** de $(X,\tau)$ é
a $\sigmaalg$ gerada por $\tau$, $\sigg \tau$ e é indicada por $\borel{X, \tau}$.
:::

Dizemos que $A \in \borel{X, \tau}$ é um $G_\delta$ se $A$ é uma interseção
enumerável de conjuntos abertos. No caso de $A$ ser uma união enumerável
de conjuntos fechados, dizemos que $A$ é um $F_\sigma$.

Por simplicidade, adotaremos a convenção de que, para $\bR$ com a topologia usual,
a álgebra de Borel é simplesmente $\borelR$.

::::{proposicao} 1.2 (Caracterização da σ-álgebra de Borel na reta)
:label: prop-borel-characterization

$\borelR$ é gerada por cada uma das coleções:

:::{div}
:class: roman-list

1. (prop-borel-characterization-i)=
   Intervalos abertos limitados: $\mcal E_1 = \bigl\{(a, b) \st a<b\bigr\}$;
2. Intervalos fechados limitados: $\mcal E_2 = \bigl\{[a, b] \st a<b\bigr\}$;
3. Intervalos limitados meio-abertos: $\mcal E_3 = \bigl\{(a, b] \st a<b\bigr\}$
   ou $\mcal E_4 = \bigl\{[a, b)\st a< b\bigr\}$;
4. Raios abertos: $\mcal E_5 = \bigl\{(a, +\infty)\st a \in \bR\bigr\}$
   ou $\mcal E_6 = \bigl\{(-\infty, a)\st a \in \bR\bigr\}$;
5. Raios fechados: $\mcal E_7 = \bigl\{[a, +\infty)\st a \in \bR\bigr\}$
   ou $\mcal E_8 = \bigl\{(-\infty, a]\st a \in \bR\bigr\}$.
:::

:::{demonstracao}

**Demonstração do item [(i)](#prop-borel-characterization-i):** Note que $\mcal E_1 \subseteq \tau \subseteq \borelR$,
da [Proposição 1.1](#prop-generated-sigma-algebra),
temos $\siggmc {E_1} \subseteq \borelR$. Por outro lado, temos que todo aberto pode
ser escrito como união enumerável de elementos de $\mcal E_1$. Logo,
$\tau \subseteq \siggmc{E_1}$, e novamente da proposição citada anteriormente,
temos $\borelR \subseteq \siggmc{E_1}$. Com isso, temos o que queríamos.

A demonstração dos demais itens é análoga.
:::
::::

## Funções Mensuráveis

:::{definicao} 1.3 (Funções mensuráveis)
:label: def-measurable-function

Seja $(X, \mcal F)$ um espaço mensurável. Uma função $f: X \rightarrow \bR$ é
dita **mensurável** se para cada $\alpha \in \bR$, vale que

```{math}
:enumerated: false

\set{x \in X\st f(x)> \alpha} \in \mcal F.
```
:::

::::{lema} 1.1 (Caracterização de funções mensuráveis)
:label: lemma-measurable-characterization

As seguintes afirmações são equivalentes para uma função $f:X\rightarrow \bR$:

:::{div}
:class: alpha-list

1. $A_\alpha = \set{x \in X \st f(x) > \alpha} \in \mcal F, \forall \alpha \in \mbb R$;
2. $B_\alpha = \set{x \in X \st f(x) \le \alpha} \in \mcal F, \forall \alpha \in \mbb R$;
3. $C_\alpha = \set{x \in X \st f(x) \ge \alpha} \in \mcal F, \forall \alpha \in \mbb R$;
4. $D_\alpha = \set{x \in X \st f(x) < \alpha} \in \mcal F, \forall \alpha \in \mbb R$.
:::

:::{demonstracao}

Como $B_\alpha = A_\alpha^c$ e $D_\alpha = C_\alpha^c$,
temos $(a) \Leftrightarrow (b)$ e $(c) \Leftrightarrow (d)$, visto que $\mcal F$
é $\sigmaalg$.

**$\bigl((a) \myimplies (c)\bigr)$** Suponhamos que para todo $\alpha \in \bR$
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

**$\bigl((c) \myimplies (a)\bigr)$** Semelhante à construção anterior, já que $A_\alpha = \mycup
n \bN C_{\alpha + 1/n}$, concluímos que $A_\alpha$ está na $\sigmaalg$.
:::
::::

Logo, para $f: X \rightarrow \bR$ ser mensurável, basta satisfazer uma (e consequentemente
todas) das afirmações do [Lema 1.1](#lemma-measurable-characterization).

**Exemplos de funções mensuráveis:**

1. Toda função constante é mensurável;
2. Seja $E \in \mcal F$. A função característica $\chi_E: X \rightarrow \bR$ é mensurável;
3. Seja $f:(\bR, \borelR) \rightarrow \bR$ uma função contínua. Então
   $f$ é mensurável.

:::{proposicao} 1.3
:label: prop-measurable-algebra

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

:::{corolario} 1.2
:label: cor-measurable-parts

Uma função $f: X \rightarrow \bR$ é mensurável se, e somente se, $f^+$ e $f^-$ são mensuráveis.
:::

### Funções a Valores Complexos

Podemos estender de maneira natural o estudo de funções mensuráveis em $(X,\mcal{F})$ para funções do tipo $f: X \rightarrow \mbb C$.
Para isso, basta usar o fato que existem únicas funções $f_1, f_2: X \rightarrow \bR$ tais que $f(x) = f_1(x) + i f_2(x)$, onde $f_1(x) = \text{Re } f(x)$, $f_2(x) = \text{Im } f(x)$.
Assim, dizemos que $f$ é mensurável se, e somente se, $f_1$ e $f_2$ são mensuráveis.
Com isso, prova-se que a soma, o produto e limite de funções que assumem valores complexos mensuráveis também são mensuráveis.

### Funções entre Espaços Mensuráveis

Embora trabalharemos apenas com funções que assumem valores reais (ou complexos), podemos definir o conceito de mensurabilidade de uma função $f: (X,\mcal{F}) \rightarrow (Y,\mcal{G})$ em que $(X,\mcal{F})$ e $(Y,\mcal{G})$ são espaços mensuráveis.

Dizemos que $f: (X,\mcal{F}) \rightarrow (Y,\mcal{G})$ é **mensurável** se $f^{-1}(E) \in \mcal{F}$, para todo $E \in \mcal{G}$.
Prova-se que esta definição está de acordo com a que vimos anteriormente ao tomar $(Y,\mcal{G}) = (\bR, \borelR)$.
