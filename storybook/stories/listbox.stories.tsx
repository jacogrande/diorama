import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/listbox/hero.tsx?raw';
import groupedSource from '../examples/listbox/grouped.tsx?raw';

export default {
  title: 'Components/Listbox',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/listbox)',
      },
    },
  },
} satisfies Meta;

export const Default = example('listbox/hero', defaultSource);
export const Grouped = example('listbox/grouped', groupedSource);
