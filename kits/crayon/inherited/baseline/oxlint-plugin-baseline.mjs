// The baseline kit's own linter rules. Installs with the kit, so keep it in one file.

const emDash = /\u2014|&mdash;|&#8212;|&#x2014;|\\u2014/i;

export default {
  meta: { name: 'baseline' },
  rules: {
    'no-em-dash': {
      meta: {
        type: 'suggestion',
        docs: { description: 'An em dash in text or a string.' },
        schema: [],
      },
      create(context) {
        const check = (node) => {
          if (emDash.test(context.sourceCode.getText(node))) {
            context.report({
              node,
              message:
                'This text has an em dash. Use a comma, a colon or brackets, or write two sentences.',
            });
          }
        };
        return {
          JSXText: check,
          TemplateElement: check,
          Literal(node) {
            if (typeof node.value === 'string') check(node);
          },
        };
      },
    },
  },
};
