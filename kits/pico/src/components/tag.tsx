import { styled } from './styled';
import s from './tag.module.css';

/**
 * The state of a record, in words. `data-tone` is `official`, `ok`, `warn` or `bad`. Leave it off for
 * neutral.
 */
export const Tag = styled('span', s.Tag);
