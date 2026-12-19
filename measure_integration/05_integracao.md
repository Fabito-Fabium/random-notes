---
title: Integração de Funções Mensuráveis Não-Negativas
short_title: Integração
---

## Integração

### Funções Simples

Seja $(X, \mcal{F}, \mu)$ um espaço de medida. Denotaremos por $\mcal{M}(X, \mcal{F})$ o espaço das funções $X \rightarrow \overline{\bR}$ mensuráveis e por $\mcal{M}^+(X, \mcal{F})$ o conjunto das funções em $\mcal{M}(X, \mcal{F})$ que assumem valores não-negativos.

:::{admonition} Definição 1 — Função simples
:label: def-simple-function
:class: note

Dizemos que uma função $\varphi: X \rightarrow \bR$ é **simples** se ela assume apenas um número finito de valores. Neste caso, ela pode ser escrita na forma

```{math}
:enumerated: false

\varphi = \sum_{j=1}^n a_j \chi_{E_j}, \quad \text{em que } a_j \in \bR \text{ e } E_j \in \mcal{F}.
```

Dentre as representações de $\varphi$, existe uma **única representação padrão**, em que cada $a_j$ são distintos e os conjuntos $E_j$ são disjuntos com $X = \bigcup_{j=1}^n E_j$.
:::

:::{admonition} Definição 2 — Integral de função simples
:label: def-integral-simple-function
:class: note

Seja $\varphi \in \mcal{M}^+(X, \mcal{F})$ uma função simples com representação padrão $\varphi = \sum_{j=1}^n a_j \chi_{E_j}$. Definimos a **integral de $\varphi$ com respeito a $\mu$** como

```{math}
:enumerated: false

\int_X \varphi \, d\mu = \sum_{j=1}^n a_j \mu(E_j) \in \overline{\bR}.
```
:::

Lembremos das convenções em $\overline{\bR}$: $x + (+\infty) = (+\infty) + x = +\infty$, e $x \cdot (+\infty) = (+\infty) \cdot x = +\infty$ se $x > 0$, bem como $0 \cdot (+\infty) = (+\infty) \cdot 0 = 0$.

:::::{admonition} Proposição 1
:label: prop-simple-integral-properties
:class: important

Sejam $\varphi, \psi \in \mcal{M}^+(X, \mcal{F})$ funções simples. Então:

:::{div}
:class: alpha-list

1. $\int c \varphi \, d\mu = c \int \varphi \, d\mu$, $\forall c \ge 0$;
2. $\int (\varphi + \psi) \, d\mu = \int \varphi \, d\mu + \int \psi \, d\mu$;
3. Se $\varphi \le \psi$, então $\int \varphi \, d\mu \le \int \psi \, d\mu$;
4. A aplicação $\lambda: \mcal{F} \rightarrow \overline{\bR}$ dada por $\lambda(E) \coloneq \int \varphi \chi_E \, d\mu$ é uma medida em $(X, \mcal{F})$.
:::

::::{admonition} Demonstração
:class: dropdown

:::{div}
:class: alpha-list

1. Se $c = 0$, então $c\varphi = 0$ e pela convenção $0 \cdot (+\infty) = 0$, a igualdade é satisfeita. Se $c > 0$ e $\varphi = \sum_{j=1}^n a_j \chi_{E_j}$ é a representação padrão de $\varphi$, então $c\varphi = \sum_{j=1}^n (ca_j) \chi_{E_j}$ também é uma representação padrão, pois os números $ca_j$ são distintos e os conjuntos $E_j$ são disjuntos. Assim,

   ```{math}
   :enumerated: false

   \int c\varphi \, d\mu = \sum_{j=1}^n (ca_j) \mu(E_j) = c \sum_{j=1}^n a_j \mu(E_j) = c \int \varphi \, d\mu.
   ```

