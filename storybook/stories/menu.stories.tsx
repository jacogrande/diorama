import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/menu/hero.tsx?raw';
import checkboxItemsSource from '../examples/menu/checkbox-items.tsx?raw';
import radioItemsSource from '../examples/menu/radio-items.tsx?raw';
import submenuSource from '../examples/menu/submenu.tsx?raw';

export default {
  title: 'Components/Menu',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/menu)',
      },
    },
  },
} satisfies Meta;

export const Default = example('menu/hero', defaultSource);
export const CheckboxItems = example('menu/checkbox-items', checkboxItemsSource);
export const RadioItems = example('menu/radio-items', radioItemsSource);
export const Submenu = example('menu/submenu', submenuSource);
