import { Select as Base } from '@base-ui/react/select';
import { styled, trigger } from './styled';
import s from './select.module.css';

/**
 * A button that shows the current value and opens a list to change it.
 *
 * How it works: give `Root` the `items`. `Select.Field` stacks the `Label` and the `Trigger`,
 * which holds the `Value` and an `Icon`. The list is a sheet with the travelling blob of ink,
 * and each `Item` has an `ItemIndicator` for its tick and an `ItemText`. With `multiple`, more
 * than one can be chosen.
 *
 * Use it to pick one from about five to fifteen known options.
 *
 * Don't use it:
 * - for two to four options. Use `RadioGroup`, or `ToggleGroup` for icons.
 * - for a long list. Use `Combobox`, so people can type to find one.
 * - for actions. Use `Menu`.
 *
 * @example
 * <Select.Field>
 *   <Select.Root items={zones}>
 *     <Select.Label>Time zone</Select.Label>
 *     <Select.Trigger>
 *       <Select.Value placeholder="Choose a zone" />
 *       <Select.Icon>
 *         <CaretUpDownIcon />
 *       </Select.Icon>
 *     </Select.Trigger>
 *     <Select.Portal>
 *       <Select.Positioner sideOffset={4}>
 *         <Select.Popup>
 *           <Select.List>
 *             {zones.map(({ label, value }) => (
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
  Label: styled(Base.Label, s.Label),
  Trigger: trigger(Base.Trigger, s.Select),
  Value: styled(Base.Value, s.Value),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, s.Popup),
  ScrollUpArrow: styled(Base.ScrollUpArrow, s.ScrollArrow),
  List: styled(Base.List, s.List),
  Item: styled(Base.Item, s.Item),
  ItemIndicator: styled(Base.ItemIndicator, s.ItemIndicator),
  ItemText: styled(Base.ItemText, s.ItemText),
  ScrollDownArrow: styled(Base.ScrollDownArrow, s.ScrollArrow),
  Group: styled(Base.Group, s.Group),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),
  Separator: styled(Base.Separator, s.Separator),

  // Layout elements from the stock examples; not part of Base UI.
  Field: styled('div', s.Field),
};
