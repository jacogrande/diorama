import { styled } from './styled';
import s from './tag.module.css';

/**
 * The state of a record, in one to three words.
 *
 * How it works: it is a `span` with round ends, the only round-ended label in the kit, so it never
 * looks like a button. Without a tone it is neutral. `data-tone` makes it something else:
 * - `official`: filled with indigo, for a record that is published, adopted or signed.
 * - `ok`: teal, for something that is done or ready.
 * - `warn`: gold, for something that needs a person to act.
 * - `bad`: raspberry, for something that failed, was refused or is late.
 *
 * Use it beside the title of a record, or in the status column of a table. Say the state in words,
 * because the colour alone doesn't.
 *
 * Don't use it:
 * - with a tone, for a state that needs no attention. Leave it off, as for "Draft".
 * - with `official`, for anything that isn't on the public record.
 * - for a category, a count or decoration.
 * - as something to press. Use a `Button` or a `ToggleGroup`.
 *
 * @example
 * <Tag>Draft</Tag>
 * <Tag data-tone="warn">Needs a file</Tag>
 * <Tag data-tone="official">Published</Tag>
 */
export const Tag = styled('span', s.Tag);
