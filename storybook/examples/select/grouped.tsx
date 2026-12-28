import * as React from 'react';
import { Select } from '@kit/select';
import { CaretDownIcon, CaretUpDownIcon, CaretUpIcon, CheckIcon } from '@kit/icons';

export default function ExampleSelectGrouped() {
  return (
    <Select.Field>
      <Select.Root items={groupedProduce}>
        <Select.Label>Produce</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Select produce" />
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
                {groupedProduce.map((group, index) => (
                  <React.Fragment key={group.value}>
                    <Select.Group>
                      <Select.GroupLabel>{group.value}</Select.GroupLabel>
                      {group.items.map((item) => (
                        <Select.Item key={item.value} value={item.value}>
                          <Select.ItemIndicator>
                            <CheckIcon />
                          </Select.ItemIndicator>
                          <Select.ItemText>{item.label}</Select.ItemText>
                        </Select.Item>
                      ))}
                    </Select.Group>
                    {index < groupedProduce.length - 1 ? <Select.Separator /> : null}
                  </React.Fragment>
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

const groupedProduce = [
  {
    value: 'Fruits',
    items: [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
      { value: 'mango', label: 'Mango' },
      { value: 'kiwi', label: 'Kiwi' },
      { value: 'grape', label: 'Grape' },
      { value: 'orange', label: 'Orange' },
      { value: 'strawberry', label: 'Strawberry' },
      { value: 'watermelon', label: 'Watermelon' },
    ],
  },
  {
    value: 'Vegetables',
    items: [
      { value: 'broccoli', label: 'Broccoli' },
      { value: 'carrot', label: 'Carrot' },
      { value: 'cauliflower', label: 'Cauliflower' },
      { value: 'cucumber', label: 'Cucumber' },
      { value: 'kale', label: 'Kale' },
      { value: 'pepper', label: 'Bell pepper' },
      { value: 'spinach', label: 'Spinach' },
      { value: 'zucchini', label: 'Zucchini' },
    ],
  },
];
