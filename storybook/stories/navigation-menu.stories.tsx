import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/navigation-menu/hero.tsx?raw';

export default {
  title: 'Components/Navigation Menu',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/navigation-menu)',
      },
    },
  },
} satisfies Meta;

export const Default = example('navigation-menu/hero', defaultSource);
