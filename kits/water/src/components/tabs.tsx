import { Tabs as Base } from '@base-ui/react/tabs';
import { styled } from './styled';
import s from './tabs.module.css';

/**
 * A row of labels that switch between views of one thing.
 *
 * How it works: `List` holds each `Tab` and one `Indicator`, the blob of ink under the current
 * tab. When you change tab, the blob stretches to the new one and gathers there, and the words
 * under it turn light. Each `Panel` shows for the tab with the same `value`. The arrow keys move
 * along the row. A tab only fills under the pointer, and it does not ripple.
 *
 * Use it for two to about six views of the same thing: out and back, details and history.
 *
 * Don't use it:
 * - for steps that go in order. Show the steps.
 * - for links to other pages. Use `NavigationMenu`, or links.
 * - for filters that can be on together. Use `ToggleGroup`.
 *
 * @example
 * <Tabs.Root defaultValue="out">
 *   <Tabs.List>
 *     <Tabs.Tab value="out">Out</Tabs.Tab>
 *     <Tabs.Tab value="back">Back</Tabs.Tab>
 *     <Tabs.Indicator />
 *   </Tabs.List>
 *   <Tabs.Panel value="out">07:42 to Harwich</Tabs.Panel>
 *   <Tabs.Panel value="back">18:05 to London</Tabs.Panel>
 * </Tabs.Root>
 */
export const Tabs = {
  ...Base,
  Root: styled(Base.Root, s.Root),
  List: styled(Base.List, s.List),
  Tab: styled(Base.Tab, s.Tab),
  Indicator: styled(Base.Indicator, s.Indicator),
  Panel: styled(Base.Panel, s.Panel),

  // Layout elements from the stock examples; not part of Base UI.
  PanelViewport: styled('div', s.PanelViewport),
  Paragraph: styled('p', s.Paragraph),
};
