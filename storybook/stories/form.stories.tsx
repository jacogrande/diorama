import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/form/hero.tsx?raw';

export default {
  title: 'Components/Form',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/form)',
      },
    },
  },
} satisfies Meta;

export const Default = example('form/hero', defaultSource);
