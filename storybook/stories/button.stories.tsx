import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/button/hero.tsx?raw';
import loadingSource from '../examples/button/loading.tsx?raw';

export default {
  title: 'Components/Button',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/button)',
      },
    },
  },
} satisfies Meta;

export const Default = example('button/hero', defaultSource);
export const Loading = example('button/loading', loadingSource);
