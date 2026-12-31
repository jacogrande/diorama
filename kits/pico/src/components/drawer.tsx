import { Drawer as Base } from '@base-ui/react/drawer';
import { styled, theme, trigger } from './styled';
import s from './drawer.module.css';

/**
 * A panel that slides in from the right edge of the window and can be swiped away.
 *
 * How it works: set `swipeDirection="right"` on `Root`. `Viewport` places the `Popup`, and
 * `Content` holds the `Title`, `Description` and `Drawer.Actions`. It is 20rem wide and as tall as
 * the window. Its styles are made for the right edge only.
 *
 * Use it for a longer task, or for the detail of one row beside the list it came from: the filters
 * of a list, one request, a form with more than about four fields.
 *
 * Don't use it:
 * - for a quick question. Use `Dialog`.
 * - for a record that people need to link to. Give it a page of its own.
 * - for the app's main navigation on a wide screen.
 *
 * @example
 * <Drawer.Root swipeDirection="right">
 *   <Drawer.Trigger>Filters</Drawer.Trigger>
 *   <Drawer.Portal>
 *     <Drawer.Backdrop />
 *     <Drawer.Viewport>
 *       <Drawer.Popup>
 *         <Drawer.Content>
 *           <Drawer.Title>Filters</Drawer.Title>
 *           <Drawer.Description>Choose which requests the list shows.</Drawer.Description>
 *           <Drawer.Actions>
 *             <Drawer.Close>Show requests</Drawer.Close>
 *           </Drawer.Actions>
 *         </Drawer.Content>
 *       </Drawer.Popup>
 *     </Drawer.Viewport>
 *   </Drawer.Portal>
 * </Drawer.Root>
 */
export const Drawer = {
  ...Base,
  Trigger: trigger(Base.Trigger, theme.Control),
  Backdrop: styled(Base.Backdrop, s.Backdrop),
  Viewport: styled(Base.Viewport, s.Viewport),
  Popup: styled(Base.Popup, s.Popup),
  Content: styled(Base.Content, s.Content),
  Title: styled(Base.Title, s.Title),
  Description: styled(Base.Description, theme.Hint, s.Description),
  Close: trigger(Base.Close, theme.Control),

  // Layout elements from the stock examples; not part of Base UI.
  Actions: styled('div', s.Actions),
};
