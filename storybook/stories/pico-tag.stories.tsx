import type { Meta } from '@storybook/react-vite';
import { page } from './kit';
import defaultSource from '../../kits/pico/src/pages/examples/tag-example.tsx?raw';

export default {
  title: 'Pico components/Tag',
  // Only the pico kit has this component, so its page always shows that one.
  globals: { kit: 'pico' },
  tags: ['autodocs'],
} satisfies Meta;

export const Default = page('pages/examples/tag-example', defaultSource);
