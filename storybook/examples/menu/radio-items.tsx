import * as React from 'react';
import { Menu } from '@kit/menu';
import { CaretDownIcon, CheckIcon } from '@kit/icons';

export default function ExampleMenu() {
  const [value, setValue] = React.useState('date');
  return (
    <Menu.Root>
      <Menu.Trigger>
        Sort <CaretDownIcon />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner sideOffset={8} align="start">
          <Menu.Popup>
            <Menu.RadioGroup value={value} onValueChange={setValue}>
              <Menu.RadioItem value="date">
                <Menu.RadioItemIndicator>
                  <CheckIcon />
                </Menu.RadioItemIndicator>
                <Menu.RadioItemText>Date</Menu.RadioItemText>
              </Menu.RadioItem>
              <Menu.RadioItem value="name">
                <Menu.RadioItemIndicator>
                  <CheckIcon />
                </Menu.RadioItemIndicator>
                <Menu.RadioItemText>Name</Menu.RadioItemText>
              </Menu.RadioItem>
              <Menu.RadioItem value="type">
                <Menu.RadioItemIndicator>
                  <CheckIcon />
                </Menu.RadioItemIndicator>
                <Menu.RadioItemText>Type</Menu.RadioItemText>
              </Menu.RadioItem>
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
