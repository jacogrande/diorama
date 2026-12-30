import { Menu as Base } from '@base-ui/react/menu';
import { styled, trigger } from './styled';
import s from './menu.module.css';

/**
 * A list of actions that drops from a button.
 *
 * How it works: `Trigger` is a quiet button that fills under the pointer but does not grow, so
 * the sheet below it stays still. The `Popup` is a sheet with a short shadow. It has one blob of
 * ink, which stretches from the row you left to the row you are on, and the words under it are
 * knocked out. Rows can be an `Item`, a `CheckboxItem` or a `RadioItem`, with a `Separator` and a
 * `GroupLabel` between sets, and a `SubmenuTrigger` opens another menu.
 *
 * Use it for the actions on one thing, when there are too many for a row of buttons: a "More"
 * button on a row, an account menu.
 *
 * Don't use it:
 * - to choose a value in a form. Use `Select`.
 * - for links between pages. Use `NavigationMenu`.
 * - for two or three actions that fit as buttons.
 * - with a picture in a row. The ink inverts what is under it.
 *
 * @example
 * <Menu.Root>
 *   <Menu.Trigger>
 *     Booking <CaretDownIcon />
 *   </Menu.Trigger>
 *   <Menu.Portal>
 *     <Menu.Positioner sideOffset={8} align="start">
 *       <Menu.Popup>
 *         <Menu.Item>Change seat</Menu.Item>
 *         <Menu.Item>Change date</Menu.Item>
 *         <Menu.Separator />
 *         <Menu.Item>Download ticket</Menu.Item>
 *       </Menu.Popup>
 *     </Menu.Positioner>
 *   </Menu.Portal>
 * </Menu.Root>
 */
export const Menu = {
  ...Base,
  Trigger: trigger(Base.Trigger, s.Button),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, s.Popup),
  Item: styled(Base.Item, s.Item),
  Separator: styled(Base.Separator, s.Separator),
  Arrow: styled(Base.Arrow, s.Arrow),
  CheckboxItem: styled(Base.CheckboxItem, s.CheckboxItem),
  CheckboxItemIndicator: styled(Base.CheckboxItemIndicator, s.CheckboxItemIndicator),
  RadioItem: styled(Base.RadioItem, s.RadioItem),
  RadioItemIndicator: styled(Base.RadioItemIndicator, s.RadioItemIndicator),
  SubmenuTrigger: trigger(Base.SubmenuTrigger, s.SubmenuTrigger),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),

  // Layout elements from the stock examples; not part of Base UI.
  CheckboxItemText: styled('span', s.CheckboxItemText),
  RadioItemText: styled('span', s.RadioItemText),
};
