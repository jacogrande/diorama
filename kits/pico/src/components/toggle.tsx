import { Toggle as Base } from '@base-ui/react/toggle';
import { styled, theme } from './styled';
import s from './toggle.module.css';

/**
 * One button that stays down until you press it again.
 *
 * How it works: it is a quiet key. When it is on, it stays down and fills with indigo. Give it
 * `defaultPressed`, or `pressed` with `onPressedChange`. Keep its words or its `aria-label` the
 * same in both states.
 *
 * Use it for a view option or a mark on one thing, such as following a request.
 *
 * Don't use it:
 * - for a setting. Use `Switch`.
 * - for one of several options. Use `ToggleGroup`.
 * - for an action that happens once. Use `Button`.
 *
 * @example
 * <Toggle aria-label="Follow this request">
 *   <BellIcon size={16} aria-hidden />
 * </Toggle>
 */
export const Toggle = styled(Base, theme.Control, s.Toggle, theme.Chosen);

// A layout element from the stock examples; not part of Base UI.
/** A plain `div` to put a `Toggle` in. The shared examples use it, and you don't need it. */
export const TogglePanel = styled('div');
