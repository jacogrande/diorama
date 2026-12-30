import { Avatar as Base } from '@base-ui/react/avatar';
import { styled } from './styled';
import s from './avatar.module.css';

/**
 * A small round picture of a person or a team, with their initials when there is no picture.
 *
 * How it works: `Image` shows once it has loaded. Until then, or if it fails, `Fallback` shows.
 * Text straight inside `Root` works as initials too.
 *
 * Use it beside a name, in a list of people or at the top of an account menu.
 *
 * Don't use it:
 * - as the only way to tell who someone is. Put the name beside it.
 * - as a button by itself. Put it inside a `Button` or a `Menu.Trigger`.
 * - for a logo or an icon.
 *
 * @example
 * <Avatar.Root>
 *   <Avatar.Image src={person.photo} width="48" height="48" />
 *   <Avatar.Fallback>IS</Avatar.Fallback>
 * </Avatar.Root>
 */
export const Avatar = {
  ...Base,
  Root: styled(Base.Root, s.Root),
  Image: styled(Base.Image, s.Image),
  Fallback: styled(Base.Fallback, s.Fallback),
};
