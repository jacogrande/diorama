import { Fieldset as Base } from '@base-ui/react/fieldset';
import { styled } from './styled';
import s from './fieldset.module.css';

/**
 * A group of fields under one ruled heading.
 *
 * How it works: `Root` is a `fieldset` that stacks its fields 16px apart, at most 16rem wide.
 * `Legend` is its heading, with a fine line under it and no box round the group.
 *
 * Use it to split a form inside one card into named parts, such as the applicant and the property.
 *
 * Don't use it:
 * - round a single field.
 * - to draw a box. Use a `Card` for each part if the parts are long.
 *
 * @example
 * <Fieldset.Root>
 *   <Fieldset.Legend>Applicant</Fieldset.Legend>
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
