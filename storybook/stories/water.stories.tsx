import type { Meta } from '@storybook/react-vite';
import { page } from './kit';

export default {
  title: 'Water',
  // These pages belong to the water kit, so they always show that one.
  globals: { kit: 'water' },
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export const Motion = page('pages/motion');
export const States = page('pages/states');
export const Icons = page('pages/icon-set');
export const Fonts = page('pages/fonts');
export const Layout = page('pages/layout');
