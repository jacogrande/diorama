import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/tabs/hero.tsx?raw';

export default {
  title: 'Components/Tabs',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/tabs)',
      },
    },
  },
} satisfies Meta;

export const Default = example('tabs/hero', defaultSource);
