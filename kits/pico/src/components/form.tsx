import { Form as Base } from '@base-ui/react/form';
import { styled } from './styled';
import s from './form.module.css';

/**
 * A form that stacks its fields and shows the errors that come back for them.
 *
 * How it works: it is a `form` element, with its children 16px apart in a column at most 16rem
 * wide. Pass `errors`, an object of messages keyed by field `name`, and each `Field.Error` shows
 * its own. For a form with two columns or several cards, pass a `className` that sets its own
 * width.
 *
 * Use it round any set of fields that is sent together, with one main button at the foot.
 *
 * Don't use it for controls that act at once, such as a card of switches in settings. Those need
 * no form and no save button.
 *
 * @example
 * <Form errors={errors} onSubmit={send}>
 *   <Field.Root name="email">
 *     <Field.Label>Email</Field.Label>
 *     <Field.Control type="email" required />
 *     <Field.Error />
 *   </Field.Root>
 *   <Button type="submit">Send request</Button>
 * </Form>
 */
export const Form = styled(Base, s.Form);
