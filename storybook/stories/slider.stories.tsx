import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/slider/hero.tsx?raw';
import rangeSliderSource from '../examples/slider/range-slider.tsx?raw';
import labeledSource from '../examples/slider/steps.tsx?raw';

export default {
  title: 'Components/Slider',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/slider)',
      },
    },
  },
} satisfies Meta;

export const Default = example('slider/hero', defaultSource);
export const RangeSlider = example('slider/range-slider', rangeSliderSource);
export const Labeled = example('slider/steps', labeledSource);
