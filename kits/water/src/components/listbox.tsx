// Base UI ships Listbox as a preview, so its API may still change.
import { ListboxPreview as Base } from '@base-ui/react/listbox';
import { styled } from './styled';
import s from './listbox.module.css';

/**
 * A list that is always open, from which you pick one row or several.
 *
 * How it works: `Listbox.Panel` is the box, `Listbox.Header` holds the `Label`, and `List` holds
 * the `Item`s, each with an `ItemIndicator` for its tick and an `ItemText`. The box scrolls when
 * the list is long. Base UI ships it as a preview, so its props may still change.
 *
 * Use it when there is room to show the options and seeing them helps: a playlist, a list of
 * columns to show, about five to fifteen rows.
 *
 * Don't use it:
 * - where space is tight. Use `Select`.
 * - for actions. Use `Menu`.
 *
 * @example
 * <Listbox.Root defaultValue="window">
 *   <Listbox.Panel>
 *     <Listbox.Header>
 *       <Listbox.Label>Seat</Listbox.Label>
 *     </Listbox.Header>
 *     <Listbox.List>
 *       <Listbox.Item value="window">
 *         <Listbox.ItemIndicator>
 *           <CheckIcon />
 *         </Listbox.ItemIndicator>
 *         <Listbox.ItemText>Window</Listbox.ItemText>
 *       </Listbox.Item>
 *     </Listbox.List>
 *   </Listbox.Panel>
 * </Listbox.Root>
 */
export const Listbox = {
  ...Base,
  Label: styled(Base.Label, s.Label),
  List: styled(Base.List, s.List),
  Item: styled(Base.Item, s.Item),
  ItemIndicator: styled(Base.ItemIndicator, s.ItemIndicator),
  Group: styled(Base.Group, s.Group),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),

  // Layout elements from the stock examples; not part of Base UI.
  Panel: styled('div', s.Panel),
  Header: styled('div', s.Header),
  ItemText: styled('span', s.ItemText),
};
