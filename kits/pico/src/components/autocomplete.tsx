import { Autocomplete as Base } from '@base-ui/react/autocomplete';
import { styled, theme } from './styled';
import s from './autocomplete.module.css';

/**
 * A text field that offers ways to finish what you are typing.
 *
 * How it works: give `Root` the `items`, and render each in `List`. The value is the text in the
 * field, so anything typed is accepted, whether it is in the list or not. `Autocomplete.Label`
 * wraps the words and the input. `EmptyMessage` goes inside `Empty`, for when nothing matches.
 *
 * Use it where suggestions save typing but a new value is fine: a search box, a street, the
 * subject of a records request.
 *
 * Don't use it:
 * - when the value must be one from the list, such as a board or a department. Use `Combobox`.
 * - for a short list people can read in one look. Use `Select`.
 *
 * @example
 * <Autocomplete.Root items={streets}>
 *   <Autocomplete.Label>
 *     Street
 *     <Autocomplete.Input />
 *   </Autocomplete.Label>
 *   <Autocomplete.Portal>
 *     <Autocomplete.Positioner sideOffset={4}>
 *       <Autocomplete.Popup>
 *         <Autocomplete.List>
 *           {(street: string) => (
 *             <Autocomplete.Item key={street} value={street}>
 *               {street}
 *             </Autocomplete.Item>
 *           )}
 *         </Autocomplete.List>
 *       </Autocomplete.Popup>
 *     </Autocomplete.Positioner>
 *   </Autocomplete.Portal>
 * </Autocomplete.Root>
 */
export const Autocomplete = {
  ...Base,
  Input: styled(Base.Input, theme.Well, s.Input),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, theme.Popup, s.Popup),
  List: styled(Base.List, s.List),
  Item: styled(Base.Item, theme.Row),
  Group: styled(Base.Group, s.Group),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),

  // Layout elements from the stock examples; not part of Base UI.
  Label: styled('label', theme.Label, s.Label),
  EmptyMessage: styled('div', s.Empty),
};
