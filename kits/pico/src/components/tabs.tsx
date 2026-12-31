import { Tabs as Base } from '@base-ui/react/tabs';
import { styled, theme } from './styled';
import s from './tabs.module.css';

export const Tabs = {
  ...Base,
  Root: styled(Base.Root, s.Root),
  List: styled(Base.List, theme.Track, s.List),
  Tab: styled(Base.Tab, theme.Bare, s.Tab),
  Indicator: styled(Base.Indicator, s.Indicator),
  Panel: styled(Base.Panel, s.Panel),

  // Layout elements from the stock examples; not part of Base UI.
  PanelViewport: styled('div', s.PanelViewport),
  Paragraph: styled('p', s.Paragraph),
};
