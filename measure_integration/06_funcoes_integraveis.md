---
title: Funções Integráveis
short_title: Funções Integráveis
---

## Consequências do Teorema da Convergência Monótona

::::{admonition} Corolário 1
:label: cor-nonneg-linearity
:class: tip

Sejam $f, g \in \mcal{M}^+(X, \mcal{F})$ e $c \ge 0$. Então $cf + g \in \mcal{M}^+(X, \mcal{F})$ e

```{math}
:enumerated: false

\int (cf + g) \, d\mu = c \int f \, d\mu + \int g \, d\mu.
```

:::{admonition} Demonstração
:class: dropdown

O caso $c = 0$ é imediato. Suponha $c > 0$ e $f, g \in \mcal{M}^+(X, \mcal{F})$. Pelo Teorema de aproximação por funções simples, existem sequências $(\varphi_n)$ e $(\psi_n)$ de funções mensuráveis simples, não-decrescentes, que convergem para $f$ e $g$, respectivamente.
Com isso, a sequência $(c\varphi_n + \psi_n)$ também é simples, não-decrescente e converge pontualmente para $cf + g$.
Desta forma, pela linearidade da integral de funções simples não-negativas e pelo Teorema da Convergência Monótona, obtemos

```{math}
:enumerated: false

\begin{align*}
\int (cf + g) \, d\mu &= \int \lim_{n \to \infty} (c\varphi_n + \psi_n) \, d\mu = 
\lim_{n \to \infty} \int (c\varphi_n + \psi_n) \, d\mu\\
&=
\lim_{n \to \infty} \left( c\int \varphi_n \, d\mu + \int \psi_n \, d\mu \right)
= c\int f \, d\mu + \int g \, d\mu.   
\end{align*}
```
:::
::::

A hipótese da sequência ser não-decrescente é essencial para o Teorema da Convergência Monótona.
Considere em $(\bR, \mcal{M}, m)$ a sequência dada por $f_n = \chi_{[n, n+1]}$. Assim,

```{math}
:enumerated: false

\lim f_n(x) = 0, \forall x \in \bR.
```

Logo, $\int \lim f_n \, dm = 0$.
Por outro lado, $\int f_n \, dm = \int \chi_{[n, n+1]} \, dm = 1$. Logo, $\lim \int f_n \, dm = 1$. Portanto,

```{math}
:enumerated: false

\int \lim f_n \, dm \neq \lim \int f_n \, dm.
```

Na realidade é sempre válida uma desigualdade num contexto mais geral, como veremos a seguir.

::::{admonition} Lema 1 — Fatou
:label: lemma-fatou
:class: important

Seja $(f_n)_{n \in \bN}$ uma sequência em $\mcal{M}^+(X, \mcal{F})$. Então

```{math}
:enumerated: false

\int \liminf f_n \, d\mu \le \liminf \int f_n \, d\mu.
```

:::{admonition} Demonstração
:class: dropdown

Seja $g_m \coloneq \inf_{n \ge m} f_n$. Já vimos que $g_m \in \mcal{M}^+(X, \mcal{F})$ e, por construção, $g_m \le g_{m+1}$, $\forall m \in \bN$.
Além disso, $g_m \le f_n$, $\forall n \ge m$,

```{math}
:enumerated: false

\forall n \ge m, \int g_m \, d\mu \le \int f_n \, d\mu 
\myimplies \int g_m \, d\mu \le \inf_{n \ge m} \int f_n \, d\mu.
```

Como $(g_m)$ é não-decrescente e $\lim g_m = \liminf f_n$, obtemos do Teorema da Convergência Monótona que

```{math}
:enumerated: false

\int \liminf f_n \, d\mu = \int \lim g_m \, d\mu = \lim \int g_m \, d\mu \le \liminf \int f_n \, d\mu.
```
:::
::::

::::{admonition} Corolário 2
:label: cor-zero-iff-zero-integral
:class: tip

Sejam $(X, \mcal{F}, \mu)$ um espaço de medida e $f \in \mcal{M}^+(X, \mcal{F})$. Temos que $f = 0$ $\mu$-q.t.p. se, e somente se, $\int f \, d\mu = 0$.

:::{admonition} Demonstração
:class: dropdown

($\Rightarrow$) Suponha que $f = 0$ $\mu$-q.t.p. Assim, existe $N \in \mcal{F}$ tal que $f(x) = 0, \forall x \in N^c$ e $\mu(N) = 0$.
Desta forma, o conjunto $E = \{x \in X \st f(x) > 0\}$ satisfaz $E \subseteq N$, logo $\mu(E) = 0$.
Considere a sequência $f_n = n \chi_E$. Como $f(x) \le \liminf f_n(x)$, $\forall x \in X$ (já que em $E$, $f_n \to +\infty$ e em $E^c$, $f=0$), pelo Lema de Fatou ({ref}`lemma-fatou`) concluímos que

