import { styled, theme } from './styled';
import s from './card.module.css';

/**
 * A raised sheet that holds one group of related things.
 *
 * How it works: `Root` is a `section`. `Card.Header` holds a `Card.Title`, which is an `h2`, and
 * at most one quiet button at its right. `Card.Body` stacks what is in it 16px apart, with 16px of
 * padding. `Table.Container` goes straight inside `Root` and not in `Body`, so its
 * lines reach the card's edges.
 *
 * Use it for each part of a screen that has a name: the items on an agenda, the details of a
 * permit, the history of a record.
 *
 * Don't use it:
 * - inside another card. Use a `Fieldset`, or a heading and space.
 * - round the title of the page, the tabs or the whole page.
 * - as something to press. Put a link or a button in it.
 *
 * @example
 * <Card.Root>
 *   <Card.Header>
 *     <Card.Title>Meeting details</Card.Title>
 *   </Card.Header>
 *   <Card.Body>
 *     <Field.Root>
 *       <Field.Label>Location</Field.Label>
 *       <Field.Control />
 *     </Field.Root>
 *   </Card.Body>
 * </Card.Root>
 */
export const Card = {
  Root: styled('section', theme.Sheet, s.Card),
  Header: styled('header', s.Header),
  Title: styled('h2', s.Title),
  Body: styled('div', s.Body),
};
