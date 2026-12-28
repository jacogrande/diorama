import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/switch/hero.tsx?raw';

export default {
  title: 'Components/Switch',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/switch)',
      },
    },
  },
} satisfies Meta;

export const Default = example('switch/hero', defaultSource);
