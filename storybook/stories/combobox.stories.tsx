import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/combobox/hero.tsx?raw';
import groupedSource from '../examples/combobox/grouped.tsx?raw';
import multipleSource from '../examples/combobox/multiple.tsx?raw';

export default {
  title: 'Components/Combobox',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/combobox)',
      },
    },
  },
} satisfies Meta;

export const Default = example('combobox/hero', defaultSource);
export const Grouped = example('combobox/grouped', groupedSource);
export const Multiple = example('combobox/multiple', multipleSource);
