import type { Meta } from '@storybook/react-vite';
import { page } from './kit';

export default {
  title: 'Pico',
  // These pages belong to the pico kit, so they always show that one.
  globals: { kit: 'pico' },
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export const Meetings = page('pages/meetings');
export const Layout = page('pages/layout');
