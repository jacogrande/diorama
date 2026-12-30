import { AlertDialog as Base } from '@base-ui/react/alert-dialog';
import { styled, trigger } from './styled';
import s from './alert-dialog.module.css';

/**
 * A dialog that has to be answered. A click outside it does not close it.
 *
 * How it works: the parts are the same as `Dialog`. `Close` is a quiet button. Give the one that
 * goes through with the action `data-color="red"` and it becomes the filled red button, the only
 * filled one in the sheet. It swells into place and ripples from the side its button is on.
 *
 * Use it to confirm something that can't be undone: deleting, discarding, leaving with unsaved
 * work. Say in the title what will happen, and name the action on the red button.
 *
 * Don't use it:
 * - for a form or an ordinary choice. Use `Dialog`.
 * - to report that something happened. Use `Toast`.
 * - for an action that can be undone. Do it, and offer undo in a toast.
 *
 * @example
 * <AlertDialog.Root>
 *   <AlertDialog.Trigger data-color="red">Cancel booking</AlertDialog.Trigger>
 *   <AlertDialog.Portal>
 *     <AlertDialog.Backdrop />
 *     <AlertDialog.Popup>
 *       <AlertDialog.Intro>
 *         <AlertDialog.Title>Cancel this booking?</AlertDialog.Title>
 *         <AlertDialog.Description>Your seat is released at once.</AlertDialog.Description>
 *       </AlertDialog.Intro>
 *       <AlertDialog.Actions>
 *         <AlertDialog.Close>Keep booking</AlertDialog.Close>
 *         <AlertDialog.Close data-color="red">Cancel booking</AlertDialog.Close>
 *       </AlertDialog.Actions>
 *     </AlertDialog.Popup>
 *   </AlertDialog.Portal>
 * </AlertDialog.Root>
 */
export const AlertDialog = {
  ...Base,
  Trigger: trigger(Base.Trigger, s.Trigger),
  Backdrop: styled(Base.Backdrop, s.Backdrop),
  Popup: styled(Base.Popup, s.Popup),
  Title: styled(Base.Title, s.Title),
  Description: styled(Base.Description, s.Description),
  Close: trigger(Base.Close, s.Button),

  // Layout elements from the stock examples; not part of Base UI.
  Intro: styled('div', s.Intro),
  Actions: styled('div', s.Actions),
};
