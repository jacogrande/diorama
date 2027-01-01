import * as React from 'react';
import { Combobox } from '@kit/combobox';
import { CaretUpDownIcon, CheckIcon, XIcon } from '@kit/icons';
import { Select } from '@kit/select';

const products = ['Permits', 'Records', 'Bookings'];
const modules = [
  { value: 'agenda', label: 'Agenda builder' },
  { value: 'archive', label: 'Archive search' },
  { value: 'bids', label: 'Bid evaluation' },
  { value: 'calendar', label: 'Council calendar' },
  { value: 'contracts', label: 'Contract renewals' },
  { value: 'fees', label: 'Fee collection' },
  { value: 'inspections', label: 'Inspection scheduling' },
  { value: 'licenses', label: 'License renewals' },
  { value: 'notices', label: 'Public notices' },
  { value: 'parcels', label: 'Parcel lookup' },
  { value: 'requests', label: 'Public records requests and redaction' },
  { value: 'rooms', label: 'Room reservations' },
];
type Module = (typeof modules)[number];

export default function SearchableSelect() {
  const [module, setModule] = React.useState<Module | null>(null);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--pico-space-6)' }}>
      <Select.Field>
        <Select.Root defaultValue="Records">
          <Select.Label>Product</Select.Label>
          <Select.Trigger style={{ width: '14rem' }}>
            <Select.Value />
            <Select.Icon>
              <CaretUpDownIcon />
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner sideOffset={4}>
              <Select.Popup>
                <Select.List>
                  {products.map((product) => (
                    <Select.Item key={product} value={product}>
                      <Select.ItemIndicator>
                        <CheckIcon />
                      </Select.ItemIndicator>
                      <Select.ItemText>{product}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      </Select.Field>
      <Combobox.Root
        items={modules}
        value={module}
        onValueChange={setModule}
        isItemEqualToValue={(a, b) => a.value === b.value}
        autoHighlight
      >
        <Combobox.Field style={{ width: '14rem', maxWidth: '100%' }}>
          <Combobox.Label>Module or capability</Combobox.Label>
          <Combobox.SelectTrigger placeholder="Choose a module" />
        </Combobox.Field>
        <Combobox.Portal>
          <Combobox.Positioner sideOffset={4}>
            <Combobox.SearchPopup aria-label="Module or capability">
              <Combobox.SearchGroup>
                <Combobox.Input aria-label="Search modules" placeholder="Search modules" />
                <Combobox.ActionButtons>
                  <Combobox.Clear tabIndex={0} aria-label="Clear selection">
                    <XIcon />
                  </Combobox.Clear>
                </Combobox.ActionButtons>
              </Combobox.SearchGroup>
              <Combobox.Empty>
                <Combobox.EmptyMessage>
                  No matching modules. Try another name.
                </Combobox.EmptyMessage>
              </Combobox.Empty>
              <Combobox.List>
                {(item: Module) => (
                  <Combobox.Item key={item.value} value={item}>
                    <Combobox.ItemIndicator>
                      <CheckIcon />
                    </Combobox.ItemIndicator>
                    <Combobox.ItemText>{item.label}</Combobox.ItemText>
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.SearchPopup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    </div>
  );
}
