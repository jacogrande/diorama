import { Toggle as Base } from '@base-ui/react/toggle';
import { styled } from './styled';
import s from './toggle.module.css';

/**
 * A button that stays pressed: one thing that is on or off.
 *
 * How it works: pressed, it fills with ink from the point you touched, and it drains back to
 * that point when released. It takes `pressed`, `defaultPressed` and `onPressedChange`. Put one
 * or more in a `TogglePanel`, the outlined pill that frames them. An icon alone needs an
 * `aria-label`.
 *
 * Use it for a state of the thing you are working on: bold, a saved route, a pinned row.
 *
 * Don't use it:
 * - for a setting. Use `Switch`, which has its label beside it.
 * - for a set where one must be on. Use `ToggleGroup`.
 *
 * @example
 * <TogglePanel>
 *   <Toggle aria-label="Save this route">
 *     <HeartOutlineIcon />
 *   </Toggle>
 * </TogglePanel>
 */
export const Toggle = styled(Base, s.Button);
/**
 * The outlined pill that frames one `Toggle` or a row of them. A toggle ripples inside it and is
 * cut off at its outline.
 */
export const TogglePanel = styled('div', s.Panel);
