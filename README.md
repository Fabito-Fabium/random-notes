# Random Notes (MyST)

Notes written in [MyST Markdown](https://mystmd.org) using the book theme.

## Setup

Install MyST (see <https://mystmd.org/guide/installing>), any one of:

```bash
pip install mystmd
npm install -g mystmd
conda install -c conda-forge mystmd
```

## Usage

```bash
myst start          # live preview at http://localhost:3000
myst build --html   # static site in _build/html
myst clean          # remove _build
```

## Layout

```
myst.yml              # project + site config, table of contents, math macros
index.md              # landing page
plugins/
  proofs.mjs           # custom {definicao}/{proposicao}/{lema}/{teorema}/{corolario}/{demonstracao} directives
content/
  measure_integration/
    index.md          # chapter overview
    overview_grupo1.md ... overview_grupo4.md  # per-section overview pages
    01_sigma_algebras.md                   # σ-álgebras e funções mensuráveis
    02_reta_estendida.md               # a reta estendida
    03_medidas.md                      # medidas e suas propriedades
    04_medida_lebesgue.md              # medida exterior e medida de Lebesgue
    05_integracao.md                   # integração de funções mensuráveis não-negativas
    06_funcoes_integraveis.md          # funções integráveis (L¹)
    07_aplicacoes_convergencia_dominada.md  # aplicações do Teor. da Convergência Dominada
    08_espacos_lp.md                   # construção dos espaços Lᵖ
  functional_analysis/
    index.md
  probability_theory/
    index.md
    01_preliminares.md
bibliography.md       # renders references.bib, organized by Pura/Aplicada
references.bib
_static/img/          # images
.github/workflows/    # GitHub Pages deployment
```

Content pages inside `measure_integration/` are numbered to match reading order
(the number has no effect on the site itself — only `toc` in `myst.yml` controls
navigation order — it just keeps the file listing sorted sensibly).

To add a page: create the `.md` file and list it under `toc` in `myst.yml`.

## Deploying

Push to GitHub, then set **Settings → Pages → Source: GitHub Actions**.
Every push to `main` rebuilds the site at `https://<user>.github.io/<repo>/`.
Uncomment `github:` in `myst.yml` to get the GitHub / "Edit this page" buttons.

## Writing theorem-like blocks

Use the custom directives from `plugins/proofs.mjs` instead of the generic
`{admonition}` directive (and instead of `{prf:*}`, which the book theme always
renders with English kind-labels, with no way to translate them):

```
:::{definicao} 1.1 (σ-álgebra)
:label: def-sigma-algebra

...
:::

::::{proposicao} 1.1
Conteúdo.

:::{demonstracao}
...
:::
::::
```

Available: `{definicao}`, `{proposicao}`, `{lema}`, `{teorema}`, `{corolario}`
(each auto-sets the right color/icon), and `{demonstracao}` (a collapsible
dropdown, title fixed to "Demonstração"). Nest a proof inside its result by
wrapping the outer block with one more colon (`::::` outside, `:::` inside).
