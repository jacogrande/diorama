import { AlertDialog as Base } from '@base-ui/react/alert-dialog';
import { styled, theme, trigger } from './styled';
import s from './dialog.module.css';

/**
 * A dialog that has to be answered. A click outside it does not close it.
 *
 * How it works: the parts are the same as `Dialog`. `Trigger` and `Close` are quiet buttons. Give
 * the one that goes through with the action `data-color="red"`, which makes its words raspberry.
 * It is never a filled button, so nothing invites people to press it.
 *
 * Use it to confirm something that can't be undone: withdrawing a notice, deleting a draft,
 * leaving with unsaved work. Say in the title what will happen, and name the action on the red
 * button.
 *
 * Don't use it:
 * - for a form or an ordinary choice. Use `Dialog`.
 * - to confirm publishing or signing. Those are the main action, so use `Dialog` with a main
 *   `Button`.
 * - to report that something happened. Use `Toast`.
 * - for an action that can be undone. Do it, and offer undo in a toast.
 *
 * @example
 * <AlertDialog.Root>
 *   <AlertDialog.Trigger data-color="red">Withdraw notice</AlertDialog.Trigger>
 *   <AlertDialog.Portal>
 *     <AlertDialog.Backdrop />
 *     <AlertDialog.Popup>
 *       <AlertDialog.Intro>
 *         <AlertDialog.Title>Withdraw this notice?</AlertDialog.Title>
 *         <AlertDialog.Description>
 *           It leaves the public site at once. To post it again, you have to write a new one.
 *         </AlertDialog.Description>
 *       </AlertDialog.Intro>
 *       <AlertDialog.Actions>
 *         <AlertDialog.Close>Keep notice</AlertDialog.Close>
 *         <AlertDialog.Close data-color="red" onClick={withdraw}>
 *           Withdraw notice
 *         </AlertDialog.Close>
 *       </AlertDialog.Actions>
 *     </AlertDialog.Popup>
 *   </AlertDialog.Portal>
 * </AlertDialog.Root>
 */
export const AlertDialog = {
  ...Base,
  Trigger: trigger(Base.Trigger, theme.Control, s.Red),
  Backdrop: styled(Base.Backdrop, s.Backdrop),
  Popup: styled(Base.Popup, s.Popup),
  Title: styled(Base.Title, s.Title),
  Description: styled(Base.Description, theme.Hint),
  Close: trigger(Base.Close, theme.Control, s.Red),

  // Layout elements from the stock examples; not part of Base UI.
  Intro: styled('div', s.Intro),
  Actions: styled('div', s.Actions),
};
