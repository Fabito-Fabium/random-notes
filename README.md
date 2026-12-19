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
measure_integration/
  index.md            # chapter overview
  01_sigma_algebras.md                   # σ-álgebras e funções mensuráveis
  02_reta_estendida.md               # a reta estendida
  03_medidas.md                      # medidas e suas propriedades
  04_medida_lebesgue.md              # medida exterior e medida de Lebesgue
  05_integracao.md                   # integração de funções mensuráveis não-negativas
  06_funcoes_integraveis.md          # funções integráveis (L¹)
  07_aplicacoes_convergencia_dominada.md  # aplicações do Teor. da Convergência Dominada
  08_espacos_lp.md                   # construção dos espaços Lᵖ
bibliography.md       # renders references.bib
references.bib
_static/img/          # images
.github/workflows/    # GitHub Pages deployment
```

Content pages inside `measure_integration/` are numbered to match reading order
(the number has no effect on the site itself — only `toc` in `myst.yml` controls
navigation order — it just keeps the file listing sorted sensibly).

To add a page: create the `.md` file and list it under `toc` (and `exports → articles`
for the PDF) in `myst.yml`.

## Deploying

Push to GitHub, then set **Settings → Pages → Source: GitHub Actions**.
Every push to `main` rebuilds the site at `https://<user>.github.io/<repo>/`.
Uncomment `github:` in `myst.yml` to get the GitHub / "Edit this page" buttons.

## PDF

Every page of the site has a **Download PDF** button with the whole book.
The deploy workflow builds it on each push.

- When you add a page, list it in **both** `toc` and `exports → articles` in
  `myst.yml` (level 0 = chapter, level 1 = section).
- Build locally with `myst build --pdf` (needs LaTeX, `latexmk` and Inkscape);
  the file goes to `exports/course-notes.pdf`.
- Theorem-like results use generic `{admonition}` blocks (not `{prf:*}` — the
  book theme always renders `{prf:*}` kind labels in English, with no way to
  translate them), numbered by hand in the title (e.g. `Proposição 3`). Nest a
  proof inside its result by wrapping the outer block with one more colon
  (`::::` outside, `:::` inside) and adding `:class: dropdown` on the inner
  `{admonition} Demonstração` block to make it collapsible on the web; it is
  still printed in full in the PDF.
- Admonitions, equations, figures and citations all work in both the web and
  the PDF. These are **left out of the PDF**: `{dropdown}`, `{exercise}`, `{solution}`.
