import type { Meta } from '@storybook/react-vite';
import { page } from './kit';

export default {
  title: 'Swiss fluid',
  // These pages belong to the swiss-fluid kit, so they always show that one.
  globals: { kit: 'swiss-fluid' },
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export const Motion = page('pages/motion');
