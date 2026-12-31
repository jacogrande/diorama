import { NavigationMenu as Base } from '@base-ui/react/navigation-menu';
import { styled, theme, trigger } from './styled';
import s from './navigation-menu.module.css';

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