```{math}
:enumerated: false

0 \le \int f \, d\mu \le \int \liminf f_n \, d\mu \le \liminf \int f_n \, d\mu = \liminf (n \mu(E)) = 0.
```

Portanto $\int f \, d\mu = 0$.

($\Leftarrow$) Suponha que $\int f \, d\mu = 0$. Para cada $n \in \bN$, temos pela Desigualdade de Chebyshev que o conjunto $E_{1/n} = \{x \in X \st f(x) \ge 1/n\}$ satisfaz

```{math}
:enumerated: false

0 \le \mu(E_{1/n}) \le n \int f \, d\mu = 0 \myimplies \mu(E_{1/n}) = 0, \quad \forall n \in \bN.
```

Como $\{x \in X \st f(x) > 0\} = \bigcup_{n \in \bN} E_{1/n}$, segue que $\mu(\{f > 0\}) \le \sum \mu(E_{1/n}) = 0$. Portanto $f = 0$ $\mu$-q.t.p.
:::
::::

::::{admonition} Corolário 3
:label: cor-monotone-ae-convergence
:class: tip

Seja $(X, \mcal{F}, \mu)$ um espaço de medida e $(f_n)_{n \in \bN}$ uma sequência não-decrescente em $\mcal{M}^+(X, \mcal{F})$ que converge pontualmente $\mu$-q.t.p. para $f \in \mcal{M}^+(X, \mcal{F})$. Então

```{math}
:enumerated: false

\int f \, d\mu = \lim \int f_n \, d\mu.
```

:::{admonition} Demonstração
:class: dropdown

Seja $N \in \mcal{F}$ tal que $\mu(N) = 0$ e $\lim f_n(x) = f(x)$, $\forall x \in N^c$.
Assim, a sequência $(f_n \chi_{N^c})$ é uma sequência não-decrescente em $\mcal{M}^+(X, \mcal{F})$ que converge pontualmente para $f \chi_{N^c}$.
Pelo Teorema da Convergência Monótona, temos que

```{math}
:enumerated: false

\int f \chi_{N^c} \, d\mu = \lim \int f_n \chi_{N^c} \, d\mu.
```

Como $\mu(N) = 0$, as funções $f \chi_N$ e $f_n \chi_N$ são nulas $\mu$-q.t.p. Logo, $\int f \chi_N \, d\mu = 0$ e $\int f_n \chi_N \, d\mu = 0$.
Desta forma, como $f = f \chi_N + f \chi_{N^c}$, concluímos que

```{math}
:enumerated: false

\begin{align*}
    \int f \, d\mu &= \int (f \chi_N + f \chi_{N^c}) \, d\mu = \int f \chi_N \, d\mu + \int f \chi_{N^c} \, d\mu \\
    &= 0 + \lim \int f_n \chi_{N^c} \, d\mu = \lim \left( \int f_n \chi_N \, d\mu + \int f_n \chi_{N^c} \, d\mu \right) = \lim \int f_n \, d\mu.
\end{align*}
```
:::
::::

## Funções Integráveis

Seja $(X, \mcal{F}, \mu)$ um espaço de medida. Vimos que uma função $f: X \to \overline{\bR}$ é mensurável se, e somente se, $f^+$ e $f^-$ são mensuráveis, em que $f^+(x) = \max\{f(x), 0\}$ e $f^-(x) = \max\{-f(x), 0\}$.
Além disso, vimos que $f = f^+ - f^-$ e $|f| = f^+ + f^-$. Assim, $f^+ = \frac{|f| + f}{2}$ e $f^- = \frac{|f| - f}{2}$. Note que $f^+$ e $f^-$ são não-negativas.

:::{admonition} Definição 1 — Função integrável
:label: def-integrable-function
:class: note

Seja $(X, \mcal{F}, \mu)$ um espaço de medida e $f \in \mcal{M}(X, \mcal{F})$. Dizemos que $f$ é **integrável** se tanto $f^+$ quanto $f^-$ possuírem integrais finitas. Neste caso, definimos a integral de $f$ com respeito a $\mu$ por

```{math}
:enumerated: false

\int f \, d\mu \coloneq \int f^+ \, d\mu - \int f^- \, d\mu.
```

Se $E \in \mcal{F}$, definimos $\int_E f \, d\mu \coloneq \int_E f^+ \, d\mu - \int_E f^- \, d\mu$. Denotaremos por $L^1(X, \mcal{F}, \mu)$ o espaço das funções mensuráveis integráveis.
:::

