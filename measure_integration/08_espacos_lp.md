---
title: Construção dos Espaços Lᵖ
short_title: Espaços Lᵖ
---

## Construção dos Espaços $L^p$

É sempre de grande interesse importar a estrutura presente nos Espaços de Banach
sobre o conjunto das funções integráveis no espaço de medida $(X, \mcal F, \mu)$.
Mais ainda, será introduzido nas próximas seções os espaços $L^p$, $1\le p\le \infty$,
que aparecem frequentemente em Análise. Além dos aspectos que caracterizam esses espaços,
os examinaremos utilizando o ferramental desenvolvido até então.

Seja $(X, \mathcal{F}, \mu)$ um espaço de medida. Defina $N: L(X, \mathcal{F}, \mu) \rightarrow \mathbb{R}$ por

```{math}
:enumerated: false

N(f) := \int |f| \, d\mu.
```

Note que $N$ está bem definido, pois como $f$ é integrável, então $|f| \in L(X, \mcal F)$,
isto é, $\int |f| \, d\mu \in \mathbb{R}$.

Já provamos que $L(X, \mathcal{F}, \mu)$ é um espaço vetorial, já que se $f, g \in L(X, \mathcal{F}, \mu)$, então $f+g \in L(X, \mathcal{F}, \mu)$ e $\lambda f \in L(X, \mathcal{F}, \mu)$, para todo $\lambda \in \mathbb{R}$.

### Seminormas e Normas

:::{admonition} Definição 1 — Seminorma
:label: def-seminorma
:class: note

Seja $E$ um espaço vetorial. Uma seminorma em $E$ é uma função $N: E \rightarrow \bR$,
que associa cada elemento $x \in E$ a um número real $N(x)$ de modo a satisfazer as
seguintes condições para todo $x, y \in E$ e $\lambda \in \bR$:

- $N(x) \ge 0$;
- $N(\lambda x) = \lambda N(x)$;
- $N(x+y) \le N(x) + N(y)$;
:::

Vejamos que $N$ é uma seminorma. Dado $f, g \in L(X, \mcal F, \mu)$ e $\lambda \in \bR$,

:::{div}
:class: roman-list

1. Como $|f| \ge 0$, pela monotonicidade da integral,
   $\int 0 \, d\mu \le \int |f| \, d\mu \implies 0 \le N(f)$;
2. Note que $N(\lambda f) = \int \mparth{\lambda f} d\mu
   = \mparth{\lambda} \int \mparth f d\mu = \mparth \lambda N(f)$;
3. Como $|f+g| \le |f| + |g|$, $\int |f+g| \, d\mu \le \int (|f| + |g|) \, d\mu = \int |f| \, d\mu + \int |g| \, d\mu$.
:::

---

:::{admonition} Definição 2 — Norma
:label: def-norma
:class: note

Seja $E$ um espaço vetorial. Uma norma em $E$ é uma função $N: E \rightarrow \bR$,
que associa cada elemento $x \in E$ a um número real $N(x)$ de modo a satisfazer as
seguintes condições para todo $x, y \in E$ e $\lambda \in \bR$:

- $N(x) \ge 0$ e $N(x) = 0$ se, e somente se, $x = 0$;
- $N(\lambda x) = \lambda N(x)$;
- $N(x+y) \le N(x) + N(y)$;
:::

Desse modo, para que $N$ fosse uma norma, ela deveria satisfazer $N(f) = 0 \implies f = 0$. Porém, temos que se $N(f) = 0$, então $\int |f| \, d\mu = 0$. Dos resultados já vistos, concluímos que $f = 0$ $\mu$-q.t.p. e, portanto, $f = 0$ $\mu$-q.t.p. Dessa forma, $N$ não é uma norma em $L(X, \mathcal{F}, \mu)$.

---

### O Espaço L¹(X, μ)

Daqui, será apresentado a construção de um espaço semelhante a $L(X, \mcal F, \mu)$
mas que $N$ satisfaz as condições de norma.

Para tal, definimos em $L(X, \mathcal{F}, \mu)$ a relação $\sim$ que satisfaz a seguinte
propriedade: $f \sim g$ quando $f = g$ $\mu$-q.t.p.
Note que $\sim$ é relação de equivalência, já que:

