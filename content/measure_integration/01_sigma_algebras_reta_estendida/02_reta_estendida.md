---
title: A Reta Estendida
short_title: Reta Estendida
---

## A Reta Estendida

No que se segue, será conveniente a utilização de $+\infty$ e $-\infty$ como valores que possam ser assumidos por funções.

:::{definicao} 1.4 (Reta estendida)
:label: def-extended-line

A coleção

```{math}
:enumerated: false

\xbR \coloneq \bR \cup \{+\infty, -\infty\}
```

é chamada de **sistema numérico real estendido** ou simplesmente **reta estendida**. Como usual,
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
e é chamada de **álgebra de Borel estendida**.

## Funções Mensuráveis na Reta Estendida

:::{definicao} 1.5 (Funções mensuráveis na reta estendida)
:label: def-extended-measurable

Dizemos que $f:(X,\mcal{F}) \rightarrow \xbR$ é **mensurável** se $\set{x \in X \st f(x) > \alpha} \in \mcal F$, $\forall \alpha \in \bR$.
Denotamos por $\mcal{M}(X,\mcal{F})$ o conjunto das funções que assumem valores na reta estendida mensuráveis.
:::

Note que se $f \in \mcal{M}(X,\mcal{F})$, então

```{math}
:enumerated: false

\set{x \in X \st f(x) = +\infty} = \bigcap_{n=1}^{+\infty} \set{x \in X \st f(x) > n} \in \mcal{F}
```

```{math}
:enumerated: false

\set{x \in X \st f(x) = -\infty} = \left[\bigcup_{n=1}^{+\infty} \set{x \in X \st f(x) > -n}\right]^c \in \mcal{F}
```

::::{lema} 1.2
:label: lemma-extended-measurable

Uma função $f: (X,\mcal{F}) \rightarrow \xbR$ é mensurável se, e somente se, os conjuntos $A = \set{x \in X \st f(x) = +\infty}$ e $B = \set{x \in X \st f(x) = -\infty}$ pertencem à $\mcal{F}$ e a função $f_1: (X,\mcal{F}) \rightarrow \bR$ definida por

```{math}
:enumerated: false

f_1(x) = \begin{cases} f(x), & x \in (A \cup B)^c \\ 0, & x \in A \cup B \end{cases}
```

é mensurável.

:::{demonstracao}

($\Rightarrow$) Como vimos, $A, B \in \mcal{F}$; resta apenas verificar que $f_1$ é mensurável. Seja $\alpha \in \bR$.
Note que, como $f = +\infty$ em $A$ e $f = -\infty$ em $B$, temos sempre $A \subseteq \set{x \in X \st f(x) > \alpha}$ e $\set{x \in X \st f(x) > \alpha} \cap B = \emptyset$. Assim,

se $\alpha \ge 0$,

```{math}
:enumerated: false

\set{x \in X \st f_1(x) > \alpha} = \set{x \in X \st f(x) > \alpha} \cap A^c \in \mcal{F};
```

se $\alpha < 0$,

```{math}
:enumerated: false

\set{x \in X \st f_1(x) > \alpha} = \set{x \in X \st f(x) > \alpha} \cup B \in \mcal{F}.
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

\set{x \in X \st f(x) > \alpha} = \set{x \in X \st f_1(x) > \alpha} \cap B^c \in \mcal{F}
```

Portanto $f$ é mensurável.
:::
::::

:::{corolario} 1.3
:label: cor-extended-closure

Se $f \in \mcal{M}(X,\mcal{F})$, então $cf, f^2, |f|, f^+, f^- \in \mcal{M}(X,\mcal{F})$.
:::

Note que se $f, g \in \mcal{M}(X,\mcal{F})$, a função $f + g$ não está bem definida em

```{math}
:enumerated: false

\begin{aligned}
&E_1 = \set{x \in X \st f(x)=+\infty\text{ e } g(x)=-\infty},\\
&E_2 = \set{x \in X \st f(x) = -\infty \text{ e } g(x) = + \infty}.
\end{aligned}
```