Na definição acima, escrevemos $f$ como a diferença entre $f^+$ e $f^-$, ambas não-negativas e com integral finita. Vejamos que a integral de $f$ independe da decomposição de $f$.
Sejam $f_1, f_2$ funções mensuráveis não-negativas tais que suas integrais são finitas e $f = f_1 - f_2$.
Como $f = f^+ - f^-$, temos que $f^+ - f^- = f_1 - f_2 \myimplies f^+ + f_2 = f_1 + f^-$.
Como cada termo é não-negativo, pelos resultados vistos anteriormente temos que

```{math}
:enumerated: false

\int f^+ \, d\mu + \int f_2 \, d\mu = \int (f^+ + f_2) \, d\mu = \int (f_1 + f^-) \, d\mu = \int f_1 \, d\mu + \int f^- \, d\mu.
```

Agora, da finitude das integrais acima, obtemos $\int f^+ \, d\mu - \int f^- \, d\mu = \int f_1 \, d\mu - \int f_2 \, d\mu$.

::::{admonition} Teorema 1
:label: thm-integrable-iff-abs-integrable
:class: important

Sejam $(X, \mcal{F}, \mu)$ um espaço de medida e $f \in \mcal{M}(X, \mcal{F})$. A função $f$ é integrável se, e somente se, $|f|$ é integrável. Neste caso, vale

```{math}
:enumerated: false

\left| \int f \, d\mu \right| \le \int |f| \, d\mu.
```

:::{admonition} Demonstração
:class: dropdown

($\Rightarrow$) Se $f$ é integrável, então $f^+$ e $f^-$ possuem integral finita. Como $|f| = f^+ + f^-$, temos pela monotonicidade da integral para funções não-negativas que

```{math}
:enumerated: false

\int |f| \, d\mu = \int (f^+ + f^-) \, d\mu = \int f^+ \, d\mu + \int f^- \, d\mu < +\infty.
```

Logo $|f|$ é integrável.

($\Leftarrow$) Suponha que $|f|$ seja integrável. Como $f^+, f^-$ e $|f|$ são não-negativas, temos que $0 \le f^+ \le |f|$ e $0 \le f^- \le |f|$.
Assim, novamente pela monotonicidade da integral,

```{math}
:enumerated: false

0 \le \int f^+ \, d\mu \le \int |f| \, d\mu < +\infty \quad \text{e} \quad 0 \le \int f^- \, d\mu \le \int |f| \, d\mu < +\infty.
```

Portanto $f$ é integrável.

Por fim, vemos que

```{math}
:enumerated: false

\begin{align*}
 \left| \int f \, d\mu \right| 
  &= \left| \int f^+ \, d\mu - \int f^- \, d\mu \right| 
  \le \left| \int f^+ \, d\mu \right| + \left| \int f^- \, d\mu \right|\\ 
  &= \int f^+ \, d\mu + \int f^- \, d\mu = \int (f^+ + f^-) \, d\mu = \int |f| \, d\mu. 
\end{align*}
```
:::
::::

::::{admonition} Corolário 4
:label: cor-integrable-domination
:class: tip

Sejam $f, g \in \mcal{M}(X, \mcal{F})$. Se $g$ é integrável e $|f| \le |g|$, então $f$ é integrável e $\int |f| \, d\mu \le \int |g| \, d\mu$.

:::{admonition} Demonstração
:class: dropdown

Como $g$ é integrável, então $|g|$ é integrável. Assim, com $|f| \le |g|$, temos que

```{math}
:enumerated: false

\int |f| \, d\mu \le \int |g| \, d\mu < +\infty.
```

Logo $|f|$ é integrável e, portanto, $f$ é integrável.
:::
::::

*Obs:* O resultado mantém-se válido se supormos $|f| \le |g|$ $\mu$-q.t.p. (ver Lista 3).

### Linearidade da Integral em L¹

::::{admonition} Proposição 1
:label: prop-l1-linearity
:class: important

Sejam $(X, \mcal{F}, \mu)$ um espaço de medida, $f, g \in L^1(X, \mcal{F}, \mu)$ e $c \in \bR$. Então $cf$ e $f+g$ são integráveis e vale

```{math}
:enumerated: false

\int cf \, d\mu = c \int f \, d\mu, \quad \int (f+g) \, d\mu = \int f \, d\mu + \int g \, d\mu.
```

:::{admonition} Demonstração
:class: dropdown

Se $c = 0$, então $cf = 0$ e, portanto, $\int cf \, d\mu = 0 = 0 \int f \, d\mu$.
Se $c > 0$:

```{math}
:enumerated: false

(cf)^+ = \frac{|cf| + cf}{2} = c \left( \frac{|f| + f}{2} \right) = c f^+ \quad \text{e} \quad (cf)^- = \frac{|cf| - cf}{2} = c \left( \frac{|f| - f}{2} \right) = c f^-.
```

Assim, pelas propriedades de integrais não-negativas, $(cf)^+$ e $(cf)^-$ possuem integral finita e

