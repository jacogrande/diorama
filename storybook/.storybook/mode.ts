export type Mode = 'light' | 'dark';

/*
 * Kits support dark mode with `@media (prefers-color-scheme: dark)`, which follows the operating
 * system and can't be set from a page. So the viewer rewrites those conditions, in the browser
 * only, to be always true or always false for the chosen mode. Kit files stay unchanged.
 */
const originals = new WeakMap<CSSMediaRule, string>();
let current: Mode | undefined;

function rewrite(rules: CSSRuleList, mode: Mode) {
  for (const rule of rules) {
    if (rule instanceof CSSMediaRule) {
      const original = originals.get(rule) ?? rule.media.mediaText;
      if (original.includes('prefers-color-scheme')) {
        originals.set(rule, original);
        rule.media.mediaText = original.replace(
          /\(prefers-color-scheme:\s*(light|dark)\)/g,
          (_, scheme) => (scheme === mode ? '(min-width: 0px)' : '(max-width: -1px)'),
        );
      }
    }
    if (rule instanceof CSSImportRule && rule.styleSheet) rewrite(rule.styleSheet.cssRules, mode);
    if ('cssRules' in rule) rewrite(rule.cssRules as CSSRuleList, mode);
  }
}

function apply() {
  if (!current) return;
  for (const sheet of document.styleSheets) {
    try {
      rewrite(sheet.cssRules, current);
    } catch {
      // Stylesheets from other origins can't be read.
    }
  }
  // A kit colours the page through `body`, but a docs page covers that with Storybook's own
  // background. So the kit's page colours are copied to variables, and preview.css gives them to
  // each story's card on a docs page.
  const page = getComputedStyle(document.body);
  document.documentElement.style.setProperty('--viewer-page', page.backgroundColor);
  document.documentElement.style.setProperty('--viewer-text', page.color);
}

export function setMode(mode: Mode) {
  if (current === mode) return;
  if (!current) {
    // Styles also arrive later: as pages load, and on hot updates.
    new MutationObserver(apply).observe(document.head, {
      childList: true,
      characterData: true,
      subtree: true,
    });
    document.addEventListener('load', apply, true);
  }
  current = mode;
  document.documentElement.style.colorScheme = mode;
  apply();
}
