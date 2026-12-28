import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/progress/hero.tsx?raw';

export default {
  title: 'Components/Progress',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/progress)',
      },
    },
  },
} satisfies Meta;

export const Default = example('progress/hero', defaultSource);
