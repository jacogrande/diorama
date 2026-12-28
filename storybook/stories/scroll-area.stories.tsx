import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/scroll-area/hero.tsx?raw';

export default {
  title: 'Components/Scroll Area',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/scroll-area)',
      },
    },
  },
} satisfies Meta;

export const Default = example('scroll-area/hero', defaultSource);
