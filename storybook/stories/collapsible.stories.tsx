import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/collapsible/hero.tsx?raw';

export default {
  title: 'Components/Collapsible',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/collapsible)',
      },
    },
  },
} satisfies Meta;

export const Default = example('collapsible/hero', defaultSource);
