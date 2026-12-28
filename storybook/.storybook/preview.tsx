import * as React from 'react';
import { DocsContainer, type DocsContainerProps } from '@storybook/addon-docs/blocks';
import type { Preview } from '@storybook/react-vite';
import { GLOBALS_UPDATED } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import { themes } from 'storybook/theming';
import { kits } from 'virtual:kits';
import { setMode, type Mode } from './mode';
import './preview.css';

const names = Object.keys(kits);

/** Docs pages have their own theme, so they need to follow the mode too. */
function ThemedDocsContainer(props: React.PropsWithChildren<DocsContainerProps>) {
  const { context } = props;
  const [mode, setDocsMode] = React.useState<Mode>(
    () => context.getStoryContext(context.storyById()).globals.mode,
  );

  React.useEffect(() => {
    const channel = addons.getChannel();
    const update = ({ globals }: { globals: { mode: Mode } }) => setDocsMode(globals.mode);
    channel.on(GLOBALS_UPDATED, update);
    return () => channel.off(GLOBALS_UPDATED, update);
  }, []);

  return <DocsContainer {...props} theme={themes[mode]} />;
}

const preview: Preview = {
  globalTypes: {
    kit: {
      description: 'Kit',
      toolbar: { title: 'Kit', icon: 'component', items: names, dynamicTitle: true },
    },
    // The button for this one is in manager.tsx.
    mode: { description: 'Light or dark mode' },
  },
  initialGlobals: {
    kit: names.includes('baseline') ? 'baseline' : names[0],
    mode: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  },
  decorators: [
    (Story, { globals }) => {
      setMode(globals.mode);
      return <Story />;
    },
  ],
  parameters: {
    layout: 'centered',
    backgrounds: { disable: true },
    docs: { container: ThemedDocsContainer },
    options: { storySort: { order: ['Overview', 'Demos', 'Linter rules', 'Components'] } },
  },
};

export default preview;
