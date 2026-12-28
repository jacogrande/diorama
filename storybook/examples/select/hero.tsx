import { Select } from '@kit/select';
import { CaretDownIcon, CaretUpDownIcon, CaretUpIcon, CheckIcon } from '@kit/icons';

const apples = [
  { label: 'Gala', value: 'gala' },
  { label: 'Fuji', value: 'fuji' },
  { label: 'Honeycrisp', value: 'honeycrisp' },
  { label: 'Granny Smith', value: 'granny-smith' },
  { label: 'Pink Lady', value: 'pink-lady' },
];

export default function ExampleSelect() {
  return (
    <Select.Field>
      <Select.Root items={apples}>
        <Select.Label>Apple</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Select apple" />
          <Select.Icon>
            <CaretUpDownIcon />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner sideOffset={4}>
            <Select.Popup>
              <Select.ScrollUpArrow>
                <CaretUpIcon />
              </Select.ScrollUpArrow>
              <Select.List>
                {apples.map(({ label, value }) => (
                  <Select.Item key={label} value={value}>
                    <Select.ItemIndicator>
                      <CheckIcon />
                    </Select.ItemIndicator>
                    <Select.ItemText>{label}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.List>
              <Select.ScrollDownArrow>
                <CaretDownIcon />
              </Select.ScrollDownArrow>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </Select.Field>
  );
}
