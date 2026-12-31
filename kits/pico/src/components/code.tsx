import { styled } from './styled';
import s from './code.module.css';

/**
 * A code that people read one character at a time, copy or say aloud.
 *
 * How it works: it is a `code` element in IBM Plex Mono, which keeps 0 and O apart, sized to sit
 * in a line of text.
 *
 * Use it for an access code, a confirmation code or a parcel identifier.
 *
 * Don't use it:
 * - for amounts, dates, times or record numbers. They stay in the sans.
 * - to make a label look technical.
 * - for a code that people type in. Use `OTPField`.
 *
 * @example
 * <p>
 *   Video access code <Code>Q7K0-M1BL</Code>
 * </p>
 */
export const Code = styled('code', s.Code);
