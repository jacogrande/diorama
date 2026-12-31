import type { Meta } from '@storybook/react-vite';
import { page } from './kit';

export default {
  title: 'Pico',
  // This page belongs to the pico kit, so it always shows that one.
  globals: { kit: 'pico' },
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export const Meetings = page('pages/meetings');
