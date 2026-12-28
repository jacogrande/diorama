import { Toolbar } from '@kit/toolbar';
import { Select } from '@kit/select';
import { CaretUpDownIcon, CheckIcon } from '@kit/icons';

export default function ExampleToolbar() {
  return (
    <Toolbar.Root>
      <Toolbar.ToggleGroup aria-label="Alignment">
        <Toolbar.Toggle aria-label="Align left" value="align-left">
          Align Left
        </Toolbar.Toggle>
        <Toolbar.Toggle aria-label="Align right" value="align-right">
          Align Right
        </Toolbar.Toggle>
      </Toolbar.ToggleGroup>
      <Toolbar.Separator />
      <Toolbar.Group aria-label="Numerical format">
        <Toolbar.Button aria-label="Format as currency">$</Toolbar.Button>
        <Toolbar.Button aria-label="Format as percent">%</Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Separator />
      <Select.Root defaultValue="Helvetica">
        <Toolbar.SelectTrigger>
          <Select.Value />
          <Select.Icon>
            <CaretUpDownIcon />
          </Select.Icon>
        </Toolbar.SelectTrigger>
        <Select.Portal>
          <Select.Positioner sideOffset={4} alignItemWithTrigger={false}>
            <Select.Popup>
              <Select.Item value="Helvetica">
                <Select.ItemIndicator>
                  <CheckIcon />
                </Select.ItemIndicator>
                <Select.ItemText>Helvetica</Select.ItemText>
              </Select.Item>
              <Select.Item value="Arial">
                <Select.ItemIndicator>
                  <CheckIcon />
                </Select.ItemIndicator>
                <Select.ItemText>Arial</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
      <Toolbar.Separator />
      <Toolbar.Link href="#">Edited 51m ago</Toolbar.Link>
    </Toolbar.Root>
  );
}
