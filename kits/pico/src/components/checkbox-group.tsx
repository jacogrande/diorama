import { CheckboxGroup as Base } from '@base-ui/react/checkbox-group';
import { styled, theme } from './styled';
import s from './checkbox-group.module.css';

/**
 * A short list of tick boxes that share one value: the list of those that are ticked.
 *
 * How it works: give it `defaultValue` or `value` as an array, and give each `Checkbox.Root` a
 * `value`. `CheckboxGroupCaption` names the group, and its `id` goes in `aria-labelledby`. Each
 * row is a `CheckboxGroupItem`.
 *
 * Use it to pick any number from up to about seven options that are all worth seeing.
 *
 * Don't use it:
 * - for a longer list. Use `Combobox` with `multiple`.
 * - when exactly one must be chosen. Use `RadioGroup`.
 *
 * @example
 * <CheckboxGroup aria-labelledby={id} defaultValue={['email']}>
 *   <CheckboxGroupCaption id={id}>Send notices by</CheckboxGroupCaption>
 *   <CheckboxGroupItem>
 *     <Checkbox.Root value="email">
 *       <Checkbox.Indicator>
 *         <CheckIcon />
 *       </Checkbox.Indicator>
 *     </Checkbox.Root>
 *     Email
 *   </CheckboxGroupItem>
 * </CheckboxGroup>
 */
export const CheckboxGroup = styled(Base, s.CheckboxGroup);
/**
 * The words that name a `CheckboxGroup`. Point to its `id` from `aria-labelledby` on the group.
 */
export const CheckboxGroupCaption = styled('div', theme.Label);
/** One row of a `CheckboxGroup`: a label that wraps a `Checkbox.Root` and its words. */
export const CheckboxGroupItem = styled('label', s.Item);
