import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/table/hero.tsx?raw';
import sortableSource from '../examples/table/sortable.tsx?raw';
import selectableSource from '../examples/table/selectable.tsx?raw';
import emptySource from '../examples/table/empty.tsx?raw';

// Base UI has no table, so there are no Base UI docs to link to.
export default {
  title: 'Components/Table',
  tags: ['autodocs'],
} satisfies Meta;

export const Default = example('table/hero', defaultSource);
export const Sortable = example('table/sortable', sortableSource);
export const Selectable = example('table/selectable', selectableSource);
export const Empty = example('table/empty', emptySource);
