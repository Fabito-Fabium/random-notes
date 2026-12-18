# Course Notes (MyST)

Lecture notes written in [MyST Markdown](https://mystmd.org) using the book theme.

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
chapter1/
  index.md            # chapter overview
  baire.md            # example page: theorems, proofs, equations, figures, citations
bibliography.md       # renders references.bib
references.bib
_static/img/          # images
.github/workflows/    # GitHub Pages deployment
```

To add a page: create the `.md` file and list it under `toc` in `myst.yml`.

## Deploying

Push to GitHub, then set **Settings → Pages → Source: GitHub Actions**.
Every push to `main` rebuilds the site at `https://<user>.github.io/<repo>/`.
Uncomment `github:` in `myst.yml` to get the GitHub / "Edit this page" buttons.

## PDF export (optional)

Requires LaTeX (`texlive-xetex latexmk`). Add to `myst.yml` under `project:`:

```yaml
  exports:
    - format: pdf
      template: plain_latex_book
      output: exports/book.pdf
```

then run `myst build --pdf`.
