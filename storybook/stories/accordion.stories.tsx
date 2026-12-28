import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/accordion/hero.tsx?raw';
import multipleSource from '../examples/accordion/multiple.tsx?raw';

export default {
  title: 'Components/Accordion',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/accordion)',
      },
    },
  },
} satisfies Meta;

export const Default = example('accordion/hero', defaultSource);
export const Multiple = example('accordion/multiple', multipleSource);
