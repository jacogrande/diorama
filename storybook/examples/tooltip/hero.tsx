import { Tooltip } from '@kit/tooltip';
import { BoldIcon, ItalicIcon, UnderlineIcon } from '@kit/icons';

export default function ExampleTooltip() {
  return (
    <Tooltip.Provider>
      <Tooltip.Panel>
        <Tooltip.Root>
          <Tooltip.Trigger aria-label="Bold">
            <BoldIcon aria-hidden="true" />
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner sideOffset={11}>
              <Tooltip.Popup>
                <Tooltip.Arrow />
                Bold
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>

        <Tooltip.Root>
          <Tooltip.Trigger aria-label="Italic">
            <ItalicIcon aria-hidden="true" />
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner sideOffset={11}>
              <Tooltip.Popup>
                <Tooltip.Arrow />
                Italic
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>

        <Tooltip.Root>
          <Tooltip.Trigger aria-label="Underline">
            <UnderlineIcon aria-hidden="true" />
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner sideOffset={11}>
              <Tooltip.Popup>
                <Tooltip.Arrow />
                Underline
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
      </Tooltip.Panel>
    </Tooltip.Provider>
  );
}
