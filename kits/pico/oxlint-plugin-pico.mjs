// The pico kit's own linter rules. Installs with the kit, so keep it in one file.

/** The tones in tag.module.css and button.module.css. Add a new one here too. */
const tones = {
  Button: { known: ['quiet', 'flat', 'danger'], none: 'the main button' },
  Tag: { known: ['official', 'ok', 'warn', 'bad'], none: 'a neutral state' },
};

/** Every string an attribute could turn out to be, as far as this line of code shows. */
function strings(node) {
  switch (node?.type) {
    case 'Literal':
      return typeof node.value === 'string' ? [{ node, value: node.value }] : [];
    case 'TemplateLiteral':
      return node.expressions.length ? [] : [{ node, value: node.quasis[0].value.cooked }];
    case 'ConditionalExpression':
      return [...strings(node.consequent), ...strings(node.alternate)];
    case 'LogicalExpression':
      return [...(node.operator === '&&' ? [] : strings(node.left)), ...strings(node.right)];
    case 'JSXExpressionContainer':
    case 'ParenthesizedExpression':
    case 'TSAsExpression':
    case 'TSSatisfiesExpression':
    case 'TSNonNullExpression':
      return strings(node.expression);
    default:
      return [];
  }
}

export default {
  meta: { name: 'pico' },
  rules: {
    'known-tone': {
      meta: {
        type: 'problem',
        docs: {
          description:
            'A `data-tone` that `Tag` or `Button` doesn’t have, such as `offical`. It would look like a neutral tag or a quiet button.',
        },
        schema: [],
      },
      create(context) {
        // What each import is called in its own file, for `import { Tag as StatusTag }`.
        const imported = new Map();
        return {
          ImportSpecifier(node) {
            imported.set(node.local.name, node.imported.name ?? node.imported.value);
          },
          JSXOpeningElement(node) {
            if (node.name.type !== 'JSXIdentifier') return;
            const name = imported.get(node.name.name) ?? node.name.name;
            if (!Object.hasOwn(tones, name)) return;
            const { known, none } = tones[name];

            for (const attribute of node.attributes) {
              if (attribute.type !== 'JSXAttribute' || attribute.name.name !== 'data-tone')
                continue;
              for (const { node: at, value } of strings(attribute.value)) {
                if (known.includes(value)) continue;
                const list = `${known.slice(0, -1).join(', ')} or ${known.at(-1)}`;
                context.report({
                  node: at,
                  message: `${name} has no "${value}" tone. Use ${list}, or leave data-tone out for ${none}.`,
                });
              }
            }
          },
        };
      },
    },
  },
};
