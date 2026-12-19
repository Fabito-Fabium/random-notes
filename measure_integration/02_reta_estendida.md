---
title: A Reta Estendida
short_title: Reta Estendida
---

## A Reta Estendida

No que se segue, será conveniente a utilização de $+\infty$ e $-\infty$ como valores que possam ser assumidos por funções.

:::{admonition} Definição 1 — Reta estendida
:label: def-extended-line
:class: note

A coleção

```{math}
:enumerated: false

\xbR := \bR \cup \{+\infty, -\infty\}
```

é chamada de sistema numérico real estendido ou simplesmente reta estendida. Como usual,
convencionamos $-\infty < x < +\infty$, $\forall x \in \bR$.
:::

Se $A \subseteq \bR$ é não-limitado superiormente, convencionamos $\sup A = +\infty$ e, similarmente, temos $\inf A = -\infty$ quando $A$ é não-limitado inferiormente. Além disso, introduzimos as seguintes operações algébricas em $\xbR$:

:::{div}
:class: roman-list

1. $(\pm\infty) + (\pm\infty) = \pm\infty$;
2. $x + (\pm\infty) = (\pm\infty) + x = \pm\infty$, $\forall x \in \bR$;
3. $(\pm\infty) \cdot (\pm\infty) = +\infty$ e $(\pm\infty) \cdot (\mp\infty) = -\infty$;
4. $x\cdot(+\infty) = \begin{cases} +\infty, & x>0,\\ 0, & x=0,\\ -\infty, & x<0. \end{cases}$
:::

Para $E \in \borelR$, considere

```{math}
:enumerated: false

E_1 = E \cup \{+\infty\},\quad E_2 = E \cup \{-\infty\},\quad E_3 = E \cup \{+\infty, -\infty\}.
```

Assim, $\mcal{B}(\xbR) = \{E, E_1, E_2, E_3 \; ; \; E \in \borelR\}$ é uma $\sigma$-álgebra
e é chamada de álgebra de Borel estendida.

:::{admonition} Definição 2 — Funções mensuráveis na reta estendida
:label: def-extended-measurable

Dizemos que $f:(X,\mcal{F}) \rightarrow \xbR$ é mensurável se $\set{x \in X \st f(x) > \alpha} \in \mcal F$, $\forall \alpha \in \bR$.
Denotamos por $\mcal{M}(X,\mcal{F})$ o conjunto das funções que assumem valores na reta estendida mensuráveis.
:::

Note que se $f \in \mcal{M}(X,\mcal{F})$, então

```{math}
:enumerated: false

\set{x \in X \st f(x) = +\infty} = \bigcap_{n=1}^{+\infty} \set{x \in X \st f(x) > n} \in \mcal{F}
```

```{math}
:enumerated: false

\set{x \in X \st f(x) = -\infty} = \left[\bigcup_{n=1}^{+\infty} \set{x \in X \st f(x) > -n}\right]^C \in \mcal{F}
```

::::{admonition} Lema 1
:label: lemma-extended-measurable

Uma função $f: (X,\mcal{F}) \rightarrow \xbR$ é mensurável se, e somente se, os conjuntos $A = \set{x \in X \st f(x) = +\infty}$ e $B = \set{x \in X \st f(x) = -\infty}$ pertencem à $\mcal{F}$ e a função $f_1: (X,\mcal{F}) \rightarrow \bR$ definida por

```{math}
:enumerated: false

f_1(x) = \begin{cases} f(x), & x \in (A \cup B)^C \\ 0, & x \in A \cup B \end{cases}
```

é mensurável.

:::{admonition} Demonstração
:class: dropdown

($\Rightarrow$) Pela observação acima, basta verificar se $f_1$ é mensurável. Seja $\alpha \in \bR$.
Se $\alpha \ge 0$,

```{math}
:enumerated: false

\set{x \in X \st f_1(x) > \alpha} = \set{x \in X \st f(x) > \alpha} \cap A^C \in \mcal{F}
```

Se $\alpha < 0$,

```{math}
:enumerated: false

\set{x \in X \st f_1(x) > \alpha} = \set{x \in X \st f(x) > \alpha} \cup B \in \mcal{F}
```

