import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/password-field/hero.tsx?raw';

export default {
  title: 'Components/Password Field',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/password-field)',
      },
    },
  },
} satisfies Meta;

export const Default = example('password-field/hero', defaultSource);
