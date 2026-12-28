import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/avatar/hero.tsx?raw';

export default {
  title: 'Components/Avatar',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/avatar)',
      },
    },
  },
} satisfies Meta;

export const Default = example('avatar/hero', defaultSource);
