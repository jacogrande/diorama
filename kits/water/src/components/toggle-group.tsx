import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup as Base } from '@base-ui/react/toggle-group';
import { styled } from './styled';
import s from './toggle-group.module.css';

/**
 * A panel of toggles that share one value.
 *
 * How it works: give it `defaultValue` or `value` as an array, and give each `ToggleGroupItem` a
 * `value`. One is on at a time, or any number with `multiple`. The arrow keys move along the row.
 * An item fills with ink from the point you pressed, and its ripple stays inside the panel.
 *
 * Use it for two to about five options shown as icons or single words: alignment, a list or a
 * grid, day or week.
 *
 * Don't use it:
 * - for options with longer labels in a form. Use `RadioGroup`.
 * - for a longer list. Use `Select`.
 *
 * @example
 * <ToggleGroup aria-label="View" defaultValue={['list']}>
 *   <ToggleGroupItem aria-label="List" value="list">
 *     <MenuIcon />
 *   </ToggleGroupItem>
 *   <ToggleGroupItem aria-label="Grid" value="grid">
 *     <GridIcon />
 *   </ToggleGroupItem>
 * </ToggleGroup>
 */
export const ToggleGroup = styled(Base, s.Panel);
/** `Toggle` with the group's own button styles. */
export const ToggleGroupItem = styled(Toggle, s.Button);
