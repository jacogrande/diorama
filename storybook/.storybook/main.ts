import type { StorybookConfig } from '@storybook/react-vite';
import { kitsPlugin } from './kits-plugin';
import { lintPlugin } from './lint-plugin';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../stories/**/*.stories.tsx', '../stories/**/*.mdx'],
  addons: ['@storybook/addon-docs'],
  storySorts: [
    {
      order: [
        'Overview',
        ['All components', 'README', 'Skill for agents'],
        'Demos',
        'Linter rules',
        'Components',
      ],
    },
  ],
  core: { disableTelemetry: true },
  viteFinal: (vite) => ({
    ...vite,
    plugins: [kitsPlugin(), lintPlugin(), ...(vite.plugins ?? [])],
  }),
};

export default config;
