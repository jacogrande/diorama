import { Menu as Base } from '@base-ui/react/menu';
import { styled, theme, trigger } from './styled';
import s from './menu.module.css';

/**
 * A list of actions that drops from a button.
 *
 * How it works: `Trigger` is a quiet button that stays down while its menu is open. In a table,
 * make it flat with `render={<Button data-tone="flat" />}`. Rows are 28px high, and can be an
 * `Item`, a `CheckboxItem` or a `RadioItem`, with a `Separator` and a `GroupLabel` between sets. A
 * `SubmenuTrigger` opens another menu.
 *
 * Use it for the actions on one thing, when there are too many for a row of buttons: "Actions" on
 * an agenda item, an account menu.
 *
 * Don't use it:
 * - to choose a value in a form. Use `Select`.
 * - for links between pages. Use `NavigationMenu`.
 * - for one or two actions that fit as buttons.
 * - to hide the main action of the page.
 *
 * @example
 * <Menu.Root>
 *   <Menu.Trigger>
 *     Actions <CaretDownIcon />
 *   </Menu.Trigger>
 *   <Menu.Portal>
 *     <Menu.Positioner sideOffset={4} align="end">
 *       <Menu.Popup>
 *         <Menu.Item>Upload a file</Menu.Item>
 *         <Menu.Item>Mark as no file needed</Menu.Item>
 *         <Menu.Separator />
 *         <Menu.Item>Remove item</Menu.Item>
 *       </Menu.Popup>
 *     </Menu.Positioner>
 *   </Menu.Portal>
 * </Menu.Root>
 */
export const Menu = {
  ...Base,
  Trigger: trigger(Base.Trigger, theme.Control),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, theme.Popup, s.Popup),
  Item: styled(Base.Item, theme.Row, s.Item),
  Separator: styled(Base.Separator, s.Separator),
  Arrow: styled(Base.Arrow, theme.Arrow),
  CheckboxItem: styled(Base.CheckboxItem, theme.Row, s.ChoiceItem),
  CheckboxItemIndicator: styled(Base.CheckboxItemIndicator, s.ChoiceIndicator),
  RadioItem: styled(Base.RadioItem, theme.Row, s.ChoiceItem),
  RadioItemIndicator: styled(Base.RadioItemIndicator, s.ChoiceIndicator),
  SubmenuTrigger: trigger(Base.SubmenuTrigger, theme.Row, s.SubmenuTrigger),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),

  // Layout elements from the stock examples; not part of Base UI.
  CheckboxItemText: styled('span', s.ChoiceText),
  RadioItemText: styled('span', s.ChoiceText),
};
