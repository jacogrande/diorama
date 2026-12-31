import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup as Base } from '@base-ui/react/toggle-group';
import { styled, theme } from './styled';

/**
 * A groove of toggles that share one value.
 *
 * How it works: give it `defaultValue` or `value` as an array, and give each `ToggleGroupItem` a
 * `value`. One is on at a time, or any number with `multiple`. The one that is on fills with
 * indigo. The arrow keys move along the row.
 *
 * Use it for two to about five options shown as icons or single words: a list or a map, day or
 * week, open or closed requests.
 *
 * Don't use it:
 * - to switch between the parts of a record. Use `Tabs`.
 * - for options with longer labels in a form. Use `RadioGroup`.
 * - for a longer list. Use `Select`.
 *
 * @example
 * <ToggleGroup aria-label="Calendar view" defaultValue={['week']}>
 *   <ToggleGroupItem value="day">Day</ToggleGroupItem>
 *   <ToggleGroupItem value="week">Week</ToggleGroupItem>
 * </ToggleGroup>
 */
export const ToggleGroup = styled(Base, theme.Track);
/**
 * One choice in a `ToggleGroup`. Give it a `value`, and an `aria-label` when it is only an icon.
 */
export const ToggleGroupItem = styled(Toggle, theme.Bare, theme.Chosen);
