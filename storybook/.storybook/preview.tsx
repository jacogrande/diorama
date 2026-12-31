import * as React from 'react';
import { DocsContainer, type DocsContainerProps } from '@storybook/addon-docs/blocks';
import type { Preview } from '@storybook/react-vite';
import { themes } from 'storybook/theming';
import { kits } from 'virtual:kits';
import { ComponentPage, useDocsGlobals } from './docs';
import { setMode } from './mode';
import './preview.css';

const names = Object.keys(kits);

/** Docs pages have their own theme, so they need to follow the mode too. */
function ThemedDocsContainer(props: React.PropsWithChildren<DocsContainerProps>) {
  const { mode } = useDocsGlobals(props.context);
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
    docs: { container: ThemedDocsContainer, page: ComponentPage },
  },
};

export default preview;
