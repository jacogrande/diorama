import * as React from 'react';
import { Checkbox } from '@kit/checkbox';
import { CheckIcon, HorizontalRuleIcon } from '@kit/icons';
import { Table } from '@kit/table';

const apples = [
  { name: 'Fuji', harvest: 'October', crates: 18 },
  { name: 'Gala', harvest: 'August', crates: 42 },
  { name: 'Granny Smith', harvest: 'November', crates: 7 },
  { name: 'Honeycrisp', harvest: 'September', crates: 26 },
];

export default function ExampleTable() {
  const [chosen, setChosen] = React.useState<string[]>(['Gala']);
  const all = chosen.length === apples.length;

  return (
    <Table.Container>
      <Table.Root>
        <Table.Caption>Apples in store</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.Head>
              <Checkbox.Root
                aria-label="Choose all"
                checked={all}
                indeterminate={chosen.length > 0 && !all}
                onCheckedChange={(checked) =>
                  setChosen(checked ? apples.map(({ name }) => name) : [])
                }
              >
                <Checkbox.Indicator>
                  {all ? <CheckIcon /> : <HorizontalRuleIcon />}
                </Checkbox.Indicator>
              </Checkbox.Root>
            </Table.Head>
            <Table.Head>Variety</Table.Head>
            <Table.Head>Harvest</Table.Head>
            <Table.Head data-numeric>Crates</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {apples.map(({ name, harvest, crates }) => (
            <Table.Row key={name} data-selected={chosen.includes(name) || undefined}>
              <Table.Cell>
                <Checkbox.Root
                  aria-label={`Choose ${name}`}
                  checked={chosen.includes(name)}
                  onCheckedChange={(checked) =>
                    setChosen(
                      checked ? [...chosen, name] : chosen.filter((other) => other !== name),
                    )
                  }
                >
                  <Checkbox.Indicator>
                    <CheckIcon />
                  </Checkbox.Indicator>
                </Checkbox.Root>
              </Table.Cell>
              <Table.RowHead>{name}</Table.RowHead>
              <Table.Cell>{harvest}</Table.Cell>
              <Table.Cell data-numeric>{crates}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Table.Container>
  );
}
