import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/preview-card/hero.tsx?raw';

export default {
  title: 'Components/Preview Card',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/preview-card)',
      },
    },
  },
} satisfies Meta;

export const Default = example('preview-card/hero', defaultSource);
