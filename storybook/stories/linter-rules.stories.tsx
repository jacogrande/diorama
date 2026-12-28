import type { Meta, StoryObj } from '@storybook/react-vite';
import { LinterRules } from './linter-rules';

export default {
  title: 'Linter rules',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export const RuleEditor: StoryObj = {
  // A new key drops one kit's edits when you switch to another.
  render: (_args, { globals }) => <LinterRules key={globals.kit} kit={globals.kit} />,
};
