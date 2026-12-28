import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/toast/hero.tsx?raw';
import promiseSource from '../examples/toast/promise.tsx?raw';
import undoSource from '../examples/toast/undo.tsx?raw';

export default {
  title: 'Components/Toast',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/toast)',
      },
    },
  },
} satisfies Meta;

export const Default = example('toast/hero', defaultSource);
export const Promise = example('toast/promise', promiseSource);
export const Undo = example('toast/undo', undoSource);
