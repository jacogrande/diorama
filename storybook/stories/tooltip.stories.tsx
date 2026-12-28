import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/tooltip/hero.tsx?raw';

export default {
  title: 'Components/Tooltip',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/tooltip)',
      },
    },
  },
} satisfies Meta;

export const Default = example('tooltip/hero', defaultSource);
