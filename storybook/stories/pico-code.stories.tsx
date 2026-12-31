import type { Meta } from '@storybook/react-vite';
import { page } from './kit';
import defaultSource from '../../kits/pico/src/pages/examples/code-example.tsx?raw';

export default {
  title: 'Pico components/Code',
  // Only the pico kit has this component, so its page always shows that one.
  globals: { kit: 'pico' },
  tags: ['autodocs'],
} satisfies Meta;

export const Default = page('pages/examples/code-example', defaultSource);