- $f \sim f$, $\forall f \in L(X, \mathcal{F}, \mu)$
- $f \sim g \implies g \sim f$, $\forall f, g \in L(X, \mathcal{F}, \mu)$
- $f \sim g$ e $g \sim h \implies f \sim h$, $\forall f, g, h \in L(X, \mathcal{F}, \mu)$

:::{admonition} Definição 3
:label: def-espaco-l1
:class: note

Seja $L^1(X, \mcal F, \mu) = L^1(X, \mu)$ o espaço quociente $L(X, \mathcal{F}, \mu) / \sim$,
munida das operações de maneira usual:

```{math}
:enumerated: false

\lambda \cdot [f] = [\lambda f] \quad \text{e} \quad [f] + [g] = [f+g].
```

Definimos $\|\cdot\|_1: L^1(X, \mu) \rightarrow \mathbb{R}$ por $\|[f]\|_1 = N(f) = \int |f| \, d\mu$.
:::

Vejamos que está bem definida, isto é, se $[f_1] = [f_2]$, então $\|[f_1]\|_1 = \|[f_2]\|_1$.
De fato, se $f_1 \sim f_2$, então $f_1 = f_2$ $\mu$-q.t.p., portanto, $|f_1| = |f_2|$ $\mu$-q.t.p. Assim, $\int |f_1| \, d\mu = \int |f_2| \, d\mu \implies \|[f_1]\|_1 = \|[f_2]\|_1$.

::::{admonition} Teorema 1
:label: thm-l1-normado
:class: important

O espaço $(L^1(X, \mu), \|\cdot\|_1)$ é um espaço vetorial normado.

:::{admonition} Demonstração
:class: dropdown

Da discussão anterior, resta apenas mostrar a propriedade $\|[f]\|_1 = 0 \implies [f] = [0]$.
Se $\|[f]\|_1 = 0$, então $\int |f| \, d\mu = 0$, o que implica que $f=0$ $\mu$-q.t.p., ou seja, $f \sim 0$. Logo $[f] = [0]$.
:::
::::

Para facilitar a notação, embora o espaço $L^1(X, \mu)$ seja formado por classes de equivalência, nos referiremos a seus elementos como funções $f \in L^1(X, \mu)$ e escreveremos $\|f\|_1$ para indicar a norma de $[f]$.

### Espaços $L^p(X, \mu)$, $1 \le p < +\infty$

:::{admonition} Definição 4
:label: def-espaco-lp
:class: note

Seja $1 \le p < +\infty$. Definimos o espaço $L^p(X, \mu)$ como o conjunto das classes de equivalência de funções mensuráveis $f$ tais que $|f|^p \in L^1(X, \mu)$.
:::

Vejamos inicialmente que $L^p(X, \mu)$ é um espaço vetorial. Dados $f, g \in L^p(X, \mu)$ e $\lambda \in \mathbb{R}$, temos que

```{math}
:enumerated: false

\int |\lambda f|^p \, d\mu = \int |\lambda|^p |f|^p \, d\mu = |\lambda|^p \int |f|^p \, d\mu < +\infty \implies \lambda f \in L^p(X, \mu).
```

Além disso, $|f+g| \le |f| + |g| \le 2 \max\{|f|, |g|\} \implies |f+g|^p \le 2^p \max\{|f|^p, |g|^p\}$.
Logo,

```{math}
:enumerated: false

\int |f+g|^p \, d\mu \le \int 2^p(|f|^p + |g|^p) \, d\mu \le 2^p \int |f|^p \, d\mu + 2^p \int |g|^p \, d\mu < +\infty \implies f+g \in L^p(X, \mu).
```

Definimos agora $\|\cdot\|_p: L^p(X, \mu) \rightarrow \mathbb{R}$ por

```{math}
:enumerated: false

\|f\|_p = \left( \int |f|^p \, d\mu \right)^{\frac{1}{p}}.
```

Note que para $p=1$, obtemos a norma $\|\cdot\|_1$ definida anteriormente. Nosso objetivo agora será provar que $\|\cdot\|_p$ é uma norma em $L^p(X, \mu)$.

Primeiramente, temos que

```{math}
:enumerated: false

\|f\|_p = \left( \int |f|^p \, d\mu \right)^{\frac{1}{p}} \ge 0,
```

pois $|f|^p \ge 0$. Além disso, se $\|f\|_p = 0$, então $\left(\int |f|^p \, d\mu\right)^{1/p} = 0 \implies \int |f|^p \, d\mu = 0$, e portanto $|f|^p = 0$ $\mu$-q.t.p. $\implies f = 0$ $\mu$-q.t.p. $\implies [f] = [0]$.

