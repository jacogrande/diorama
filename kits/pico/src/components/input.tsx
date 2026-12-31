import { Input as Base } from '@base-ui/react/input';
import { styled, theme } from './styled';
import s from './input.module.css';

/**
 * A text input alone, with no field round it.
 *
 * How it works: it is sunk into the page, 32px high and 10rem wide. Pass a `className` to change
 * the width. Text is 14px, and 16px on a touch screen so that a phone doesn't zoom in.
 * `InputLabel` is a label that wraps the words and the input.
 *
 * Use it where the label is somewhere else or isn't shown: a search box above a table, a cell in a
 * table. Give it an `aria-label` when no label is visible.
 *
 * Don't use it in a form that checks its values. Use `Field`, which adds the label, the note and
 * the error.
 *
 * @example
 * <Input type="search" aria-label="Search requests" placeholder="Search requests" />
 */
export const Input = styled(Base, theme.Well, s.Input);
/** A label that wraps its words and an `Input`, so the words are above it and name it. */
export const InputLabel = styled('label', theme.Label, s.Label);
