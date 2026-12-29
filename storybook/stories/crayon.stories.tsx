import type { Meta } from '@storybook/react-vite';
import { page } from './kit';

export default {
  title: 'Crayon',
  // This page belongs to the crayon kit, so it always shows that one.
  globals: { kit: 'crayon' },
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export const Pictures = page('pages/pictures');
