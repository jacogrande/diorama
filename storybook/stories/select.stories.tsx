import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/select/hero.tsx?raw';
import groupedSource from '../examples/select/grouped.tsx?raw';
import multipleSource from '../examples/select/multiple.tsx?raw';

export default {
  title: 'Components/Select',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/select)',
      },
    },
  },
} satisfies Meta;

export const Default = example('select/hero', defaultSource);
export const Grouped = example('select/grouped', groupedSource);
export const Multiple = example('select/multiple', multipleSource);
