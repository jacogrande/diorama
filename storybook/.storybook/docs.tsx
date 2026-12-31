import * as React from 'react';
import {
  Controls,
  Description,
  DocsContext,
  Markdown,
  Primary,
  Stories,
  Subtitle,
  Title,
  type DocsContextProps,
} from '@storybook/addon-docs/blocks';
import { GLOBALS_UPDATED } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import { parseComments, prepareMarkdown, type Comment } from './docs-text';
import type { Mode } from './mode';

/*
 * The documentation that lives beside the code, shown for the kit chosen in the toolbar. It is read
 * from the files themselves, so there is no second copy to keep up to date.
 */
type Files = Record<string, () => Promise<string>>;
// Vite reads these calls without running them, so the options have to be written out each time.
const readmes: Files = import.meta.glob<string>('../../kits/*/README.md', {
  query: '?raw',
  import: 'default',
});
const skills: Files = import.meta.glob<string>('../../ui-skills/skills/use-*-kit/SKILL.md', {
  query: '?raw',
  import: 'default',
});
const components: Files = import.meta.glob<string>('../../kits/*/src/components/*.tsx', {
  query: '?raw',
  import: 'default',
});

interface Globals {
  kit: string;
  mode: Mode;
}

/** The toolbar's choices. Docs pages sit outside the stories, so they have to listen for changes. */
export function useDocsGlobals(context: DocsContextProps): Globals {
  const [globals, setGlobals] = React.useState(
    () => context.getStoryContext(context.storyById()).globals as Globals,
  );

  React.useEffect(() => {
    const channel = addons.getChannel();
    const update = (event: { globals: Globals }) => setGlobals(event.globals);
    channel.on(GLOBALS_UPDATED, update);
    return () => channel.off(GLOBALS_UPDATED, update);
  }, []);

  return globals;
}

/** A file's text. Undefined while it loads, and null when there is no such file. */
function useFile(files: Files, path: string) {
  const [file, setFile] = React.useState<{ path: string; text: string | null }>();

  React.useEffect(() => {
    let current = true;
    const load = files[path]?.() ?? Promise.resolve(null);
    void load.then((text) => current && setFile({ path, text }));
    return () => {
      current = false;
    };
  }, [files, path]);

  return file?.path === path ? file.text : undefined;
}

function MarkdownFile({ files, path, missing }: { files: Files; path: string; missing: string }) {
  const text = useFile(files, path);
  if (text === undefined) return null;
  return (
    <Markdown>
      {text === null ? missing : prepareMarkdown(text, path.replace('../../', ''))}
    </Markdown>
  );
}

/** The chosen kit's README. */
export function KitReadme() {
  const { kit } = useDocsGlobals(React.useContext(DocsContext));
  return (
    <MarkdownFile
      files={readmes}
      path={`../../kits/${kit}/README.md`}
      missing={`The ${kit} kit has no README.`}
    />
  );
}

/** The skill that agents load to build with the chosen kit. */
export function KitSkill() {
  const { kit } = useDocsGlobals(React.useContext(DocsContext));
  return (
    <MarkdownFile
      files={skills}
      path={`../../ui-skills/skills/use-${kit}-kit/SKILL.md`}
      missing={`# Skill for agents\n\nThe ${kit} kit has no skill. Choose another kit in the toolbar.`}
    />
  );
}

function CommentBlock({ comment, heading }: { comment: Comment; heading: boolean }) {
  return <Markdown>{heading ? `### ${comment.name}\n\n${comment.text}` : comment.text}</Markdown>;
}

/** A component's page: what the kit's own comments say about it, round the live examples. */
export function ComponentPage() {
  const context = React.useContext(DocsContext);
  const { kit } = useDocsGlobals(context);
  // Like `components-alert-dialog`, or `pico-components-card` for one that only a single kit has.
  const slug = context.storyById().componentId.replace(/^(.*-)?components-/, '');
  const source = useFile(components, `../../kits/${kit}/src/components/${slug}.tsx`);
  const comments = React.useMemo(() => parseComments(source ?? ''), [source]);
  // `OTPField` is in `otp-field.tsx`. Its other exports have a heading of their own.
  const main = comments.find(({ name }) => name.toLowerCase() === slug.replaceAll('-', ''));
  const others = comments.filter((comment) => comment !== main);
  const single = context.componentStories().length === 1;

  return (
    <>
      <Title />
      <Subtitle />
      <Description />
      {main && <CommentBlock comment={main} heading={false} />}
      {source !== undefined && !main && (
        <p>
          The {kit} kit has no comments on this component. The pico and water kits do: choose one in
          the toolbar.
        </p>
      )}
      <Primary />
      <Controls />
      {main?.example && <Markdown>{`### Example\n\n\`\`\`tsx\n${main.example}\n\`\`\``}</Markdown>}
      {others.map((comment) => (
        <CommentBlock key={comment.name} comment={comment} heading />
      ))}
      {!single && <Stories />}
    </>
  );
}
