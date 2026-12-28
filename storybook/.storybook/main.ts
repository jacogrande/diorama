import type { StorybookConfig } from '@storybook/react-vite';
import { kitsPlugin } from './kits-plugin';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../stories/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs'],
  core: { disableTelemetry: true },
  viteFinal: (vite) => ({ ...vite, plugins: [kitsPlugin(), ...(vite.plugins ?? [])] }),
};

export default config;
