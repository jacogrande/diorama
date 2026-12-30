import { Button as Base } from '@base-ui/react/button';
import { styled } from './styled';
import s from './button.module.css';

/**
 * A pill that does one thing when you press it.
 *
 * How it works: it is Base UI's `Button`, so it takes `disabled`, `focusableWhenDisabled` and
 * `render`. Plain, it is filled with ink, which marks the main action. Under the pointer it fills
 * and swells a little. Pressed, one ring ripples out from the point you touched.
 *
 * - `data-tone="quiet"`: an outline with no fill, for every button that isn't the main one.
 * - `data-color="red"`: for a button that deletes or can't be undone.
 *
 * Use it for an action: save, send, add, open a dialog.
 *
 * Don't use it:
 * - more than once per view as the filled one. Make the others quiet.
 * - to go to another page. Use a link, or pass one in with `render={<a href="..." />}`.
 * - for a state that stays on. Use `Toggle`, or `Switch` for a setting.
 *
 * @example
 * <Button>Save changes</Button>
 * <Button data-tone="quiet">Cancel</Button>
 * <Button data-tone="quiet" data-color="red">Delete route</Button>
 */
export const Button = styled(Base, s.Button);
