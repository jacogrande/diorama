import * as React from 'react';
import { MoonIcon, SunIcon } from '@storybook/icons';
import { Button } from 'storybook/internal/components';
import { addons, types, useGlobals } from 'storybook/manager-api';
import { themes } from 'storybook/theming';

function ModeButton() {
  const [globals, updateGlobals] = useGlobals();
  const mode: 'light' | 'dark' = globals.mode;
  const next = mode === 'dark' ? 'light' : 'dark';

  React.useEffect(() => {
    // Undefined until the preview has loaded.
    if (mode) addons.setConfig({ theme: themes[mode] });
  }, [mode]);

  return (
    <Button
      variant="ghost"
      padding="small"
      ariaLabel={`Switch to ${next} mode`}
      onClick={() => updateGlobals({ mode: next })}
    >
      {mode === 'dark' ? <SunIcon /> : <MoonIcon />}
    </Button>
  );
}

addons.register('diorama/mode', () => {
  addons.add('diorama/mode/button', {
    type: types.TOOL,
    title: 'Mode',
    render: () => <ModeButton />,
  });
});
