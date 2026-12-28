import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/input/hero.tsx?raw';

export default {
  title: 'Components/Input',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/input)',
      },
    },
  },
} satisfies Meta;

export const Default = example('input/hero', defaultSource);
