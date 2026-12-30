import { Toast as Base } from '@base-ui/react/toast';
import { styled, trigger } from './styled';
import s from './toast.module.css';

/**
 * A short message that rises in a corner of the screen and leaves by itself.
 *
 * How it works: put one `Toast.Provider` round the app, with a `Toast.Viewport` in a
 * `Toast.Portal`. Anywhere inside, `Toast.useToastManager()` gives `add`, which takes a `title`,
 * a `description` and a `type`, and `toasts`, the list to render. Each one is a `Root` with a
 * `Content`. `Toast.Text` stacks the `Title` and `Description`, `Action` is a button such as
 * Undo, and `Close` dismisses it. A toast floats, so it has a short shadow. One that reports a
 * failure has a red outline and title, and one that is waiting has a drop running along its foot.
 *
 * Use it to say that something happened, and to offer to undo it: "Booking cancelled".
 *
 * Don't use it:
 * - for an error people must fix. Show it beside the field.
 * - for anything that needs a decision. Use `Dialog`.
 * - for the only copy of something important. It leaves after a few seconds.
 *
 * @example
 * function Toasts() {
 *   const { toasts } = Toast.useToastManager();
 *   return toasts.map((toast) => (
 *     <Toast.Root key={toast.id} toast={toast}>
 *       <Toast.Content>
 *         <Toast.Text>
 *           <Toast.Title />
 *           <Toast.Description />
 *         </Toast.Text>
 *         <Toast.Close>Dismiss</Toast.Close>
 *       </Toast.Content>
 *     </Toast.Root>
 *   ));
 * }
 *
 * <Toast.Provider>
 *   <App />
 *   <Toast.Portal>
 *     <Toast.Viewport>
 *       <Toasts />
 *     </Toast.Viewport>
 *   </Toast.Portal>
 * </Toast.Provider>
 */
export const Toast = {
  ...Base,
  Viewport: styled(Base.Viewport, s.Viewport),
  Root: styled(Base.Root, s.Toast),
  Content: styled(Base.Content, s.Content),
  Title: styled(Base.Title, s.Title),
  Description: styled(Base.Description, s.Description),
  Close: trigger(Base.Close, s.Close),
  Action: trigger(Base.Action, s.UndoButton),

  // Layout elements from the stock examples; not part of Base UI.
  Text: styled('div', s.Text),
};
