import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/fieldset/hero.tsx?raw';

export default {
  title: 'Components/Fieldset',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/fieldset)',
      },
    },
  },
} satisfies Meta;

export const Default = example('fieldset/hero', defaultSource);
