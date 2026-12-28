import type { Menu as BaseMenu } from '@base-ui/react/menu';
import { Menu } from '@kit/menu';
import { CaretDownIcon, CaretRightIcon } from '@kit/icons';

export default function ExampleMenu() {
  return (
    <Menu.Root>
      <Menu.Trigger>
        Song <CaretDownIcon />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner sideOffset={8} align="start">
          <Menu.Popup>
            <Menu.Item>Add to Library</Menu.Item>

            <Menu.SubmenuRoot>
              <Menu.SubmenuTrigger>
                Add to Playlist
                <CaretRightIcon />
              </Menu.SubmenuTrigger>
              <Menu.Portal>
                <Menu.Positioner sideOffset={getOffset} alignOffset={getOffset}>
                  <Menu.Popup>
                    <Menu.Item>Get Up!</Menu.Item>
                    <Menu.Item>Inside Out</Menu.Item>
                    <Menu.Item>Night Beats</Menu.Item>
                    <Menu.Separator />
                    <Menu.Item>New playlist…</Menu.Item>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.SubmenuRoot>

            <Menu.Separator />
            <Menu.Item>Play Next</Menu.Item>
            <Menu.Item>Play Last</Menu.Item>
            <Menu.Separator />
            <Menu.Item>Favorite</Menu.Item>
            <Menu.Item>Share</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

function getOffset({ side }: { side: BaseMenu.Positioner.Props['side'] }) {
  return side === 'top' || side === 'bottom' ? 4 : -4;
}
