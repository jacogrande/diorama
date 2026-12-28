import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/number-field/hero.tsx?raw';

export default {
  title: 'Components/Number Field',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/number-field)',
      },
    },
  },
} satisfies Meta;

export const Default = example('number-field/hero', defaultSource);
