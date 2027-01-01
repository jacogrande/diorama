import * as React from 'react';
import { Combobox as Base } from '@base-ui/react/combobox';
import { CaretUpDownIcon } from './icons';
import { styled, theme, trigger } from './styled';
import s from './combobox.module.css';
import chips from './combobox-chips.module.css';
import select from './select.module.css';

const RaisedTrigger = trigger(Base.Trigger, theme.Control, select.Select);

const SelectTrigger = React.forwardRef<
  HTMLButtonElement,
  Omit<Base.Trigger.Props, 'children' | 'placeholder'> & { placeholder?: React.ReactNode }
>(({ placeholder, ...props }, ref) => (
  <RaisedTrigger {...props} ref={ref}>
    <span className={select.Value}>
      <Base.Value placeholder={placeholder} />
    </span>
    <Base.Icon>
      <CaretUpDownIcon />
    </Base.Icon>
  </RaisedTrigger>
));
SelectTrigger.displayName = 'Combobox.SelectTrigger';

/**
 * A field you type in to narrow a list, then pick from it.
 *
 * How it works: give `Root` the `items`. The value is always an item from the list, never loose
 * text. `Combobox.Field` holds the label and the `InputGroup`, and `ActionButtons` holds `Clear`
 * and the `Trigger` that opens the list. With `multiple`, the picks show as chips: use `Chips`,
 * `Chip` and `ChipRemove` inside `ChipsInputGroup`, with `ChipsInput` in place of `Input`.
 *
 * For a single choice beside a Select, use Label and SelectTrigger with a placeholder. Put
 * SearchGroup with Input and an optional Clear (tabIndex={0}) inside SearchPopup above List.
 *
 * Use it to pick one, or several, from a list too long to read in one look: more than about ten
 * staff, parcels or departments.
 *
 * Don't use it:
 * - for a short list. Use `Select`, or `RadioGroup` if all the options should show.
 * - when any text is acceptable. Use `Autocomplete`.
 *
 * @example
 * <Combobox.Root items={departments}>
 *   <Combobox.Field>
 *     <label htmlFor={id}>Department</label>
 *     <Combobox.InputGroup>
 *       <Combobox.Input id={id} />
 *       <Combobox.ActionButtons>
 *         <Combobox.Trigger aria-label="Show departments">
 *           <CaretDownIcon />
 *         </Combobox.Trigger>
 *       </Combobox.ActionButtons>
 *     </Combobox.InputGroup>
 *   </Combobox.Field>
 *   <Combobox.Portal>
 *     <Combobox.Positioner sideOffset={4}>
 *       <Combobox.Popup>
 *         <Combobox.List>
 *           {(department: Department) => (
 *             <Combobox.Item key={department.value} value={department}>
 *               <Combobox.ItemIndicator>
 *                 <CheckIcon />
 *               </Combobox.ItemIndicator>
 *               <Combobox.ItemText>{department.label}</Combobox.ItemText>
 *             </Combobox.Item>
 *           )}
 *         </Combobox.List>
 *       </Combobox.Popup>
 *     </Combobox.Positioner>
 *   </Combobox.Portal>
 * </Combobox.Root>
 */
export const Combobox = {
  ...Base,
  SelectTrigger,
  SearchPopup: styled(Base.Popup, theme.Popup, s.Popup, s.SearchPopup),
  SearchGroup: styled(Base.InputGroup, theme.Well, s.SearchGroup),
  InputGroup: styled(Base.InputGroup, theme.Well, s.InputGroup),
  Input: styled(Base.Input, theme.Inner, s.Input),
  Clear: styled(Base.Clear, theme.Bare, s.Button),
  Trigger: trigger(Base.Trigger, theme.Bare, s.Button),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, theme.Popup, s.Popup),
  List: styled(Base.List, s.List),
  Item: styled(Base.Item, theme.Row, s.Item),
  ItemIndicator: styled(Base.ItemIndicator, s.ItemIndicator),
  Group: styled(Base.Group, s.Group),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),
  Chips: styled(Base.Chips, chips.Chips),
  Chip: styled(Base.Chip, chips.Chip),
  ChipRemove: styled(Base.ChipRemove, chips.ChipRemove),

  // InputGroup and Input as styled in the stock multi-select example. Use them around Chips.
  ChipsInputGroup: styled(Base.InputGroup, theme.Well, chips.InputGroup),
  ChipsInput: styled(Base.Input, theme.Inner, chips.Input),

  // Layout elements from the stock examples; not part of Base UI.
  Field: styled('div', theme.Label, s.Label),
  ActionButtons: styled('div', s.ActionButtons),
  EmptyMessage: styled('div', s.Empty),
  ItemText: styled('span', s.ItemText),
};
