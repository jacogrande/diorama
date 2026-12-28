import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/checkbox-group/hero.tsx?raw';
import parentSource from '../examples/checkbox-group/parent.tsx?raw';

export default {
  title: 'Components/Checkbox Group',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/checkbox-group)',
      },
    },
  },
} satisfies Meta;

export const Default = example('checkbox-group/hero', defaultSource);
export const Parent = example('checkbox-group/parent', parentSource);
