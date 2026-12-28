import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/context-menu/hero.tsx?raw';
import submenuSource from '../examples/context-menu/submenu.tsx?raw';

export default {
  title: 'Components/Context Menu',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/context-menu)',
      },
    },
  },
} satisfies Meta;

export const Default = example('context-menu/hero', defaultSource);
export const Submenu = example('context-menu/submenu', submenuSource);
