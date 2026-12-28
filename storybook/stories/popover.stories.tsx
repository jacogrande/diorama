import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/popover/hero.tsx?raw';

export default {
  title: 'Components/Popover',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/popover)',
      },
    },
  },
} satisfies Meta;

export const Default = example('popover/hero', defaultSource);
