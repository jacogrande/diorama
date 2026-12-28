import { Popover } from '@kit/popover';
import { InfoIcon, XIcon } from '@kit/icons';

export default function ExamplePopover() {
  return (
    <Popover.Root>
      <Popover.Trigger aria-label="Shipping information">
        <InfoIcon />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner sideOffset={8}>
          <Popover.Popup>
            <Popover.Arrow />
            <Popover.Title>Free shipping</Popover.Title>
            <Popover.Description>
              Orders over $50 arrive in 3–5 business days at no extra cost.
            </Popover.Description>
            <Popover.Link href="#">View shipping policy</Popover.Link>
            <Popover.Close aria-label="Close">
              <XIcon />
            </Popover.Close>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
