const repo = 'https://github.com/jacogrande/diorama/blob/main/';

export interface Comment {
  /** The export it describes. */
  name: string;
  /** Everything before `@example`, which is Markdown. */
  text: string;
  /** The code after `@example`. */
  example?: string;
}

/** The comment above each export of a component's file, in order. */
export function parseComments(source: string): Comment[] {
  const pattern = /\/\*\*((?:(?!\*\/)[^])*)\*\/\s*export (?:const|function) (\w+)/g;
  return [...source.matchAll(pattern)].map(([, body, name]) => {
    const lines = body.split('\n').map((line) => line.replace(/^\s*\* ?/, ''));
    const [text, example] = lines.join('\n').split(/^@example\n/m);
    return { name, text: text.trim(), example: example?.trim() };
  });
}

/**
 * Makes a file from the repo ready to show here. A skill's `description` becomes its first
 * paragraph, and links to other files lead to GitHub, because those files aren't in Storybook.
 */
export function prepareMarkdown(text: string, path: string) {
  const front = /^---\n([^]*?)\n---\n/.exec(text);
  const body = front ? text.slice(front[0].length) : text;
  const description = front && /^description: (.*)$/m.exec(front[1])?.[1];
  const linked = body.replace(
    /\]\((?!https?:|#|mailto:)([^)\s]+)\)/g,
    (_, target: string) => `](${new URL(target, repo + path).href})`,
  );
  return description ? `${linked.trim()}\n\n## When agents load it\n\n${description}` : linked;
}
