import type { Meta } from '@storybook/react-vite';
import { example } from './kit';
import defaultSource from '../examples/otp-field/hero.tsx?raw';
import groupedSource from '../examples/otp-field/grouped.tsx?raw';
import passwordSource from '../examples/otp-field/password.tsx?raw';

export default {
  title: 'Components/OTP Field',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '[Base UI docs](https://base-ui.com/react/components/otp-field)',
      },
    },
  },
} satisfies Meta;

export const Default = example('otp-field/hero', defaultSource);
export const Grouped = example('otp-field/grouped', groupedSource);
export const Password = example('otp-field/password', passwordSource);
