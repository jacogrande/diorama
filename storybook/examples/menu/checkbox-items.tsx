import * as React from 'react';
import { Menu } from '@kit/menu';
import { CaretDownIcon, CheckIcon } from '@kit/icons';

export default function ExampleMenu() {
  const [showMinimap, setShowMinimap] = React.useState(true);
  const [showSearch, setShowSearch] = React.useState(true);
  const [showSidebar, setShowSidebar] = React.useState(false);

  return (
    <Menu.Root>
      <Menu.Trigger>
        Workspace <CaretDownIcon />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner sideOffset={8} align="start">
          <Menu.Popup>
            <Menu.CheckboxItem checked={showMinimap} onCheckedChange={setShowMinimap}>
              <Menu.CheckboxItemIndicator>
                <CheckIcon />
              </Menu.CheckboxItemIndicator>
              <Menu.CheckboxItemText>Minimap</Menu.CheckboxItemText>
            </Menu.CheckboxItem>
            <Menu.CheckboxItem checked={showSearch} onCheckedChange={setShowSearch}>
              <Menu.CheckboxItemIndicator>
                <CheckIcon />
              </Menu.CheckboxItemIndicator>
              <Menu.CheckboxItemText>Search</Menu.CheckboxItemText>
            </Menu.CheckboxItem>
            <Menu.CheckboxItem checked={showSidebar} onCheckedChange={setShowSidebar}>
              <Menu.CheckboxItemIndicator>
                <CheckIcon />
              </Menu.CheckboxItemIndicator>
              <Menu.CheckboxItemText>Sidebar</Menu.CheckboxItemText>
            </Menu.CheckboxItem>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
