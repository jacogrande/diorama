import { Drawer as Base } from '@base-ui/react/drawer';
import { styled, trigger } from './styled';
import s from './drawer.module.css';

/**
 * A sheet that slides in from an edge of the screen and can be swiped away.
 *
 * How it works: set the edge with `swipeDirection` on `Root`. `Viewport` places the `Popup`, and
 * `Content` holds the `Title`, `Description` and `Drawer.Actions`. It has the longer shadow, and it
 * does not ripple as it arrives, because it is already moving.
 *
 * Use it for a longer task, or for the detail of one row beside the list it came from: filters, a
 * booking's full record, a form with many fields. On a phone, use it where a desktop would have a
 * dialog.
 *
 * Don't use it:
 * - for a quick question. Use `Dialog`.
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
 *           <Drawer.Description>Narrow the trains shown.</Drawer.Description>
 *           <Drawer.Actions>
 *             <Drawer.Close>Done</Drawer.Close>
 *           </Drawer.Actions>
 *         </Drawer.Content>
 *       </Drawer.Popup>
 *     </Drawer.Viewport>
 *   </Drawer.Portal>
 * </Drawer.Root>
 */
export const Drawer = {
  ...Base,
  Trigger: trigger(Base.Trigger, s.Trigger),
  Backdrop: styled(Base.Backdrop, s.Backdrop),
  Viewport: styled(Base.Viewport, s.Viewport),
  Popup: styled(Base.Popup, s.Popup),
  Content: styled(Base.Content, s.Content),
  Title: styled(Base.Title, s.Title),
  Description: styled(Base.Description, s.Description),
  Close: trigger(Base.Close, s.Button),

  // Layout elements from the stock examples; not part of Base UI.
  Actions: styled('div', s.Actions),
};
