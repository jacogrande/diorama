import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/dialog/hero.tsx?raw';

export default {
  title: 'Components/Dialog',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/dialog)',
      },
    },
  },
} satisfies Meta;

export const Default = example('dialog/hero', defaultSource);
