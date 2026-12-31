import { Tabs as Base } from '@base-ui/react/tabs';
import { styled, theme } from './styled';
import s from './tabs.module.css';

/**
 * A row of labels that switch between views of one record.
 *
 * How it works: `List` is a groove that holds each `Tab` and one `Indicator`, the raised white key
 * under the current one. Each `Panel` shows for the tab with the same `value`, and holds cards or
 * text. The arrow keys move along the row. For a line or two of text, `Tabs.PanelViewport` puts
 * the panels in one small card.
 *
 * Use it under the title of a page, for two to about six views of the same record: agenda, public
 * notice, minutes.
 *
 * Don't use it:
 * - for steps that go in order. Show the steps.
 * - for links to other pages. Use links, or `NavigationMenu`.
 * - to filter a list. Use `ToggleGroup` or `Select`.
 * - to hide an error. Open the tab that has it and move focus there.
 *
 * @example
 * <Tabs.Root defaultValue="agenda">
 *   <Tabs.List>
 *     <Tabs.Tab value="agenda">Agenda</Tabs.Tab>
 *     <Tabs.Tab value="minutes">Minutes</Tabs.Tab>
 *     <Tabs.Indicator />
 *   </Tabs.List>
 *   <Tabs.Panel value="agenda">{agenda}</Tabs.Panel>
 *   <Tabs.Panel value="minutes">{minutes}</Tabs.Panel>
 * </Tabs.Root>
 */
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