Portanto $f_1$ é mensurável.

($\Leftarrow$) Se $A, B$ pertencem à $\mcal{F}$ e $f_1$ é mensurável, então para $\alpha \ge 0$ temos que

```{math}
:enumerated: false

\set{x \in X \st f(x) > \alpha} = \set{x \in X \st f_1(x) > \alpha} \cup A \in \mcal{F}
```

E para $\alpha < 0$,

```{math}
:enumerated: false

\set{x \in X \st f(x) > \alpha} = \set{x \in X \st f_1(x) > \alpha} \cap B^C \in \mcal{F}
```

Portanto $f$ é mensurável.
:::
::::

:::{admonition} Corolário 1
:label: cor-extended-closure

Se $f \in \mcal{M}(X,\mcal{F})$, então $cf, f^2, |f|, f^+, f^- \in \mcal{M}(X,\mcal{F})$.
:::

Note que se $f, g \in \mcal{M}(X,\mcal{F})$, a função $f + g$ não está bem definida em

```{math}
:enumerated: false

E_1 = \set{x \in X \st f(x)=+\infty\text{ e } g(x)=-\infty}\quad \text{ e } \quad E_2 = \set{x \in X \st f(x) = -\infty \text{ e } g(x) = + \infty}.
```

Neste caso, definimos $f+g: (X,\mcal{F}) \rightarrow \xbR$ como

```{math}
:enumerated: false

(f+g)(x) = \begin{cases} f(x) + g(x), & x \in (E_1 \cup E_2)^C \\ 0, & x \in E_1 \cup E_2 \end{cases}
```

Semelhante ao lema anterior, segue que $f+g \in \mcal{M}(X,\mcal{F})$.

::::{admonition} Lema 2
:label: lemma-extended-sup-inf

Seja $(f_n)_{n \in \bN}$ uma sequência em $\mcal{M}(X,\mcal{F})$ e defina as funções

```{math}
:enumerated: false

f_*(x) = \inf_n f_n(x), \quad f^*(x) = \sup_n f_n(x), \quad \liminf f_n(x), \quad \limsup f_n(x)
```

Então $\inf f_n, \sup f_n, \liminf f_n, \limsup f_n \in \mcal{M}(X,\mcal{F})$.

:::{admonition} Demonstração
:class: dropdown

Dado $\alpha \in \bR$, temos que

```{math}
:enumerated: false

\set{x \in X \st \inf f_n(x) \ge \alpha} = \bigcap_{n=1}^{+\infty} \set{x \in X \st f_n(x) \ge \alpha} \in \mcal{F}
```

```{math}
:enumerated: false

\set{x \in X \st \sup f_n(x) > \alpha} = \bigcup_{n=1}^{\infty} \set{x \in X \st f_n(x) > \alpha} \in \mcal{F}
```

Portanto $\inf f_n$ e $\sup f_n$ são mensuráveis. Além disso, podemos escrever

```{math}
:enumerated: false

\limsup f_n(x) = \inf_{m \ge 1} \left( \sup_{n \ge m} f_n(x) \right)
```

ou, analogamente, $\liminf f_n(x) = \sup_{m \ge 1} g_m(x)$, com $g_m(x) = \inf_{n \ge m} f_n(x)$. Pelos mesmos argumentos anteriores, cada $g_m$ é mensurável,
e portanto, $\liminf f_n \in \mcal{M}(X,\mcal{F})$. Similarmente, $\limsup f_n \in \mcal{M}(X,\mcal{F})$.
:::
::::

::::{admonition} Corolário 2
:label: cor-extended-pointwise-limit

Se $(f_n)$ é uma sequência em $\mcal{M}(X,\mcal{F})$ que converge pontualmente para $f:X \rightarrow \xbR$,
então $f \in \mcal{M}(X,\mcal{F})$.

:::{admonition} Demonstração
:class: dropdown

Neste caso, $f(x) = \lim f_n(x) = \liminf f_n(x)$.
:::
::::

