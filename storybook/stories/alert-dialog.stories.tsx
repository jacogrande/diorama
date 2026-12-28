import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/alert-dialog/hero.tsx?raw';

export default {
  title: 'Components/Alert Dialog',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/alert-dialog)',
      },
    },
  },
} satisfies Meta;

export const Default = example('alert-dialog/hero', defaultSource);
