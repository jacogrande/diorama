import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/radio-group/hero.tsx?raw';

export default {
  title: 'Components/Radio Group',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/radio-group)',
      },
    },
  },
} satisfies Meta;

export const Default = example('radio-group/hero', defaultSource);
