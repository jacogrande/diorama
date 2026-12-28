import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/drawer/hero.tsx?raw';

export default {
  title: 'Components/Drawer',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/drawer)',
      },
    },
  },
} satisfies Meta;

export const Default = example('drawer/hero', defaultSource);
