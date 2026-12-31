import { Table } from '@kit/table';

const apples = [
  { name: 'Fuji', harvest: 'October', crates: 18 },
  { name: 'Gala', harvest: 'August', crates: 42 },
  { name: 'Granny Smith', harvest: 'November', crates: 7 },
  { name: 'Honeycrisp', harvest: 'September', crates: 26 },
];

export default function ExampleTable() {
  return (
    <Table.Container>
      <Table.Root>
        <Table.Caption>Apples in store</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.Head>Variety</Table.Head>
            <Table.Head>Harvest</Table.Head>
            <Table.Head data-numeric>Crates</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {apples.map(({ name, harvest, crates }) => (
            <Table.Row key={name}>
              <Table.RowHead>{name}</Table.RowHead>
              <Table.Cell>{harvest}</Table.Cell>
              <Table.Cell data-numeric>{crates}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
        <Table.Footer>
          <Table.Row>
            <Table.RowHead colSpan={2}>Total</Table.RowHead>
            <Table.Cell data-numeric>
              {apples.reduce((total, { crates }) => total + crates, 0)}
            </Table.Cell>
          </Table.Row>
        </Table.Footer>
      </Table.Root>
    </Table.Container>
  );
}
