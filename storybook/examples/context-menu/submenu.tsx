import { ContextMenu } from '@kit/context-menu';
import { CaretRightIcon } from '@kit/icons';

export default function ExampleContextMenu() {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger>Right click here</ContextMenu.Trigger>
      <ContextMenu.Portal>
        <ContextMenu.Positioner>
          <ContextMenu.Popup>
            <ContextMenu.Item>Add to Library</ContextMenu.Item>

            <ContextMenu.SubmenuRoot>
              <ContextMenu.SubmenuTrigger>
                Add to Playlist
                <CaretRightIcon />
              </ContextMenu.SubmenuTrigger>
              <ContextMenu.Portal>
                <ContextMenu.Positioner alignOffset={-4} sideOffset={-4}>
                  <ContextMenu.SubmenuPopup>
                    <ContextMenu.Item>Get Up!</ContextMenu.Item>
                    <ContextMenu.Item>Inside Out</ContextMenu.Item>
                    <ContextMenu.Item>Night Beats</ContextMenu.Item>
                    <ContextMenu.Separator />
                    <ContextMenu.Item>New playlist…</ContextMenu.Item>
                  </ContextMenu.SubmenuPopup>
                </ContextMenu.Positioner>
              </ContextMenu.Portal>
            </ContextMenu.SubmenuRoot>

            <ContextMenu.Separator />
            <ContextMenu.Item>Play Next</ContextMenu.Item>
            <ContextMenu.Item>Play Last</ContextMenu.Item>
            <ContextMenu.Separator />
            <ContextMenu.Item>Favorite</ContextMenu.Item>
            <ContextMenu.Item>Share</ContextMenu.Item>
          </ContextMenu.Popup>
        </ContextMenu.Positioner>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  );
}
