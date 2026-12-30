import { Fieldset as Base } from '@base-ui/react/fieldset';
import { styled } from './styled';
import s from './fieldset.module.css';

/**
 * A group of fields under one ruled heading.
 *
 * How it works: `Root` is a `fieldset` that stacks its fields 16px apart. `Legend` is its heading,
 * with an ink rule under it and no box round the group.
 *
 * Use it to split a form into named parts, or to name a set of radios or tick boxes.
 *
 * Don't use it:
 * - round a single field.
 * - to draw a box. The kit groups with a rule and space.
 *
 * @example
 * <Fieldset.Root>
 *   <Fieldset.Legend>Passenger</Fieldset.Legend>
 *   <Field.Root>
 *     <Field.Label>Name</Field.Label>
 *     <Field.Control />
 *   </Field.Root>
 * </Fieldset.Root>
 */
export const Fieldset = {
  ...Base,
  Root: styled(Base.Root, s.Fieldset),
  Legend: styled(Base.Legend, s.Legend),
};
