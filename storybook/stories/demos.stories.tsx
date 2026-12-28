import type { Meta } from '@storybook/react-vite';
import { page } from './kit';

export default {
  title: 'Demos',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export const Projects = page('demos/projects');
export const Settings = page('demos/settings');
export const Checkout = page('demos/checkout');
