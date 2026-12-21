// Custom MyST directives that wrap the generic {admonition} directive so
// Definição/Proposição/Lema/Teorema/Corolário/Demonstração blocks don't need
// :icon:, :class: and the Portuguese kind-word repeated by hand every time.
// Background: {prf:*} directives can't be localized (hardcoded English kind
// labels in the book-theme), and the theme's admonition renderer only has
// four real color buckets (note/important -> blue, hint/tip -> green,
// attention/warning/caution -> yellow, danger/error -> red) — "class" below
// is picked from those four so the kinds stay visually distinct per
// styles.css. See README for the full palette rationale.

function proofDirective(name, kindLabel, cssClass) {
  return {
    name,
    doc: `${kindLabel}, estilizada como um admonition de classe \`${cssClass}\` com ícone oculto. O argumento é o número (e opcionalmente um subtítulo entre parênteses), ex.: \`1.1 (Caracterização de sigma-álgebra gerada)\`.`,
    arg: {
      type: 'myst',
      doc: 'Número e, opcionalmente, um subtítulo entre parênteses.',
    },
    options: {
      label: {
        type: String,
        doc: 'Label para referência cruzada, ex.: def-sigma-algebra.',
      },
    },
    body: {
      type: 'myst',
      doc: 'Conteúdo do bloco.',
    },
    run(data) {
      const titleChildren = [{ type: 'text', value: `${kindLabel} ` }, ...(data.arg ?? [])];
      const node = {
        type: 'admonition',
        class: cssClass,
        icon: false,
        children: [{ type: 'admonitionTitle', children: titleChildren }, ...(data.body ?? [])],
      };
      if (data.options?.label) {
        node.label = data.options.label;
        node.identifier = data.options.label;
      }
      return [node];
    },
  };
}

const demonstracaoDirective = {
  name: 'demonstracao',
  doc: 'Bloco de demonstração: dropdown com ícone oculto e título fixo "Demonstração".',
  body: {
    type: 'myst',
    doc: 'Conteúdo da demonstração.',
  },
  run(data) {
    return [
      {
        type: 'admonition',
        class: 'dropdown',
        icon: false,
        children: [
          { type: 'admonitionTitle', children: [{ type: 'text', value: 'Demonstração' }] },
          ...(data.body ?? []),
        ],
      },
    ];
  },
};

const plugin = {
  name: 'Blocos de prova em português',
  directives: [
    proofDirective('definicao', 'Definição', 'note'),
    proofDirective('proposicao', 'Proposição', 'warning'),
    proofDirective('lema', 'Lema', 'warning'),
    proofDirective('teorema', 'Teorema', 'warning'),
    proofDirective('corolario', 'Corolário', 'tip'),
    demonstracaoDirective,
  ],
};

export default plugin;