Com isso, para verificar que $\mcal{M}(X,\mcal{F})$ é fechado para multiplicação,
sejam $f \in \mcal{M}(X,\mcal{F})$ e $n \in \bN$. Considere o truncamento de $f$, $f_n: X \rightarrow \bR$, definido por

```{math}
:enumerated: false

f_n(x) = \begin{cases} -n, & f(x) < -n \\ f(x), & -n \le f(x) \le n \\ n, & f(x) > n \end{cases}
```

Note que $f_n$ é mensurável, $\forall n \in \bN$. Definindo de maneira análoga $g_m$, para cada $m \in \bN$,
concluímos que $f_n \cdot g_m$ é mensurável, $\forall n, m \in \bN$. Além disso, $\lim f_n = f$ e $\lim g_m = g$.
Assim, para cada $m \in \bN$ fixado, temos que $f(x)g_m(x) = \lim\limits_{n \rightarrow \infty} f_n(x)g_m(x)$, portanto, $f \cdot g_m \in \mcal{M}(X,\mcal{F})$.
Como $f(x)g(x) = \lim\limits_{m \rightarrow \infty} f(x)g_m(x)$, concluímos que $f \cdot g \in \mcal{M}(X,\mcal{F})$.

::::{admonition} Teorema 1 — Aproximação por funções simples
:label: thm-simple-approximation
:class: important

Seja $f$ uma função não negativa em $\mcal{M}(X,\mcal{F})$. Existe uma sequência $(\varphi_n)_{n \in \bN}$ em $\mcal{M}(X,\mcal{F})$ tal que:

:::{div}
:class: roman-list

1. $0 \le \varphi_n(x) \le \varphi_{n+1}(x)$, $\forall x \in X$, $n \in \bN$;
2. $\lim_{n \rightarrow \infty} \varphi_n(x) = f(x)$, $\forall x \in X$;
3. cada $\varphi_n(x)$ assume apenas um número finito de valores (função simples).
:::

:::{admonition} Demonstração
:class: dropdown

Fixemos $n \in \bN$ e vamos construir $\varphi_n$. Para cada $k \in \{0, 1, \dots, n2^n - 1\}$, considere o conjunto

```{math}
:enumerated: false

E_k^{(n)} := \set{x \in X \st k \cdot 2^{-n} \le f(x) < (k+1) \cdot 2^{-n}}
```

e para $k = n2^n$,

```{math}
:enumerated: false

E_k^{(n)} := \set{x \in X \st n \le f(x)}
```

Como $f$ é mensurável, cada $E_k^{(n)} \in \mcal{F}$. Além disso, são disjuntos e $\bigcup_{k=0}^{n2^n} E_k^{(n)} = X$.
Defina $\varphi_n: X \rightarrow \bR$ por $\varphi_n(x) = k \cdot 2^{-n}$ se $x \in E_k^{(n)}$.
Como $\varphi_n = \sum_{k=0}^{n2^n} k \cdot 2^{-n} \chi_{E_k^{(n)}}$, temos que cada $\varphi_n$ é mensurável e o item (iii) é satisfeito.

Para efeitos de visualização dos conjuntos $E_k^{(n)}$, calculamos as partições considerando os casos $n=1$ e $n=2$ abaixo:

Para $n=1$:

```{math}
:enumerated: false

E_0^{(1)} = \set{x \in X \st 0 \le f(x) < 1/2}, \quad E_1^{(1)} = \set{x \in X \st 1/2 \le f(x) < 1}, \quad E_2^{(1)} = \set{x \in X \st 1 \le f(x)}.
```

Para $n=2$:

```{math}
:enumerated: false

E_0^{(2)} = \set{x \in X \st 0 \le f(x) < 1/4}, \quad E_1^{(2)} = \set{x \in X \st 1/4 \le f(x) < 1/2}, \quad E_2^{(2)} = \set{x \in X \st 1/2 \le f(x) < 3/4},
```

```{math}
:enumerated: false

E_3^{(2)} = \set{x \in X \st 3/4 \le f(x) < 1}, \quad E_4^{(2)} = \set{x \in X \st 1 \le f(x) < 5/4}, \quad E_5^{(2)} = \set{x \in X \st 5/4 \le f(x) < 3/2},
```