Temos também que

```{math}
:enumerated: false

\|\lambda f\|_p = \left( \int |\lambda f|^p \, d\mu \right)^{\frac{1}{p}} = \left( |\lambda|^p \int |f|^p \, d\mu \right)^{\frac{1}{p}} = |\lambda| \|f\|_p.
```

Assim, resta apenas mostrar a desigualdade triangular $\|f+g\|_p \le \|f\|_p + \|g\|_p$.

### As Desigualdades de Young, Hölder e Minkowski

:::{admonition} Definição 5
:label: def-conjugado
:class: note

Seja $1 < p < +\infty$. Definimos o conjugado de $p$ como sendo $q$, isto é, o número $q \in (1, +\infty)$ que satisfaz

```{math}
:enumerated: false

\frac{1}{p} + \frac{1}{q} = 1.
```

Definimos o conjugado de $1$ como $+\infty$ e o de $+\infty$ como $1$.
:::

::::{admonition} Lema 1 — Desigualdade de Young
:label: lemma-young
:class: important

Sejam $a, b \ge 0$ e $1 < p < +\infty$. Então

```{math}
:enumerated: false

ab \le \frac{a^p}{p} + \frac{b^q}{q},
```

em que $q$ é o conjugado de $p$.

:::{admonition} Demonstração
:class: dropdown

Se $a = 0$ ou $b = 0$, a desigualdade é imediata. Suponhamos então $a > 0$ e $b > 0$.
Como a função $\exp(x) = e^x$ é convexa, temos que $\exp((1-t)x + ty) \le (1-t)\exp(x) + t\exp(y)$, $\forall x, y \in \mathbb{R}$, $t \in [0,1]$.
Assim, para $x = \log a^p$, $y = \log b^q$ e $t = \frac{1}{q}$ (com $1-t = \frac{1}{p}$ já que $\frac{1}{p} + \frac{1}{q} = 1$), obtemos:

```{math}
:enumerated: false

ab = \exp(\log(ab)) = \exp(\log a + \log b) = \exp\left(\frac{1}{p}\log a^p + \frac{1}{q}\log b^q\right) \le \frac{1}{p}\exp(\log a^p) + \frac{1}{q}\exp(\log b^q).
```

Portanto, $ab \le \frac{a^p}{p} + \frac{b^q}{q}$.
:::
::::

::::{admonition} Teorema 2 — Desigualdade de Hölder
:label: thm-holder
:class: important

Sejam $1 < p < +\infty$ e $q$ tais que $\frac{1}{p} + \frac{1}{q} = 1$. Se $f \in L^p(X, \mu)$ e $g \in L^q(X, \mu)$, então $f \cdot g \in L^1(X, \mu)$ e

```{math}
:enumerated: false

\|f \cdot g\|_1 \le \|f\|_p \cdot \|g\|_q.
```

:::{admonition} Demonstração
:class: dropdown

Se $\|f\|_p = 0$ ou $\|g\|_q = 0$, o resultado é imediato. Suponhamos então $\|f\|_p > 0$ e $\|g\|_q > 0$.
Aplicando a desigualdade de Young para $a = \frac{|f(x)|}{\|f\|_p}$ e $b = \frac{|g(x)|}{\|g\|_q}$ para cada $x \in X$, obtemos:

```{math}
:enumerated: false

\frac{|f(x)g(x)|}{\|f\|_p \|g\|_q} \le \frac{|f(x)|^p}{p \|f\|_p^p} + \frac{|g(x)|^q}{q \|g\|_q^q}, \quad \forall x \in X.
```

Portanto $fg \in L^1(X, \mu)$ e, pela monotonicidade e linearidade da integral, obtemos

```{math}
:enumerated: false

\frac{1}{\|f\|_p \|g\|_q} \int |fg| \, d\mu \le \frac{1}{p \|f\|_p^p} \int |f|^p \, d\mu + \frac{1}{q \|g\|_q^q} \int |g|^q \, d\mu = \frac{1}{p} \frac{\|f\|_p^p}{\|f\|_p^p} + \frac{1}{q} \frac{\|g\|_q^q}{\|g\|_q^q} = \frac{1}{p} + \frac{1}{q} = 1.
```

Logo, $\int |fg| \, d\mu \le \|f\|_p \|g\|_q$.
:::
::::

