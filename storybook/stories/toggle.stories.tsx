import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/toggle/hero.tsx?raw';

export default {
  title: 'Components/Toggle',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/toggle)',
      },
    },
  },
} satisfies Meta;

export const Default = example('toggle/hero', defaultSource);
