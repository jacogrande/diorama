import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/menubar/hero.tsx?raw';

export default {
  title: 'Components/Menubar',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/menubar)',
      },
    },
  },
} satisfies Meta;

export const Default = example('menubar/hero', defaultSource);