2. Sejam $\varphi = \sum_{j=1}^n a_j \chi_{E_j}$ e $\psi = \sum_{k=1}^m b_k \chi_{F_k}$ as representações padrões. Como eles são partições de $X$, $E_j = E_j \cap X = E_j \cap \bigcup_{k=1}^m F_k = \bigcup_{k=1}^m (E_j \cap F_k)$. Analogamente, $F_k = \bigcup_{j=1}^n (E_j \cap F_k)$. Logo,

   ```{math}
   :enumerated: false

   \chi_{E_j} = \sum_{k=1}^m \chi_{E_j \cap F_k} \quad \text{e} \quad \chi_{F_k} = \sum_{j=1}^n \chi_{E_j \cap F_k}.
   ```

   Assim, $\varphi = \sum_{j=1}^n \sum_{k=1}^m a_j \chi_{E_j \cap F_k}$ e $\psi = \sum_{j=1}^n \sum_{k=1}^m b_k \chi_{E_j \cap F_k}$. Portanto,

   ```{math}
   :enumerated: false

   \varphi + \psi = \sum_{j=1}^n \sum_{k=1}^m (a_j + b_k) \chi_{E_j \cap F_k}.
   ```

   Essa forma não é necessariamente a representação padrão de $\varphi + \psi$, pois os valores $(a_j + b_k)$ não são necessariamente distintos. Portanto, considere a sequência $\{c_h\}_{h=1}^p$ que consiste dos valores distintos do conjunto $\{a_j + b_k \st j, k = 1, \cdots, m\}$ e seja $\{G_h\}_{h=1}^p$ definido por $G_h = \bigcup\limits_{j, k \in J_h} E_j \cap F_k$, onde $J_h = \{j,k = 1, \cdots, m \st a_j + b_k = c_h\}$. Assim, $\varphi + \psi = \sum_{h= 1}^p c_h \chi_{G_h}$ é uma representação padrão de $\varphi + \psi$. Sendo assim,

   ```{math}
   :enumerated: false

   \begin{align*}
     \int (\varphi + \psi) \, d\mu &= \sum_{h=1}^p c_h \mu(G_h) =
       \sum_{h=1}^p c_h \mu\parth{\bigcup_{j, k \in J_h} E_j \cap F_k} \\
       &= \sum_{h=1}^p  \sum_{j, k \in J_h} c_h \mu(E_j \cap F_k)=
       \sum_{j=1}^n \sum_{k=1}^m (a_j + b_k) \mu(E_j \cap F_k) \\
       &= \sum_{j=1}^n \sum_{k=1}^m a_j \mu(E_j \cap F_k) + \sum_{k=1}^m \sum_{j=1}^n b_k \mu(E_j \cap F_k) \\
       &= \sum_{j=1}^n a_j \mu\left(\bigcup_{k=1}^m E_j \cap F_k\right) + \sum_{k=1}^m b_k \mu\left(\bigcup_{j=1}^n E_j \cap F_k\right) \\
       &= \sum_{j=1}^n a_j \mu(E_j) + \sum_{k=1}^m b_k \mu(F_k) = \int \varphi \, d\mu + \int \psi \, d\mu.
   \end{align*}
   ```

3. Se $\varphi \le \psi$, temos que $a_j \le b_k$ sempre que $E_j \cap F_k \neq \emptyset$. Assim,

   ```{math}
   :enumerated: false

   \int \varphi \, d\mu = \sum_{j=1}^n a_j \mu(E_j) = \sum_{j=1}^n \sum_{k=1}^m a_j \mu(E_j \cap F_k) \le \sum_{j=1}^n \sum_{k=1}^m b_k \mu(E_j \cap F_k) = \sum_{k=1}^m b_k \mu(F_k) = \int \psi \, d\mu.
   ```

4. Sendo $\varphi = \sum_{j=1}^n a_j \chi_{E_j}$ a representação padrão de $\varphi$, temos que

   ```{math}
   :enumerated: false

   \lambda(E) = \int \varphi \chi_E \, d\mu = \int \left( \sum_{j=1}^n a_j \chi_{E_j \cap E} \right) d\mu = \sum_{j=1}^n a_j \mu(E_j \cap E).
   ```

   Como $\mu$ é uma medida, a combinação linear não-negativa de medidas também é uma medida.
:::
::::
:::::

**Exemplo:** Seja $(\bR, \mcal{M}, m)$ o espaço de medida de Lebesgue e considere a função de Dirichlet $\varphi: \bR \rightarrow \bR$ dada por

```{math}
:enumerated: false

\varphi(x) = \begin{cases} 
1, & x \in \mbb{Q} \\ 
0, & x \in \bR \setminus \mbb{Q} 
\end{cases}
```

Assim, $\varphi = 1 \cdot \chi_{\mbb{Q}} + 0 \cdot \chi_{\bR \setminus \mbb{Q}}$. Logo, $\int \varphi \, dm = 1 \cdot m(\mbb{Q}) + 0 \cdot m(\bR \setminus \mbb{Q}) = 1 \cdot 0 + 0 \cdot (+\infty) = 0$.

### Funções Mensuráveis Não-Negativas

