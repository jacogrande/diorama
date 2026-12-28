import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/toolbar/hero.tsx?raw';

export default {
  title: 'Components/Toolbar',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/toolbar)',
      },
    },
  },
} satisfies Meta;

export const Default = example('toolbar/hero', defaultSource);
