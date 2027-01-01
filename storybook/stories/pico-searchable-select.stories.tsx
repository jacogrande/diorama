import type { Meta } from '@storybook/react-vite';
import { page } from './kit';
import defaultSource from '../../kits/pico/src/pages/examples/searchable-select.tsx?raw';

export default {
  title: 'Pico components/Searchable select',
  globals: { kit: 'pico' },
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta;

export const Default = page('pages/examples/searchable-select', defaultSource);