```{math}
:enumerated: false

E_6^{(2)} = \set{x \in X \st 3/2 \le f(x) < 7/4}, \quad E_7^{(2)} = \set{x \in X \st 7/4 \le f(x) < 2}, \quad E_8^{(2)} = \set{x \in X \st 2 \le f(x)}.
```

Para verificar (i), note que, se $x \in E_k^{(n)}$, para algum $k < n2^n$, então

```{math}
:enumerated: false

k \cdot 2^{-n} \le f(x) < (k+1) \cdot 2^{-n} \implies (2k) \cdot 2^{-(n+1)} \le f(x) < (2k+2) \cdot 2^{-(n+1)}
```

Desse modo, $x \in X$ pode obedecer um dos seguintes casos:

```{math}
:enumerated: false

x \in E_{2k}^{(n+1)} = \set{x \in X \st (2k) \cdot 2^{-(n+1)} \le f(x) < (2k+1) \cdot 2^{-(n+1)}}
```

ou

```{math}
:enumerated: false

x \in E_{2k+1}^{(n+1)} = \set{x \in X \st (2k+1) \cdot 2^{-(n+1)} \le f(x) < (2k+2) \cdot 2^{-(n+1)}}.
```

Para o primeiro caso, segue que

```{math}
:enumerated: false

\varphi_{n+1}(x) = (2k) \cdot 2^{-(n+1)} = k \cdot 2^{-n} = \varphi_n(x).
```

Para o segundo caso, segue que

```{math}
:enumerated: false

\varphi_{n+1}(x) = (2k+1) \cdot 2^{-(n+1)} > k \cdot 2^{-n} = \varphi_n(x).
```

Agora, se $x \in E_{k}^{(n)}$ para $k = n2^n$, ou seja, $f(x) \ge n$, então $\varphi_n(x) = n$.
Neste caso, $\varphi_{n+1}(x) \ge n = \varphi_n(x)$.
Portanto, $0 \le \varphi_n(x) \le \varphi_{n+1}(x), \forall x \in X$.

Por fim, para verificar (ii), se $f(x) < +\infty$, então existe $M \in \bN$
tal que $f(x) < M$. Note que para $n \ge M$,

```{math}
:enumerated: false

k \cdot 2^{-n} \le f(x) < (k+1) \cdot 2^{-n} \implies 0 \le f(x) - \varphi_n(x) < 2^{-n}
```

Tomando $n \rightarrow +\infty$, obtemos $\lim \varphi_n(x) = f(x)$.
Se $f(x) = +\infty$, então $\varphi_n(x) = n, \forall n \in \bN$, logo $\lim \varphi_n(x) = +\infty = f(x)$.
:::
::::

## Funções a Valores Complexos

Podemos estender de maneira natural o estudo de funções mensuráveis em $(X,\mcal{F})$ para funções do tipo $f: X \rightarrow \mbb C$.
Para isso, basta usar o fato que existem únicas funções $f_1, f_2: X \rightarrow \bR$ tais que $f(x) = f_1(x) + i f_2(x)$, onde $f_1(x) = \text{Re } f(x)$, $f_2(x) = \text{Im } f(x)$.
Assim, dizemos que $f$ é mensurável se, e somente se, $f_1$ e $f_2$ são mensuráveis.
Com isso, prova-se que a soma, o produto e limite de funções que assumem valores complexos mensuráveis também são mensuráveis.

## Funções entre Espaços Mensuráveis

Embora trabalharemos apenas com funções que assumem valores reais (ou complexos), podemos definir o conceito de mensurabilidade de uma função $f: (X,\mcal{F}) \rightarrow (Y,\mcal{G})$ em que $(X,\mcal{F})$ e $(Y,\mcal{G})$ são espaços mensuráveis.

Dizemos que $f: (X,\mcal{F}) \rightarrow (Y,\mcal{G})$ é mensurável se $f^{-1}(E) \in \mcal{F}$, para todo $E \in \mcal{G}$.
Prova-se que esta definição está de acordo com a que vimos anteriormente ao tomar $(Y,\mcal{G}) = (\bR, \borelR)$.
