import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/toggle-group/hero.tsx?raw';
import multipleSource from '../examples/toggle-group/multiple.tsx?raw';

export default {
  title: 'Components/Toggle Group',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/toggle-group)',
      },
    },
  },
} satisfies Meta;

export const Default = example('toggle-group/hero', defaultSource);
export const Multiple = example('toggle-group/multiple', multipleSource);
