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

Each content page has its own **Baixar PDF desta página** button (no cover,
no table of contents — just that page's content, via the `plain_latex`
template). There is also one whole-book PDF (`plain_latex_book`, with a
cover and table of contents) linked from the root/chapter pages.

- **Known issue:** combining 2+ of this project's real `.md` files into a
  single PDF export currently makes MyST's LaTeX exporter blow up to
  thousands of near-empty pages (confirmed independent of template and of
  article count — 3 trivial dummy files export fine, but any 2+ real files
  from this repo don't). Until that's root-caused, every PDF export here is
  single-article (one file in, one page-PDF out); the whole-book PDF still
  hits this bug and is left broken as a known limitation.
- When you add a page, list it under `toc` **and** add its own single-file PDF
  export under `exports` in `myst.yml` (plus a page-level `downloads:` entry
  in that file's frontmatter pointing at the new export's `id`).
- Build locally with `myst build --pdf --all` (needs LaTeX, `latexmk` and
  Inkscape); per-page files go to `exports/pages/*.pdf`, the whole-book file
  to `exports/course-notes.pdf`.
- Theorem-like results use generic `{admonition}` blocks (not `{prf:*}` — the
  book theme always renders `{prf:*}` kind labels in English, with no way to
  translate them), numbered by hand in the title (e.g. `Proposição 3`). Nest a
  proof inside its result by wrapping the outer block with one more colon
  (`::::` outside, `:::` inside) and adding `:class: dropdown` on the inner
  `{admonition} Demonstração` block to make it collapsible on the web; it is
  still printed in full in the PDF.
- Admonitions, equations, figures and citations all work in both the web and
  the PDF. These are **left out of the PDF**: `{dropdown}`, `{exercise}`, `{solution}`.
