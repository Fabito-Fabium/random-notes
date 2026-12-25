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
      destaque: {
        type: Boolean,
        doc: 'Dá um destaque visual extra ao bloco (borda/brilho), para resultados especialmente importantes.',
      },
    },
    body: {
      type: 'myst',
      doc: 'Conteúdo do bloco.',
    },
    run(data) {
      const titleChildren = [{ type: 'text', value: `${kindLabel} ` }, ...(data.arg ?? [])];
      const classes = data.options?.destaque ? `${cssClass} destaque` : cssClass;
      const bodyChildren = [{ type: 'admonitionTitle', children: titleChildren }];
      // O renderer de admonition do book-theme ignora identifier/html_id do
      // próprio bloco, então um link com #label nunca rolaria até aqui sem
      // este div-âncora invisível (ver styles.css, .proof-anchor). Precisa
      // ser 'div' (não 'paragraph'): no bundle do tema, o renderer de
      // paragraph ignora o campo `class` do próprio nó (só usa a className
      // externa), enquanto o de div combina os dois — por isso a classe
      // nunca chegava ao DOM e o bloco invisível virava um parágrafo vazio
      // visível, abrindo um espaço entre o título e o conteúdo.
      if (data.options?.label) {
        bodyChildren.push({
          type: 'div',
          identifier: data.options.label,
          html_id: data.options.label,
          class: 'proof-anchor',
          children: [{ type: 'text', value: '​' }],
        });
      }
      bodyChildren.push(...(data.body ?? []));
      const node = {
        type: 'admonition',
        class: classes,
        icon: false,
        children: bodyChildren,
      };
      // Observação: o identifier/html_id do próprio bloco fica só no
      // parágrafo-âncora acima (não aqui), senão o identifier duplicado
      // nos dois nós faz o build descartar um deles como conflito.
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