Neste caso, definimos $f+g: (X,\mcal{F}) \rightarrow \xbR$ como

```{math}
:enumerated: false

(f+g)(x) = \begin{cases} f(x) + g(x), & x \in (E_1 \cup E_2)^c \\ 0, & x \in E_1 \cup E_2 \end{cases}
```

Do [Lema 1.2](#lemma-extended-measurable), segue que $f+g \in \mcal{M}(X,\mcal{F})$.

::::{lema} 1.3
:label: lemma-extended-sup-inf

Seja $(f_n)_{n \in \bN}$ uma sequência em $\mcal{M}(X,\mcal{F})$. Então as funções

```{math}
:enumerated: false

\inf_n f_n, \quad \sup_n f_n, \quad \liminf_n f_n, \quad \limsup_n f_n
```

pertencem a $\mcal{M}(X,\mcal{F})$.

:::{demonstracao}

Dado $\alpha \in \bR$, temos que

```{math}
:enumerated: false

\set{x \in X \st \sup f_n(x) > \alpha} = \bigcup_{n=1}^{\infty} \set{x \in X \st f_n(x) > \alpha} \in \mcal{F},
```

logo $\sup f_n$ é mensurável. Pelo [Lema 1.1](#lemma-measurable-characterization), como

```{math}
:enumerated: false

\set{x \in X \st \inf f_n(x) \ge \alpha} = \bigcap_{n=1}^{+\infty} \set{x \in X \st f_n(x) \ge \alpha} \in \mcal{F},
```

temos $\inf f_n$ mensurável.

Para $\liminf$ e $\limsup$, defina $g_m(x) \coloneq \inf_{n \ge m} f_n(x)$ e $h_m(x) \coloneq \sup_{n \ge m} f_n(x)$. Como $(f_n)_{n \ge m}$ é, para cada $m$ fixado, uma sequência em $\mcal{M}(X,\mcal{F})$, segue pelos mesmos argumentos acima que cada $g_m$ e cada $h_m$ são mensuráveis. Logo,

```{math}
:enumerated: false

\liminf f_n(x) = \sup_{m \ge 1} g_m(x) \quad \text{e} \quad \limsup f_n(x) = \inf_{m \ge 1} h_m(x)
```

são mensuráveis.
:::
::::

::::{corolario} 1.4
:label: cor-extended-pointwise-limit

Se $(f_n)$ é uma sequência em $\mcal{M}(X,\mcal{F})$ que converge pontualmente para $f:X \rightarrow \xbR$,
então $f \in \mcal{M}(X,\mcal{F})$.

:::{demonstracao}

Basta $f(x) = \lim f_n(x) = \liminf f_n(x) = \limsup f_n(x)$.
:::
::::

Vejamos que $\mcal{M}(X,\mcal{F})$ é fechado para multiplicação.
Sejam $f \in \mcal{M}(X,\mcal{F})$ e $n \in \bN$. Considere o truncamento de $f$, $f_n: X \rightarrow \bR$, definido por

```{math}
:enumerated: false

f_n(x) = \begin{cases} -n, & f(x) < -n \\ f(x), & -n \le f(x) \le n \\ n, & f(x) > n \end{cases}
```

Note que $f_n$ é mensurável, $\forall n \in \bN$. Definindo de maneira análoga o truncamento de 
$g$ como sendo $g_m$, temos $g_m$ mensurável,
 para cada $m \in \bN$, e,
por conseguinte $f_n \cdot g_m$ mensurável, $\forall n, m \in \bN$. Mais ainda, dados $f = \lim f_n$ e $g = \lim g_m$, 
segue do [corolário 1.4](#cor-extended-pointwise-limit) que $f, g \in \mcal M (X, \mcal F)$.

Assim, aplicando duas vezes o [corolário 1.4](#cor-extended-pointwise-limit), para cada $m \in \bN$ fixado, temos que $f(x)g_m(x) = \lim\limits_{n \rightarrow \infty} f_n(x)g_m(x)$, portanto, $f \cdot g_m \in \mcal{M}(X,\mcal{F})$.
Finalmente, já que $f(x)g(x) = \lim\limits_{m \rightarrow \infty} f(x)g_m(x)$, temos $f \cdot g \in \mcal{M}(X,\mcal{F})$.

::::{teorema} 1.1 (Aproximação por funções simples)
:label: thm-simple-approximation
:destaque: true

Seja $f$ uma função não negativa em $\mcal{M}(X,\mcal{F})$. Existe uma sequência $(\varphi_n)_{n \in \bN}$ em $\mcal{M}(X,\mcal{F})$ tal que:

:::{div}
:class: roman-list

1. (thm-simple-approximation-i)=
   $0 \le \varphi_n(x) \le \varphi_{n+1}(x)$, $\forall x \in X$, $n \in \bN$;
2. (thm-simple-approximation-ii)=
   $\lim_{n \rightarrow \infty} \varphi_n(x) = f(x)$, $\forall x \in X$;
3. (thm-simple-approximation-iii)=
   cada $\varphi_n(x)$ assume apenas um número finito de valores (função simples).
:::

:::{demonstracao}

Fixemos $n \in \bN$ e vamos construir $\varphi_n$. Para cada $k \in \{0, 1, \dots, n2^n - 1\}$, considere o conjunto

```{math}
:enumerated: false

E_k^{(n)} \coloneq \set{x \in X \st k \cdot 2^{-n} \le f(x) < (k+1) \cdot 2^{-n}}
```

e para $k = n2^n$,

```{math}
:enumerated: false

E_k^{(n)} \coloneq \set{x \in X \st n \le f(x)}
```

Como $f$ é mensurável, cada $E_k^{(n)} \in \mcal{F}$. Além disso, são disjuntos e $\bigcup_{k=0}^{n2^n} E_k^{(n)} = X$.
Definindo

```{math}
:enumerated: false

\begin{aligned}
\varphi_n: X &\rightarrow \bR\\
x &\mapsto \sum_{k=0}^{n2^n} k \cdot 2^{-n} \chi_{E_k^{(n)}}(x),
\end{aligned}
```
temos que cada $\varphi_n$ é mensurável e o item [(iii)](#thm-simple-approximation-iii) é satisfeito.

Para efeitos de visualização dos conjuntos $E_k^{(n)}$, calculamos as partições considerando os casos $n=1$ e $n=2$ abaixo:

Para $n=1$:

```{math}
:enumerated: false

\begin{aligned}
E_0^{(1)} &= \set{x \in X \st 0 \le f(x) < 1/2}, \\
E_1^{(1)} &= \set{x \in X \st 1/2 \le f(x) < 1}, \\
E_2^{(1)} &= \set{x \in X \st 1 \le f(x)}.
\end{aligned}
```

Para $n=2$:

```{math}
:enumerated: false

\begin{aligned}
E_0^{(2)} &= \set{x \in X \st 0 \le f(x) < 1/4}, \\
E_1^{(2)} &= \set{x \in X \st 1/4 \le f(x) < 1/2}, \\
E_2^{(2)} &= \set{x \in X \st 1/2 \le f(x) < 3/4},
\end{aligned}
```

```{math}
:enumerated: false

\begin{aligned}
E_3^{(2)} &= \set{x \in X \st 3/4 \le f(x) < 1}, \\
E_4^{(2)} &= \set{x \in X \st 1 \le f(x) < 5/4}, \\
E_5^{(2)} &= \set{x \in X \st 5/4 \le f(x) < 3/2},
\end{aligned}
```

```{math}
:enumerated: false

\begin{aligned}
E_6^{(2)} &= \set{x \in X \st 3/2 \le f(x) < 7/4}, \\
E_7^{(2)} &= \set{x \in X \st 7/4 \le f(x) < 2}, \\
E_8^{(2)} &= \set{x \in X \st 2 \le f(x)}.
\end{aligned}
```

Daqui, verificaremos os itens [(i)](#thm-simple-approximation-i) e [(ii)](#thm-simple-approximation-ii). 
Para verificar [(i)](#thm-simple-approximation-i), dado $x \in E_k^{(n)}$, 
dividiremos a demonstração nos casos $k < n2^n$ e $k = n2^n$. Se $k < n2^n$, então

```{math}
:enumerated: false

k \cdot 2^{-n} \le f(x) < (k+1) \cdot 2^{-n},
```
isto é,

```{math}
:enumerated: false

(2k) \cdot 2^{-(n+1)} \le f(x) < (2k+2) \cdot 2^{-(n+1)}.

```

Desse modo, $x \in X$ é elemento de $E_{2k}^{(n+1)}$ ou $E_{2k+1}^{(n+1)}$.

Se $x \in E_{2k}^{(n+1)}$, segue que

```{math}
:enumerated: false

\varphi_{n+1}(x) = (2k) \cdot 2^{-(n+1)} = k \cdot 2^{-n} = \varphi_n(x).
```

Por outro lado, se $x \in E_{2k+1}^{(n+1)}$, segue que

```{math}
:enumerated: false

\varphi_{n+1}(x) = (2k+1) \cdot 2^{-(n+1)} > k \cdot 2^{-n} = \varphi_n(x).
```

No caso $k = n2^n$, temos $x \in E_{k}^{(n)}$ com $\varphi_n(x) = n$.
Assim, $\varphi_{n+1}(x) \ge n = \varphi_n(x)$.
Portanto, $0 \le \varphi_n(x) \le \varphi_{n+1}(x), \forall x \in X$.

Por fim, para verificar [(ii)](#thm-simple-approximation-ii), se $f(x) < +\infty$, então existe $M \in \bN$
tal que $f(x) < M$. Note que para $n \ge M$,

```{math}
:enumerated: false

k \cdot 2^{-n} \le f(x) < (k+1) \cdot 2^{-n} \implies 0 \le f(x) - \varphi_n(x) < 2^{-n}
```

Tomando $n \rightarrow +\infty$, obtemos $\lim \varphi_n(x) = f(x)$.

Se $f(x) = +\infty$, então $\varphi_n(x) = n, \forall n \in \bN$, logo $\lim \varphi_n(x) = +\infty = f(x)$.
:::
::::

Para tornar mais tangível a construção acima, a figura abaixo ilustra $\varphi_1, \varphi_2, \varphi_3$ aproximando a função não negativa $f(x) = \cos(\pi x) + 1$.

:::{dropdown} Ver código

```python
import numpy as np
import matplotlib.pyplot as plt

x_max = 3.0
y_max = 2.6


def f(x):
    return np.cos(np.pi * x) + 1


def phi_n(n, x):
    step = 2.0 ** (-n)
    cutoff = n
    val = f(x)
    quantized = np.floor(val / step) * step
    return np.where(val >= cutoff, cutoff, quantized)


fig, axes = plt.subplots(1, 3, figsize=(9, 3))

x_smooth = np.linspace(0, x_max, 600)
x_fine = np.linspace(0, x_max, 2000)

titles = [
    "φ₁ (passo 1/2, corte em 1)",
    "φ₂ (passo 1/4, corte em 2)",
    "φ₃ (passo 1/8, corte em 3)",
]

for ax, n, title in zip(axes, [1, 2, 3], titles):
    ax.plot(x_smooth, f(x_smooth), linewidth=2, label="f(x)")
    ax.step(x_fine, phi_n(n, x_fine), where="post", linestyle="--", linewidth=2, label=f"φ{n}(x)")

    ax.set_xlim(0, x_max)
    ax.set_ylim(0, y_max)
    ax.set_title(title, fontsize=10)
    ax.set_xlabel("x")
    ax.grid(True, alpha=0.3)
    ax.legend(fontsize=8)

fig.tight_layout()
fig.savefig("simple-function-approximation.svg", bbox_inches="tight")
```
:::

:::{figure} ../../../_static/img/simple-function-approximation.svg
:label: fig-simple-function-approximation
:width: 100%
:::
