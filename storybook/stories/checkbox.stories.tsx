import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/checkbox/hero.tsx?raw';

export default {
  title: 'Components/Checkbox',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/checkbox)',
      },
    },
  },
} satisfies Meta;

export const Default = example('checkbox/hero', defaultSource);
