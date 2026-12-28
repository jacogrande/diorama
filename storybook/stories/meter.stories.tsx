import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/meter/hero.tsx?raw';

export default {
  title: 'Components/Meter',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/meter)',
      },
    },
  },
} satisfies Meta;

export const Default = example('meter/hero', defaultSource);
