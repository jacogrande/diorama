import * as React from 'react';
import { CaretDownIcon, CaretUpDownIcon, CaretUpIcon } from './icons';
import { styled, theme } from './styled';
import s from './table.module.css';

// Base UI has no table, so this one is the kit's own. Every kit has the same parts.
type Direction = 'ascending' | 'descending';

interface SortHeadProps extends Omit<React.ComponentPropsWithoutRef<'th'>, 'aria-sort'> {
  /** How the rows are sorted by this column now. Leave it out when they aren't. */
  direction?: Direction;
  /** Called with the way to sort next: ascending first, then the other way each time. */
  onSort: (next: Direction) => void;
}

const HeadCell = styled('th', s.Head);
const RowHeadCell = styled('th', s.RowHead);

const Head = React.forwardRef<HTMLTableCellElement, React.ComponentPropsWithoutRef<'th'>>(
  function Head(props, ref) {
    return <HeadCell scope="col" {...props} ref={ref} />;
  },
);

const RowHead = React.forwardRef<HTMLTableCellElement, React.ComponentPropsWithoutRef<'th'>>(
  function RowHead(props, ref) {
    return <RowHeadCell scope="row" {...props} ref={ref} />;
  },
);

const SortHead = React.forwardRef<HTMLTableCellElement, SortHeadProps>(function SortHead(
  { direction, onSort, children, ...props },
  ref,
) {
  const Icon =
    direction === 'ascending'
      ? CaretUpIcon
      : direction === 'descending'
        ? CaretDownIcon
        : CaretUpDownIcon;
  return (
    <Head {...props} ref={ref} aria-sort={direction}>
      <button
        type="button"
        className={s.Sort}
        onClick={() => onSort(direction === 'ascending' ? 'descending' : 'ascending')}
      >
        {children}
        <Icon aria-hidden />
      </button>
    </Head>
  );
});

/** The one cell of a table with no rows. `colSpan` is how many columns the table has. */
function Empty({ colSpan, children }: { colSpan: number; children: React.ReactNode }) {
  return (
    <tr>
      <td className={s.Empty} colSpan={colSpan}>
        {children}
      </td>
    </tr>
  );
}

/**
 * Rows of things that share the same columns.
 *
 * How it works: `Table.Container` is a card. Inside a `Card.Root` it loses its own frame, so the
 * lines reach the card's edges. Rows are 38px high. A chosen row has a pale indigo wash behind it.
 * `Container` scrolls sideways when the table is wider than its place, so the page never does.
 * `Root` is the `table`. It holds a `Caption` that names it, a `Header`, a `Body` and an optional
 * `Footer`, each with `Row`s. `Head` is the heading of a column and `RowHead` is the cell that
 * names its row, so screen readers can say both. Every other cell is a `Cell`.
 * - For a column of numbers, put `data-numeric` on its `Head` and on each `Cell`. The figures line up
 *   on the right.
 * - To sort, use `SortHead` in place of `Head`. Tell it the `direction` now, and sort the rows in
 *   `onSort`, which gets the next one.
 * - To choose rows, put a `Checkbox` in the first `Cell` and `data-selected` on the `Row`.
 * - When there are no rows, put `Empty` in the `Body`. Say why it is empty and what to do.
 *
 * Use it for things people compare or look up: agenda items, permits, requests, fees.
 *
 * Don't use it:
 * - to lay out a form or a page.
 * - for a list with one thing in each row. Use a `ul`, or `Listbox` to pick from it.
 * - without a name. Give it a `Caption`, or point `aria-labelledby` on `Root` at a heading.
 *
 * @example
 * <Table.Container>
 *   <Table.Root>
 *     <Table.Caption>Permit fees</Table.Caption>
 *     <Table.Header>
 *       <Table.Row>
 *         <Table.Head>Address</Table.Head>
 *         <Table.Head data-numeric>Fee</Table.Head>
 *       </Table.Row>
 *     </Table.Header>
 *     <Table.Body>
 *       <Table.Row>
 *         <Table.RowHead>18 Quarry Road</Table.RowHead>
 *         <Table.Cell data-numeric>$240.00</Table.Cell>
 *       </Table.Row>
 *       <Table.Row>
 *         <Table.RowHead>3 Ferry Lane</Table.RowHead>
 *         <Table.Cell data-numeric>$85.00</Table.Cell>
 *       </Table.Row>
 *     </Table.Body>
 *     <Table.Footer>
 *       <Table.Row>
 *         <Table.RowHead>Total</Table.RowHead>
 *         <Table.Cell data-numeric>$325.00</Table.Cell>
 *       </Table.Row>
 *     </Table.Footer>
 *   </Table.Root>
 * </Table.Container>
 */
export const Table = {
  Container: styled('div', theme.Sheet, s.Container),
  Root: styled('table', s.Table),
  Caption: styled('caption', s.Caption),
  Header: styled('thead', s.Header),
  Body: styled('tbody', s.Body),
  Footer: styled('tfoot', s.Footer),
  Row: styled('tr', s.Row),
  Head,
  SortHead,
  RowHead,
  Cell: styled('td', s.Cell),
  Empty,
};