```{math}
:enumerated: false

\begin{align*}
  \int cf \, d\mu &= \int (cf)^+ \, d\mu - \int (cf)^- \, d\mu 
  = \int c f^+ \, d\mu - \int c f^- \, d\mu \\
  &= c \left( \int f^+ \, d\mu - \int f^- \, d\mu \right) = c \int f \, d\mu. 
\end{align*}
```

Se $c < 0$:

```{math}
:enumerated: false

(cf)^+ = \frac{|cf| + cf}{2} = \frac{-c|f| + cf}{2} = -c \left( \frac{|f| - f}{2} \right) = -c f^-
```

e

```{math}
:enumerated: false

\quad (cf)^- = \frac{|cf| - cf}{2} = \frac{-c|f| - cf}{2} = -c \left( \frac{|f| + f}{2} \right) = -c f^+.
```

Logo, $(cf)^+$ e $(cf)^-$ possuem integral finita e

```{math}
:enumerated: false

\begin{align*}
  \int cf \, d\mu &= \int (cf)^+ \, d\mu - \int (cf)^- \, d\mu 
  = \int -cf^- \, d\mu - \int -cf^+ \, d\mu\\
  &= c \left( \int f^+ \, d\mu - \int f^- \, d\mu \right) = c \int f \, d\mu.  
\end{align*}
```

Partimos agora para a soma. Como $f, g$ são integráveis, então $|f|, |g|$ são integráveis. Como $|f+g| \le |f| + |g|$ e a integral de $|f| + |g|$ é finita, segue do corolário anterior ({ref}`cor-integrable-domination`) que $f+g$ é integrável.

Por fim, temos que $f+g = (f^+ - f^-) + (g^+ - g^-) = (f^+ + g^+) - (f^- + g^-)$.
Daí obtemos que $(f+g)^+ + f^- + g^- = (f+g)^- + f^+ + g^+$.
Como todas as funções são não-negativas, segue que

```{math}
:enumerated: false

\begin{align*}
  \int (f+g) \, d\mu &=  \int (f+g)^+ \, d\mu - \int (f+g)^- \, d\mu\\
    &= \int f^+ \, d\mu  + \int g^+ \, d\mu - \int f^- \, d\mu - \int g^- \, d\mu \\
     &= \int f \, d\mu + \int g \, d\mu.
\end{align*}
```
:::
::::

### O Teorema da Convergência Dominada

::::{admonition} Teorema 2 — Convergência Dominada
:label: thm-dominated-convergence
:class: important

Sejam $(X, \mcal{F}, \mu)$ um espaço de medida e $(f_n)$ uma sequência de funções em $L^1(X, \mcal{F}, \mu)$ que converge $\mu$-q.t.p. para uma função mensurável $f$. Se existir uma função integrável $g$ tal que $|f_n| \le g$ $\mu$-q.t.p., $\forall n \in \bN$, então $f$ é integrável e

```{math}
:enumerated: false

\int f \, d\mu = \lim_{n \to \infty} \int f_n \, d\mu.
```

:::{admonition} Demonstração
:class: dropdown

Redefinindo $f_n, g$ e $f$ num conjunto de medida nula, podemos supor sem perda de generalidade que $f_n$ converge pontualmente para $f$ e $|f_n| \le g$, $\forall x \in X$ (ver Lista 3).

Como $f_n$ converge para $f$ e $|f_n| \le g$, $\forall n \in \bN$, então $|f| \le g$. Assim, tanto $f_n$ quanto $f$ são integráveis, $\forall n \in \bN$.
Para cada $n \in \bN$, temos que $g - f_n$ e $g + f_n$ são mensuráveis não-negativas. Pelo Lema de Fatou ({ref}`lemma-fatou`), temos que

```{math}
:enumerated: false

\begin{align*}
  \int g \, d\mu - \int f \, d\mu &= \int (g - f) \, d\mu = \int \liminf (g - f_n) \, d\mu\\ 
  &\le \liminf \int (g - f_n) \, d\mu = \int g \, d\mu - \limsup \int f_n \, d\mu. 
\end{align*}
```

Também,

```{math}
:enumerated: false

\begin{align*}
  \int g \, d\mu + \int f \, d\mu &= \int (g + f) \, d\mu = \int \liminf (g + f_n) \, d\mu\\
  &\le \liminf \int (g + f_n) \, d\mu = \int g \, d\mu + \liminf \int f_n \, d\mu.  
\end{align*}
```

Como $g$ é integrável, podemos subtrair $\int g \, d\mu$ das desigualdades, obtendo:

```{math}
:enumerated: false

\limsup \int f_n \, d\mu \le \int f \, d\mu \le \liminf \int f_n \, d\mu.
```

Portanto, existe o limite de $\int f_n \, d\mu$ e $\lim_{n \to \infty} \int f_n \, d\mu = \int f \, d\mu$.
:::
::::
