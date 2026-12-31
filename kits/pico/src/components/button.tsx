import { Button as Base } from '@base-ui/react/button';
import { styled, theme } from './styled';
import s from './button.module.css';

/**
 * A button for an action. It is a key: the face drops when you press it.
 *
 * How it works: without a tone it is the main button, filled with indigo. `data-tone` makes it
 * something else:
 * - `quiet`: a pale key, for every other action on the screen.
 * - `flat`: smaller and with no edge until you point at it, for an action that repeats down a
 *   list.
 * - `danger`: a quiet key with raspberry words, for what can't be undone.
 *
 * The triggers of dialogs, drawers and menus are quiet buttons already. To make one the main
 * button, pass it in: `<Dialog.Trigger render={<Button />}>`.
 *
 * Use one main button to a view, for the step that moves the record on. Say what it does and to
 * what, as in "Publish revision 3".
 *
 * Don't use it:
 * - to go to another page. Use a link.
 * - for something that stays on or off. Use `Toggle` or `Switch`.
 * - with a tone it doesn't have. The linter reports it.
 *
 * @example
 * <Button data-tone="quiet">Preview packet</Button>
 * <Button>Publish revision 3</Button>
 */
export const Button = styled(Base, theme.Control, s.Button);
