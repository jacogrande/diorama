import { Drawer } from '@kit/drawer';

export default function ExampleDrawer() {
  return (
    <Drawer.Root swipeDirection="right">
      <Drawer.Trigger>Open drawer</Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Viewport>
          <Drawer.Popup>
            <Drawer.Content>
              <Drawer.Title>Drawer</Drawer.Title>
              <Drawer.Description>
                This is a drawer that slides in from the side. You can swipe to dismiss it.
              </Drawer.Description>
              <Drawer.Actions>
                <Drawer.Close>Close</Drawer.Close>
              </Drawer.Actions>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
