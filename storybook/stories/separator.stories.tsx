import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/separator/hero.tsx?raw';

export default {
  title: 'Components/Separator',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/separator)',
      },
    },
  },
} satisfies Meta;

export const Default = example('separator/hero', defaultSource);
