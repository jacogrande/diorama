import { Select as Base } from '@base-ui/react/select';
import { styled, theme, trigger } from './styled';
import s from './select.module.css';

/**
 * A control that shows one value and opens a list to change it.
 *
 * How it works: `Trigger` is raised, unlike a text field, and shows the `Value` with an icon at
 * its end. The `Popup` holds a `List` of `Item`s, each with an `ItemIndicator` for its tick and an
 * `ItemText`. Give `Root` the `items`, so that `Value` can show the label of what was picked.
 * `Select.Field` stacks the `Label` and the trigger. A long value is cut short in the trigger and
 * shown in full in the list.
 *
 * Use it to pick one of about four to ten known options: a board, a status, a department.
 *
 * Don't use it:
 * - for a longer list. Use `Combobox`, so people can type to find theirs.
 * - for two or three options that are worth seeing. Use `RadioGroup`.
 * - for actions. Use `Menu`.
 *
 * @example
 * <Select.Field>
 *   <Select.Root items={boards}>
 *     <Select.Label>Board</Select.Label>
 *     <Select.Trigger>
 *       <Select.Value placeholder="Choose a board" />
 *       <Select.Icon>
 *         <CaretUpDownIcon />
 *       </Select.Icon>
 *     </Select.Trigger>
 *     <Select.Portal>
 *       <Select.Positioner sideOffset={4}>
 *         <Select.Popup>
 *           <Select.List>
 *             {boards.map(({ label, value }) => (
 *               <Select.Item key={value} value={value}>
 *                 <Select.ItemIndicator>
 *                   <CheckIcon />
 *                 </Select.ItemIndicator>
 *                 <Select.ItemText>{label}</Select.ItemText>
 *               </Select.Item>
 *             ))}
 *           </Select.List>
 *         </Select.Popup>
 *       </Select.Positioner>
 *     </Select.Portal>
 *   </Select.Root>
 * </Select.Field>
 */
export const Select = {
  ...Base,
  Label: styled(Base.Label, theme.Label),
  Trigger: trigger(Base.Trigger, theme.Control, s.Select),
  Value: styled(Base.Value, s.Value),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, theme.Popup, s.Popup),
  ScrollUpArrow: styled(Base.ScrollUpArrow, s.ScrollArrow),
  List: styled(Base.List, s.List),
  Item: styled(Base.Item, theme.Row, s.Item),
  ItemIndicator: styled(Base.ItemIndicator, s.ItemIndicator),
  ItemText: styled(Base.ItemText, s.ItemText),
  ScrollDownArrow: styled(Base.ScrollDownArrow, s.ScrollArrow),
  Group: styled(Base.Group, s.Group),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),
  Separator: styled(Base.Separator, s.Separator),

  // Layout elements from the stock examples; not part of Base UI.
  Field: styled('div', s.Field),
};