Note que quando $p=2$, então $q=2$. Dessa forma, obtemos a **Desigualdade de Cauchy-Schwarz**: Se $f, g \in L^2(X, \mu)$, então

```{math}
:enumerated: false

\left| \int fg \, d\mu \right| \le \int |fg| \, d\mu \le \|f\|_2 \cdot \|g\|_2 = \left( \int |f|^2 \, d\mu \right)^{\frac{1}{2}} \left( \int |g|^2 \, d\mu \right)^{\frac{1}{2}}.
```

:::{admonition} Definição 6
:label: def-funcao-conjugada
:class: note

Seja $f \in L^p(X, \mu)$ não-nula, com $1 < p < +\infty$. Definimos a função conjugada de $f$ como

```{math}
:enumerated: false

f^* := \|f\|_p^{1-p} \text{sgn}(f) |f|^{p-1},
```

onde

```{math}
:enumerated: false

\text{sgn}(f)(x) = \begin{cases} \frac{f(x)}{|f(x)|}, & \text{se } f(x) \neq 0 \\ 0, & \text{se } f(x) = 0 \end{cases}
```
:::

::::{admonition} Lema 2
:label: lemma-funcao-conjugada
:class: important

Se $f \in L^p(X, \mu)$ é uma função não-nula, $1 < p < +\infty$, então $f^* \in L^q(X, \mu)$, em que $q$ é o conjugado de $p$, $\|f^*\|_q = 1$, e $\int f \cdot f^* \, d\mu = \|f\|_p$.

:::{admonition} Demonstração
:class: dropdown

Vejamos inicialmente que $f^* \in L^q(X, \mu)$:

```{math}
:enumerated: false

\int |f^*|^q \, d\mu = \int \left| \|f\|_p^{1-p} \text{sgn}(f) |f|^{p-1} \right|^q d\mu = \|f\|_p^{(1-p)q} \int |f|^{(p-1)q} \, d\mu.
```

Como $\frac{1}{p} + \frac{1}{q} = 1$, temos $q = \frac{p}{p-1} \implies q(p-1) = p$. Assim,

```{math}
:enumerated: false

\int |f^*|^q \, d\mu = \|f\|_p^{-p} \int |f|^p \, d\mu = \|f\|_p^{-p} \|f\|_p^p = 1.
```

Portanto $f^* \in L^q(X, \mu)$ e $\|f^*\|_q = 1$.

Agora, como $f \cdot \text{sgn}(f) = |f|$, temos que

```{math}
:enumerated: false

\int f \cdot f^* \, d\mu = \int f \|f\|_p^{1-p} \text{sgn}(f) |f|^{p-1} \, d\mu = \|f\|_p^{1-p} \int |f|^p \, d\mu = \|f\|_p^{1-p} \|f\|_p^p = \|f\|_p.
```
:::
::::

::::{admonition} Teorema 3 — Desigualdade de Minkowski
:label: thm-minkowski
:class: important

Sejam $1 \le p < +\infty$ e $f, g \in L^p(X, \mu)$. Então $f+g \in L^p(X, \mu)$ e

```{math}
:enumerated: false

\|f+g\|_p \le \|f\|_p + \|g\|_p.
```

:::{admonition} Demonstração
:class: dropdown

O caso $p=1$ já foi feito. Suponhamos então $1 < p < +\infty$. Se $f+g = 0$ $\mu$-q.t.p., a desigualdade é satisfeita. Suponhamos então $\|f+g\|_p > 0$.
Já vimos que $f+g \in L^p(X, \mu)$. Pelo Lema anterior e pela Desigualdade de Hölder, temos que:

```{math}
:enumerated: false

\begin{aligned}
    \|f+g\|_p &= \int (f+g)(f+g)^* \, d\mu = \int f(f+g)^* \, d\mu + \int g(f+g)^* \, d\mu \\
    &\le \int |f(f+g)^*| \, d\mu + \int |g(f+g)^*| \, d\mu \\
    &\le \|f\|_p \cdot \|(f+g)^*\|_q + \|g\|_p \cdot \|(f+g)^*\|_q = \|f\|_p + \|g\|_p,
\end{aligned}
```

pois $\|(f+g)^*\|_q = 1$.
:::
::::

### Lᵖ é um Espaço Normado

:::{admonition} Teorema 4
:label: thm-lp-normado
:class: important

O espaço $L^p(X, \mu)$ é um espaço normado.
:::
