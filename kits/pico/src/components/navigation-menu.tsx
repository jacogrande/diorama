import { NavigationMenu as Base } from '@base-ui/react/navigation-menu';
import { styled, theme, trigger } from './styled';
import s from './navigation-menu.module.css';

/**
 * The main navigation of a site: a row of links, some of which open a panel of more links.
 *
 * How it works: `List` holds the `Item`s. An item is a `TriggerLink` that goes somewhere, or a
 * `Trigger` with a `Content` that opens under it. One panel is shared by the row, and it changes
 * size as you move from one trigger to the next. Inside a `Content`, lay links out with
 * `GridLinkList` or `FlexLinkList`, each link a `LinkCard` with a `LinkTitle` and a
 * `LinkDescription`.
 *
 * Use it once, at the top of a public site, for its sections.
 *
 * Don't use it:
 * - in an app for staff. Use a sidebar of links, as on the Meetings page.
 * - for actions. Use `Menu`.
 * - to switch views inside a page. Use `Tabs`.
 *
 * @example
 * <NavigationMenu.Root>
 *   <NavigationMenu.List>
 *     <NavigationMenu.Item>
 *       <NavigationMenu.Trigger>
 *         Permits
 *         <NavigationMenu.Icon>
 *           <CaretDownIcon />
 *         </NavigationMenu.Icon>
 *       </NavigationMenu.Trigger>
 *       <NavigationMenu.Content>
 *         <NavigationMenu.FlexLinkList>
 *           <li>
 *             <NavigationMenu.LinkCard href="/permits/building">
 *               <NavigationMenu.LinkTitle>Building permits</NavigationMenu.LinkTitle>
 *               <NavigationMenu.LinkDescription>
 *                 For new buildings, additions and decks.
 *               </NavigationMenu.LinkDescription>
 *             </NavigationMenu.LinkCard>
 *           </li>
 *         </NavigationMenu.FlexLinkList>
 *       </NavigationMenu.Content>
 *     </NavigationMenu.Item>
 *     <NavigationMenu.Item>
 *       <NavigationMenu.TriggerLink href="/meetings">Meetings</NavigationMenu.TriggerLink>
 *     </NavigationMenu.Item>
 *   </NavigationMenu.List>
 *   <NavigationMenu.Portal>
 *     <NavigationMenu.Positioner sideOffset={10}>
 *       <NavigationMenu.Popup>
 *         <NavigationMenu.Arrow />
 *         <NavigationMenu.Viewport />
 *       </NavigationMenu.Popup>
 *     </NavigationMenu.Positioner>
 *   </NavigationMenu.Portal>
 * </NavigationMenu.Root>
 */
export const NavigationMenu = {
  ...Base,
  Root: styled(Base.Root, s.Root),
  List: styled(Base.List, s.List),
  Trigger: trigger(Base.Trigger, theme.Bare, s.Trigger),
  Icon: styled(Base.Icon, s.Icon),
  Content: styled(Base.Content, s.Content),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, theme.Popup, s.Popup),
  Arrow: styled(Base.Arrow, theme.Arrow, s.Arrow),
  Viewport: styled(Base.Viewport, s.Viewport),

  // Link as styled in the stock example: a card inside a popup, or a top-level item.
  LinkCard: styled(Base.Link, s.LinkCard),
  TriggerLink: styled(Base.Link, theme.Bare, s.Trigger),

  // Layout elements from the stock examples; not part of Base UI.
  GridLinkList: styled('ul', s.GridLinkList),
  LinkTitle: styled('h3', s.LinkTitle),
  LinkDescription: styled('p', theme.Hint),
  FlexLinkList: styled('ul', s.FlexLinkList),
};
