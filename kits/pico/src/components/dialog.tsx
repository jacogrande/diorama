import { Dialog as Base } from '@base-ui/react/dialog';
import { styled, theme, trigger } from './styled';
import s from './dialog.module.css';

/**
 * A window over the page that holds one question or one short form.
 *
 * How it works: `Dialog.Intro` holds the `Title` and `Description`, and `Dialog.Actions` puts the
 * buttons at the right, with the main one last. `Trigger` and `Close` are quiet buttons. For the
 * button that goes through with it, pass `render={<Button />}` to `Close`. It is 24rem wide, and
 * it scrolls when it is taller than the window.
 *
 * Use it to confirm the step that makes a record official, or to ask for up to about four fields.
 * Say in the title what will happen, and in the text who it affects.
 *
 * Don't use it:
 * - for something that can't be undone, such as a deletion. Use `AlertDialog`.
 * - for a long form, or to look at a row beside its list. Use `Drawer`, or a page of its own.
 * - to say that something worked. Use `Toast`.
 *
 * @example
 * <Dialog.Root>
 *   <Dialog.Trigger render={<Button />}>Publish revision 3</Dialog.Trigger>
 *   <Dialog.Portal>
 *     <Dialog.Backdrop />
 *     <Dialog.Popup>
 *       <Dialog.Intro>
 *         <Dialog.Title>Publish revision 3?</Dialog.Title>
 *         <Dialog.Description>
 *           214 subscribers will get an email with the new packet.
 *         </Dialog.Description>
 *       </Dialog.Intro>
 *       <Dialog.Actions>
 *         <Dialog.Close>Cancel</Dialog.Close>
 *         <Dialog.Close render={<Button onClick={publish} />}>Publish revision 3</Dialog.Close>
 *       </Dialog.Actions>
 *     </Dialog.Popup>
 *   </Dialog.Portal>
 * </Dialog.Root>
 */
export const Dialog = {
  ...Base,
  Trigger: trigger(Base.Trigger, theme.Control),
  Backdrop: styled(Base.Backdrop, s.Backdrop),
  Popup: styled(Base.Popup, s.Popup),
  Title: styled(Base.Title, s.Title),
  Description: styled(Base.Description, theme.Hint),
  Close: trigger(Base.Close, theme.Control),

  // Layout elements from the stock examples; not part of Base UI.
  Intro: styled('div', s.Intro),
  Actions: styled('div', s.Actions),
};
