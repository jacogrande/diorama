import { Autocomplete as Base } from '@base-ui/react/autocomplete';
import { styled } from './styled';
import s from './autocomplete.module.css';

/**
 * A text field that offers ways to finish what you are typing.
 *
 * How it works: give `Root` the `items`, and render each in `List`. The value is the text in the
 * field, so anything typed is accepted, whether it is in the list or not. The list is a sheet with
 * the kit's one blob of ink that travels between rows. `Autocomplete.Label` wraps the words and
 * the input, and `EmptyMessage` goes inside `Empty`.
 *
 * Use it where suggestions save typing but a new value is fine: a search box, a tag, a station
 * name someone might spell their own way.
 *
 * Don't use it:
 * - when the value must be one from the list. Use `Combobox`.
 * - for a short list people can read in one look. Use `Select`.
 *
 * @example
 * <Autocomplete.Root items={stations}>
 *   <Autocomplete.Label>
 *     From
 *     <Autocomplete.Input placeholder="A station" />
 *   </Autocomplete.Label>
 *   <Autocomplete.Portal>
 *     <Autocomplete.Positioner sideOffset={4}>
 *       <Autocomplete.Popup>
 *         <Autocomplete.List>
 *           {(station: string) => (
 *             <Autocomplete.Item key={station} value={station}>
 *               {station}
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
  Input: styled(Base.Input, s.Input),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, s.Popup),
  List: styled(Base.List, s.List),
  Item: styled(Base.Item, s.Item),
  Group: styled(Base.Group, s.Group),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),

  // Layout elements from the stock examples; not part of Base UI.
  Label: styled('label', s.Label),
  EmptyMessage: styled('div', s.Empty),
};
