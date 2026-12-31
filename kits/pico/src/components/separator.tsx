import { Separator as Base } from '@base-ui/react/separator';
import { styled, theme } from './styled';
import s from './separator.module.css';

/**
 * A one pixel line that stands between things in a row.
 *
 * How it works: give it `orientation="vertical"`. The kit styles only that direction, and it is as
 * tall as its row. `SeparatorContainer` is a row to put links and a line in, and `SeparatorLink`
 * is a link in the kit's style.
 *
 * Use it between groups in a row, such as the links for everyone and the links for an account.
 *
 * Don't use it:
 * - where space alone shows the groups.
 * - between rows or sections. A `Table`, a `Fieldset` and an `Accordion` draw their own lines, and
 *   a new part of a screen is a new `Card`.
 *
 * @example
 * <SeparatorContainer>
 *   <SeparatorLink href="/meetings">Meetings</SeparatorLink>
 *   <Separator orientation="vertical" />
 *   <SeparatorLink href="/account">Account</SeparatorLink>
 * </SeparatorContainer>
 */
export const Separator = styled(Base, s.Separator);
/** A row that holds links with a `Separator` between groups of them. */
export const SeparatorContainer = styled('div', s.Container);
/** A link in the kit's style, for a row with a `Separator` in it. */
export const SeparatorLink = styled('a', theme.Link);
