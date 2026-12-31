import * as React from 'react';
import { Table } from '@kit/table';

const apples = [
  { name: 'Fuji', harvest: 'October', crates: 18 },
  { name: 'Gala', harvest: 'August', crates: 42 },
  { name: 'Granny Smith', harvest: 'November', crates: 7 },
  { name: 'Honeycrisp', harvest: 'September', crates: 26 },
];

type Column = 'name' | 'crates';

export default function ExampleTable() {
  const [sort, setSort] = React.useState<{
    column: Column;
    direction: 'ascending' | 'descending';
  }>({ column: 'name', direction: 'ascending' });

  const sorted = apples.toSorted((a, b) => {
    const order = sort.column === 'name' ? a.name.localeCompare(b.name) : a.crates - b.crates;
    return sort.direction === 'ascending' ? order : -order;
  });

  /** The props that make a heading sort by one column. */
  const sorts = (column: Column) => ({
    direction: sort.column === column ? sort.direction : undefined,
    onSort: (direction: 'ascending' | 'descending') => setSort({ column, direction }),
  });

  return (
    <Table.Container>
      <Table.Root>
        <Table.Caption>Apples in store</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.SortHead {...sorts('name')}>Variety</Table.SortHead>
            <Table.Head>Harvest</Table.Head>
            <Table.SortHead data-numeric {...sorts('crates')}>
              Crates
            </Table.SortHead>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {sorted.map(({ name, harvest, crates }) => (
            <Table.Row key={name}>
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
