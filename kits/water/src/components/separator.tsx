import { Separator as Base } from '@base-ui/react/separator';
import { styled } from './styled';
import s from './separator.module.css';

/**
 * A one pixel rule between two things.
 *
 * How it works: it lies flat by default. With `orientation="vertical"` it stands between things
 * in a row. `SeparatorContainer` is a row to put links and a rule in, and `SeparatorLink` is a
 * link in the kit's style.
 *
 * Use it between groups in a row, such as the links for everyone and the links for an account.
 *
 * Don't use it where space alone shows the groups, or to box something in.
 *
 * @example
 * <SeparatorContainer>
 *   <SeparatorLink href="/trains">Trains</SeparatorLink>
 *   <Separator orientation="vertical" />
 *   <SeparatorLink href="/account">Account</SeparatorLink>
 * </SeparatorContainer>
 */
export const Separator = styled(Base, s.Separator);
/** A row that holds links with a `Separator` between groups of them. */
export const SeparatorContainer = styled('div', s.Container);
/** A link in the kit's style, for a row with a `Separator` in it. */
export const SeparatorLink = styled('a', s.Link);
