import { NavigationMenu as Base } from '@base-ui/react/navigation-menu';
import { styled, trigger } from './styled';
import s from './navigation-menu.module.css';

/**
 * The main navigation of a site: a row of links, some of which open a sheet of more links.
 *
 * How it works: `List` holds the `Item`s. An item is a `TriggerLink` that goes somewhere, or a
 * `Trigger` with a `Content` that opens under it. One sheet is shared by the row, and it changes
 * size as you move from one trigger to the next. Inside a `Content`, lay links out with
 * `GridLinkList` or `FlexLinkList`, each link a `LinkCard` with a `LinkTitle` and a
 * `LinkDescription`.
 *
 * Use it once, at the top of a site or an app, for its sections.
 *
 * Don't use it:
 * - for actions. Use `Menu`.
 * - to switch views inside a page. Use `Tabs`.
 */
export const NavigationMenu = {
  ...Base,
  Root: styled(Base.Root, s.Root),
  List: styled(Base.List, s.List),
  Trigger: trigger(Base.Trigger, s.Trigger),
  Icon: styled(Base.Icon, s.Icon),
  Content: styled(Base.Content, s.Content),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, s.Popup),
  Arrow: styled(Base.Arrow, s.Arrow),
  Viewport: styled(Base.Viewport, s.Viewport),

  // Link as styled in the stock example: a card inside a popup, or a top-level item.
  LinkCard: styled(Base.Link, s.LinkCard),
  TriggerLink: styled(Base.Link, s.Trigger),

  // Layout elements from the stock examples; not part of Base UI.
  GridLinkList: styled('ul', s.GridLinkList),
  LinkTitle: styled('h3', s.LinkTitle),
  LinkDescription: styled('p', s.LinkDescription),
  FlexLinkList: styled('ul', s.FlexLinkList),
};