:::{admonition} Definição 3 — Integral de função não-negativa
:label: def-integral-nonnegative
:class: note

Seja $(X, \mcal{F}, \mu)$ um espaço de medida e $f \in \mcal{M}^+(X, \mcal{F})$. Definimos a **integral de $f$ com respeito a $\mu$** como

```{math}
:enumerated: false

\int_X f \, d\mu \coloneq \sup \left\{ \int_X \varphi \, d\mu \st \varphi \in \mcal{M}^+(X, \mcal{F}) \text{ é simples e } 0 \le \varphi(x) \le f(x), \forall x \in X \right\} \in \overline{\bR}.
```

Para $E \in \mcal{F}$, definimos a integral de $f$ sobre $E$ com respeito a $\mu$ como

```{math}
:enumerated: false

\int_E f \, d\mu \coloneq \int_X f \chi_E \, d\mu.
```
:::

:::::{admonition} Proposição 2
:label: prop-integral-monotonicity
:class: important

Seja $(X, \mcal{F}, \mu)$ um espaço de medida.

:::{div}
:class: alpha-list

1. Se $f, g \in \mcal{M}^+(X, \mcal{F})$ e $f \le g$ em $X$, então $\int f \, d\mu \le \int g \, d\mu$;
2. Se $E, F \in \mcal{F}$ e $E \subseteq F$, então $\int_E f \, d\mu \le \int_F f \, d\mu$.
:::

::::{admonition} Demonstração
:class: dropdown

:::{div}
:class: alpha-list

1. Segue diretamente das propriedades de supremo, já que qualquer função simples $\varphi \le f$ também satisfaz $\varphi \le g$.

2. Como $E \subseteq F$, então $\chi_E \le \chi_F$, portanto $f\chi_E \le f\chi_F$. Do item (a), concluímos que

   ```{math}
   :enumerated: false

   \int_E f \, d\mu = \int f\chi_E \, d\mu \le \int f\chi_F \, d\mu = \int_F f \, d\mu.
   ```
:::
::::
:::::

::::{admonition} Proposição 3 — Desigualdade de Chebyshev
:label: prop-chebyshev
:class: important

Seja $(X, \mcal{F}, \mu)$ um espaço de medida, $f \in \mcal{M}^+(X, \mcal{F})$ e $\lambda > 0$. Considere $E_\lambda = \{x \in X \st f(x) \ge \lambda\}$. Então

```{math}
:enumerated: false

\mu(E_\lambda) \le \frac{1}{\lambda} \int f \, d\mu.
```

:::{admonition} Demonstração
:class: dropdown

Considere a função simples $\lambda \chi_{E_\lambda} \in \mcal{M}^+(X, \mcal{F})$. Note que $\lambda \chi_{E_\lambda}(x) \le f(x)$, $\forall x \in X$. Logo,

```{math}
:enumerated: false

\int \lambda \chi_{E_\lambda} \, d\mu \le \int f \, d\mu \myimplies \lambda \mu(E_\lambda) \le \int f \, d\mu \myimplies \mu(E_\lambda) \le \frac{1}{\lambda} \int f \, d\mu.
```
:::
::::

::::{admonition} Corolário 1
:label: cor-integral-finite-ae
:class: tip

Seja $(X, \mcal{F}, \mu)$ um espaço de medida e $f \in \mcal{M}^+(X, \mcal{F})$ tal que $\int f \, d\mu < +\infty$. Então $f$ é finita $\mu$-q.t.p. e o conjunto $E = \{x \in X \st f(x) > 0\}$ é $\sigma$-finito.

:::{admonition} Demonstração
:class: dropdown

Mostraremos que o conjunto $E_\infty = \{x \in X \st f(x) = +\infty\}$ tem medida nula. Para cada $n \in \bN$, defina $E_n = \{x \in X \st f(x) > n\}$. Note que $E_n \supseteq E_{n+1}$. Pela Desigualdade de Chebyshev ({ref}`prop-chebyshev`), $\mu(E_n) \le \frac{1}{n} \int f \, d\mu < +\infty$.

Como $E_\infty = \bigcap_{n \in \bN} E_n$, temos por continuidade da medida que $\mu(E_\infty) = \lim_{n \to \infty} \mu(E_n)$. Uma vez que $\mu(E_n) \le \frac{1}{n} \int f \, d\mu$, $\forall n \in \bN$, segue que $\lim_{n \to \infty} \mu(E_n) = 0$. Portanto $\mu(E_\infty) = 0$, o que implica que $f$ é finita $\mu$-q.t.p.

