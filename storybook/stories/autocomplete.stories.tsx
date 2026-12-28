import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/autocomplete/hero.tsx?raw';
import groupedSource from '../examples/autocomplete/grouped.tsx?raw';

export default {
  title: 'Components/Autocomplete',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/autocomplete)',
      },
    },
  },
} satisfies Meta;

export const Default = example('autocomplete/hero', defaultSource);
export const Grouped = example('autocomplete/grouped', groupedSource);
