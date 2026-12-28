import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/field/hero.tsx?raw';

export default {
  title: 'Components/Field',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/field)',
      },
    },
  },
} satisfies Meta;

export const Default = example('field/hero', defaultSource);
