import { Dialog as Base } from '@base-ui/react/dialog';
import { styled, trigger } from './styled';
import s from './dialog.module.css';

/**
 * A sheet in the middle of the screen, over a veil, that asks for something before you go on.
 *
 * How it works: `Trigger` is a main button. To give it another look, pass one in:
 * `render={<Button data-tone="quiet" />}`. The `Popup` swells into place and a ripple crosses it
 * from the side its button is on. Focus stays inside it, and Escape or a click on the veil closes
 * it. `Dialog.Intro` holds the `Title` and `Description`. `Dialog.Actions` is the row of buttons at
 * the foot, and `Close` is a quiet button. It is 24rem wide, and it has the longer of the kit's two
 * shadows.
 *
 * Use it for a short task that needs an answer now: a form of a few fields, a choice, a detail to
 * confirm.
 *
 * Don't use it:
 * - to confirm something that can't be undone. Use `AlertDialog`.
 * - for a long form, or detail to read beside the page. Use `Drawer`.
 * - for a message that needs no answer. Use `Toast`.
 * - for a hint or a few extra controls. Use `Popover`.
 *
 * @example
 * <Dialog.Root>
 *   <Dialog.Trigger>Change seat</Dialog.Trigger>
 *   <Dialog.Portal>
 *     <Dialog.Backdrop />
 *     <Dialog.Popup>
 *       <Dialog.Intro>
 *         <Dialog.Title>Change seat</Dialog.Title>
 *         <Dialog.Description>Pick a seat on the 07:42 to Harwich.</Dialog.Description>
 *       </Dialog.Intro>
 *       <Dialog.Actions>
 *         <Dialog.Close>Cancel</Dialog.Close>
 *         <Button>Save seat</Button>
 *       </Dialog.Actions>
 *     </Dialog.Popup>
 *   </Dialog.Portal>
 * </Dialog.Root>
 */
export const Dialog = {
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
