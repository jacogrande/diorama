import * as React from 'react';
import { Menubar, MenubarMenu } from '@kit/menubar';
import { Menu } from '@kit/menu';
import { CaretRightIcon } from '@kit/icons';

export default function ExampleMenubar() {
  return (
    <Menubar>
      <Menu.Root>
        <MenubarMenu.Trigger>File</MenubarMenu.Trigger>
        <Menu.Portal>
          <MenubarMenu.Positioner sideOffset={4}>
            <MenubarMenu.Popup>
              <MenubarMenu.Item onClick={handleClick}>New</MenubarMenu.Item>
              <MenubarMenu.Item onClick={handleClick}>Open</MenubarMenu.Item>
              <MenubarMenu.Item onClick={handleClick}>Save</MenubarMenu.Item>

              <Menu.SubmenuRoot>
                <MenubarMenu.SubmenuTrigger>
                  Export
                  <CaretRightIcon />
                </MenubarMenu.SubmenuTrigger>
                <Menu.Portal>
                  <MenubarMenu.Positioner sideOffset={-4} alignOffset={-4}>
                    <MenubarMenu.Popup>
                      <MenubarMenu.Item onClick={handleClick}>PDF</MenubarMenu.Item>
                      <MenubarMenu.Item onClick={handleClick}>PNG</MenubarMenu.Item>
                      <MenubarMenu.Item onClick={handleClick}>SVG</MenubarMenu.Item>
                    </MenubarMenu.Popup>
                  </MenubarMenu.Positioner>
                </Menu.Portal>
              </Menu.SubmenuRoot>

              <MenubarMenu.Separator />
              <MenubarMenu.Item onClick={handleClick}>Print</MenubarMenu.Item>
            </MenubarMenu.Popup>
          </MenubarMenu.Positioner>
        </Menu.Portal>
      </Menu.Root>

      <Menu.Root>
        <MenubarMenu.Trigger>Edit</MenubarMenu.Trigger>
        <Menu.Portal>
          <MenubarMenu.Positioner sideOffset={4}>
            <MenubarMenu.Popup>
              <MenubarMenu.Item onClick={handleClick}>Cut</MenubarMenu.Item>
              <MenubarMenu.Item onClick={handleClick}>Copy</MenubarMenu.Item>
              <MenubarMenu.Item onClick={handleClick}>Paste</MenubarMenu.Item>
            </MenubarMenu.Popup>
          </MenubarMenu.Positioner>
        </Menu.Portal>
      </Menu.Root>

      <Menu.Root>
        <MenubarMenu.Trigger>View</MenubarMenu.Trigger>
        <Menu.Portal>
          <MenubarMenu.Positioner sideOffset={4}>
            <MenubarMenu.Popup>
              <MenubarMenu.Item onClick={handleClick}>Zoom In</MenubarMenu.Item>
              <MenubarMenu.Item onClick={handleClick}>Zoom Out</MenubarMenu.Item>

              <Menu.SubmenuRoot>
                <MenubarMenu.SubmenuTrigger>
                  Layout
                  <CaretRightIcon />
                </MenubarMenu.SubmenuTrigger>
                <Menu.Portal>
                  <MenubarMenu.Positioner sideOffset={-4} alignOffset={-4}>
                    <MenubarMenu.Popup>
                      <MenubarMenu.Item onClick={handleClick}>Single Page</MenubarMenu.Item>
                      <MenubarMenu.Item onClick={handleClick}>Two Pages</MenubarMenu.Item>
                      <MenubarMenu.Item onClick={handleClick}>Continuous</MenubarMenu.Item>
                    </MenubarMenu.Popup>
                  </MenubarMenu.Positioner>
                </Menu.Portal>
              </Menu.SubmenuRoot>

              <MenubarMenu.Separator />
              <MenubarMenu.Item onClick={handleClick}>Full Screen</MenubarMenu.Item>
            </MenubarMenu.Popup>
          </MenubarMenu.Positioner>
        </Menu.Portal>
      </Menu.Root>

      <Menu.Root disabled>
        <MenubarMenu.Trigger>Help</MenubarMenu.Trigger>
      </Menu.Root>
    </Menubar>
  );
}

function handleClick(event: React.MouseEvent<HTMLElement>) {
  // eslint-disable-next-line no-console
  console.log(`${event.currentTarget.textContent} clicked`);
}
