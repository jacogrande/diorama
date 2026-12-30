import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup as Base } from '@base-ui/react/radio-group';
import { styled } from './styled';
import s from './radio-group.module.css';

/**
 * A short list of options of which exactly one is chosen.
 *
 * How it works: give it `defaultValue` or `value`, and give each `Radio.Root` a `value`.
 * `RadioGroupCaption` names the group, and its `id` goes in `aria-labelledby`. Each row is a
 * `RadioGroupItem`, a label that wraps the radio and its words. The arrow keys move the choice.
 * A radio fills with ink from the point you pressed.
 *
 * Use it for two to about five options that are worth seeing side by side, such as a seat or a
 * plan.
 *
 * Don't use it:
 * - for a longer list. Use `Select`.
 * - for on or off. Use `Switch` or `Checkbox`.
 * - for any number of picks. Use `CheckboxGroup`.
 *
 * @example
 * <RadioGroup aria-labelledby={id} defaultValue="window">
 *   <RadioGroupCaption id={id}>Seat</RadioGroupCaption>
 *   <RadioGroupItem>
 *     <Radio.Root value="window">
 *       <Radio.Indicator />
 *     </Radio.Root>
 *     Window
 *   </RadioGroupItem>
 *   <RadioGroupItem>
 *     <Radio.Root value="aisle">
 *       <Radio.Indicator />
 *     </Radio.Root>
 *     Aisle
 *   </RadioGroupItem>
 * </RadioGroup>
 */
export const RadioGroup = styled(Base, s.RadioGroup);

/**
 * One radio: a `Root` with an `Indicator` in it. Use it inside a `RadioGroup`, wrapped in a
 * `RadioGroupItem`.
 */
export const Radio = {
  ...BaseRadio,
  Root: styled(BaseRadio.Root, s.Radio),
  Indicator: styled(BaseRadio.Indicator, s.Indicator),
};

// Layout elements from the stock examples; not part of Base UI.
/** The words that name a `RadioGroup`. Point to its `id` from `aria-labelledby` on the group. */
export const RadioGroupCaption = styled('div', s.Caption);
/** One row of a `RadioGroup`: a label that wraps a `Radio.Root` and its words. */
export const RadioGroupItem = styled('label', s.Item);
