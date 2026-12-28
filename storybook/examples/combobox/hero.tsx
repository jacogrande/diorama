import * as React from 'react';
import { Combobox } from '@kit/combobox';
import { CaretDownIcon, CheckIcon, XIcon } from '@kit/icons';

export default function ExampleCombobox() {
  const id = React.useId();
  return (
    <Combobox.Root items={fruits}>
      <Combobox.Field>
        <label htmlFor={id}>Choose a fruit</label>
        <Combobox.InputGroup>
          <Combobox.Input placeholder="e.g. Apple" id={id} />
          <Combobox.ActionButtons>
            <Combobox.Clear aria-label="Clear selection">
              <XIcon />
            </Combobox.Clear>
            <Combobox.Trigger aria-label="Open popup">
              <CaretDownIcon />
            </Combobox.Trigger>
          </Combobox.ActionButtons>
        </Combobox.InputGroup>
      </Combobox.Field>

      <Combobox.Portal>
        <Combobox.Positioner sideOffset={4}>
          <Combobox.Popup>
            <Combobox.Empty>
              <Combobox.EmptyMessage>No fruits found.</Combobox.EmptyMessage>
            </Combobox.Empty>
            <Combobox.List>
              {(item: Fruit) => (
                <Combobox.Item key={item.value} value={item}>
                  <Combobox.ItemIndicator>
                    <CheckIcon />
                  </Combobox.ItemIndicator>
                  <Combobox.ItemText>{item.label}</Combobox.ItemText>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}

interface Fruit {
  label: string;
  value: string;
}

const fruits: Fruit[] = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Orange', value: 'orange' },
  { label: 'Pineapple', value: 'pineapple' },
  { label: 'Grape', value: 'grape' },
  { label: 'Mango', value: 'mango' },
  { label: 'Strawberry', value: 'strawberry' },
  { label: 'Blueberry', value: 'blueberry' },
  { label: 'Raspberry', value: 'raspberry' },
  { label: 'Blackberry', value: 'blackberry' },
  { label: 'Cherry', value: 'cherry' },
  { label: 'Peach', value: 'peach' },
  { label: 'Pear', value: 'pear' },
  { label: 'Plum', value: 'plum' },
  { label: 'Kiwi', value: 'kiwi' },
  { label: 'Watermelon', value: 'watermelon' },
  { label: 'Cantaloupe', value: 'cantaloupe' },
  { label: 'Honeydew', value: 'honeydew' },
  { label: 'Papaya', value: 'papaya' },
  { label: 'Guava', value: 'guava' },
  { label: 'Lychee', value: 'lychee' },
  { label: 'Pomegranate', value: 'pomegranate' },
  { label: 'Apricot', value: 'apricot' },
  { label: 'Grapefruit', value: 'grapefruit' },
  { label: 'Passionfruit', value: 'passionfruit' },
];