Analogamente, note que $E_{1/n} = \{x \in X \st f(x) > 1/n\}$ tem medida $\mu(E_{1/n}) \le n \int f \, d\mu < +\infty$. Como $E = \bigcup_{n \in \bN} E_{1/n}$, isto implica que $E$ é $\sigma$-finito.
:::
::::

### O Teorema da Convergência Monótona

::::{admonition} Teorema 1 — Convergência Monótona
:label: thm-monotone-convergence
:class: important

Seja $(X, \mcal{F}, \mu)$ um espaço de medida e $(f_n)_{n \in \bN}$ uma sequência não-decrescente de funções em $\mcal{M}^+(X, \mcal{F})$ que converge pontualmente para $f$, isto é, $f_n(x) \le f_{n+1}(x)$, $\forall n \in \bN, x \in X$ e $\lim_{n \to \infty} f_n(x) = f(x)$, $\forall x \in X$. Então

```{math}
:enumerated: false

\int \left( \lim_{n \to \infty} f_n \right) d\mu = \int f \, d\mu = \lim_{n \to \infty} \int f_n \, d\mu.
```

:::{admonition} Demonstração
:class: dropdown

Como $f$ é o limite pontual de uma sequência em $\mcal{M}^+(X, \mcal{F})$, então $f \in \mcal{M}^+(X, \mcal{F})$. Note que $f_n(x) \le f_{n+1}(x) \le f(x)$, $\forall x \in X$. Assim, pela monotonicidade, temos que

```{math}
:enumerated: false

\int f_n \, d\mu \le \int f_{n+1} \, d\mu \le \int f \, d\mu.
```

Logo, $\left( \int f_n \, d\mu \right)_{n \in \bN}$ é uma sequência não-decrescente em $\overline{\bR}$ e, portanto, converge, com

```{math}
:enumerated: false

\lim_{n \to \infty} \int f_n \, d\mu \le \int f \, d\mu.
```

Provaremos agora a desigualdade contrária. Seja $\alpha \in (0,1)$ e $\varphi \in \mcal{M}^+(X, \mcal{F})$ uma função simples com $0 \le \varphi \le f$. Considere o conjunto $A_n = \{x \in X \st f_n(x) \ge \alpha \varphi(x)\}$. Como a sequência $(f_n)$ é não-decrescente, temos que $A_n \subseteq A_{n+1}$, $\forall n \in \bN$. Note que $X = \bigcup_{n \in \bN} A_n$, pois caso contrário, existiria $x \in X$ tal que $f_n(x) < \alpha \varphi(x)$, $\forall n \in \bN$, o que implicaria (tomando o limite) $f(x) \le \alpha \varphi(x)$, contradizendo $\varphi \le f$ já que $\alpha < 1$.

Desse modo, da definição de $A_n$,

```{math}
:enumerated: false

\int_{A_n} \alpha \varphi \, d\mu \le \int_{A_n} f_n \, d\mu \le \int_X f_n \, d\mu.
```

Seja $\lambda(A) = \int \alpha \varphi \chi_A \, d\mu$ a medida induzida por $\alpha\varphi$. Como $A_n$ crescem para $X$, pela continuidade da medida, $\lambda(X) = \lim_{n \to \infty} \lambda(A_n)$, isto é,

```{math}
:enumerated: false

\alpha \int_X \varphi \, d\mu = \lim_{n \to \infty} \int_{A_n} \alpha \varphi \, d\mu.
```

Assim, de $\int_{A_n} \alpha \varphi \, d\mu \le \int_X f_n \, d\mu$, tomando o limite quando $n \to \infty$, obtemos

```{math}
:enumerated: false

\alpha \int \varphi \, d\mu \le \lim_{n \to \infty} \int f_n \, d\mu.
```

Como essa desigualdade vale para todo $\alpha \in (0,1)$, concluímos (fazendo $\alpha \to 1$) que $\int \varphi \, d\mu \le \lim_{n \to \infty} \int f_n \, d\mu$. Como isso vale para qualquer função simples $\varphi \in \mcal{M}^+(X, \mcal{F})$ com $0 \le \varphi \le f$, concluímos pela definição de supremo que $\lim_{n \to \infty} \int f_n \, d\mu$ é uma cota superior para as integrais, e portanto

```{math}
:enumerated: false

\int f \, d\mu \le \lim_{n \to \infty} \int f_n \, d\mu.
```

Desta forma, $\int f \, d\mu = \lim_{n \to \infty} \int f_n \, d\mu$.
:::
::::
