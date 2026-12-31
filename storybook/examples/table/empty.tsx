import { Table } from '@kit/table';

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
          <Table.Empty colSpan={3}>The store is empty. Add a crate to start the list.</Table.Empty>
        </Table.Body>
      </Table.Root>
    </Table.Container>
  );
}
