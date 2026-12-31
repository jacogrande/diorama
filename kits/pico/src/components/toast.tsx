import { Toast as Base } from '@base-ui/react/toast';
import { styled, theme, trigger } from './styled';
import s from './toast.module.css';

/**
 * A short message in the corner that says something happened, and goes away by itself.
 *
 * How it works: put one `Provider` round the app, and one `Viewport` in a `Portal` that renders
 * the list. Call `Toast.useToastManager().add({ title, description })` to show one. `Toast.Text`
 * stacks the `Title` and `Description`. `Action` is a quiet button for undo, and `Close` puts it
 * away.
 *
 * Use it to confirm what was just done, in the same words as the button that did it: "Publish
 * revision 3", then "Revision 3 published".
 *
 * Don't use it:
 * - for an error people have to fix. Say it beside the field, and move focus there.
 * - as the only record of something official. Show it on the record too, with the name and the
 *   time.
 * - for a question. Use `Dialog`.
 *
 * @example
 * <Toast.Root toast={toast}>
 *   <Toast.Content>
 *     <Toast.Text>
 *       <Toast.Title />
 *       <Toast.Description />
 *     </Toast.Text>
 *     <Toast.Close>Dismiss</Toast.Close>
 *   </Toast.Content>
 * </Toast.Root>
 */
export const Toast = {
  ...Base,
  Viewport: styled(Base.Viewport, s.Viewport),
  Root: styled(Base.Root, s.Toast),
  Content: styled(Base.Content, s.Content),
  Title: styled(Base.Title, theme.Label, s.Title),
  Description: styled(Base.Description, theme.Hint),
  Close: trigger(Base.Close, theme.Bare, s.Close),
  Action: trigger(Base.Action, theme.Control),

  // Layout elements from the stock examples; not part of Base UI.
  Text: styled('div', s.Text),
};
