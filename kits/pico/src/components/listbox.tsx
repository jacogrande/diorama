// Base UI ships Listbox as a preview, so its API may still change.
import { ListboxPreview as Base } from '@base-ui/react/listbox';
import { styled, theme } from './styled';
import s from './listbox.module.css';

/**
 * A list that is always open, from which you pick one row or several.
 *
 * How it works: `Listbox.Panel` is the box, `Listbox.Header` holds the `Label`, and `List` holds
 * the `Item`s, each with an `ItemIndicator` for its tick and an `ItemText`. The list scrolls when
 * it is long. Base UI ships it as a preview, so its props may still change.
 *
 * Use it when there is room to show the options and seeing them helps: the boards a person sits
 * on, the columns of a report, about five to fifteen rows.
 *
 * Don't use it:
 * - where space is tight. Use `Select`.
 * - for actions. Use `Menu`.
 *
 * @example
 * <Listbox.Root defaultValue="planning">
 *   <Listbox.Panel>
 *     <Listbox.Header>
 *       <Listbox.Label>Board</Listbox.Label>
 *     </Listbox.Header>
 *     <Listbox.List>
 *       <Listbox.Item value="planning">
 *         <Listbox.ItemIndicator>
 *           <CheckIcon />
 *         </Listbox.ItemIndicator>
 *         <Listbox.ItemText>Planning Commission</Listbox.ItemText>
 *       </Listbox.Item>
 *     </Listbox.List>
 *   </Listbox.Panel>
 * </Listbox.Root>
 */
export const Listbox = {
  ...Base,
  Label: styled(Base.Label, theme.Label),
  List: styled(Base.List, s.List),
  Item: styled(Base.Item, theme.Row, s.Item),
  ItemIndicator: styled(Base.ItemIndicator, s.ItemIndicator),
  Group: styled(Base.Group, s.Group),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),

  // Layout elements from the stock examples; not part of Base UI.
  Panel: styled('div', s.Panel),
  Header: styled('div', s.Header),
  ItemText: styled('span', s.ItemText),
};
