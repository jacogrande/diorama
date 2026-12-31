import * as React from 'react';
import { Accordion } from '@kit/accordion';
import { Button } from '@kit/button';
import { Checkbox } from '@kit/checkbox';
import { Combobox } from '@kit/combobox';
import { Field } from '@kit/field';
import { Fieldset } from '@kit/fieldset';
import { Form } from '@kit/form';
import { CaretDownIcon, CheckIcon, MinusIcon, PlusIcon, XIcon } from '@kit/icons';
import { NumberField } from '@kit/number-field';
import { Radio, RadioGroup, RadioGroupCaption, RadioGroupItem } from '@kit/radio-group';
import { Table } from '@kit/table';
import s from './demo.module.css';

const PRICE = 48;

const countries = [
  'Australia',
  'Brazil',
  'Canada',
  'France',
  'Germany',
  'India',
  'Japan',
  'Mexico',
  'United Kingdom',
  'United States',
];

const delivery = {
  standard: { label: 'Standard, 3 to 5 days', price: 0 },
  express: { label: 'Express, next day', price: 12 },
};

const questions = [
  { title: 'What’s in the box?', body: 'The lamp, a power adapter and a spare bulb.' },
  { title: 'When will it ship?', body: 'Orders placed before 2pm ship the same day.' },
  { title: 'Can I return it?', body: 'Yes, within 30 days, as long as it is unused.' },
];

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export default function CheckoutDemo() {
  const [quantity, setQuantity] = React.useState<number | null>(1);
  const [method, setMethod] = React.useState<keyof typeof delivery>('standard');
  const [email, setEmail] = React.useState<string | null>(null);
  const countryId = React.useId();
  const quantityId = React.useId();

  const subtotal = PRICE * (quantity ?? 0);
  const shipping = delivery[method].price;

  if (email !== null) {
    return (
      <main className={s.Page}>
        <div className={s.Stack}>
          <h1 className={s.Title}>Order placed</h1>
          <p className={s.Text}>We sent a receipt to {email}.</p>
          <Button onClick={() => setEmail(null)}>Start over</Button>
        </div>
      </main>
    );
  }

  return (
    <main className={s.Page}>
      <header className={s.Header}>
        <h1 className={s.Title}>Checkout</h1>
      </header>
      <div className={s.Columns}>
        <Form<{ email: string }> onFormSubmit={(values) => setEmail(values.email)}>
          <Fieldset.Root>
            <Fieldset.Legend>Shipping</Fieldset.Legend>
            <Field.Root name="email">
              <Field.Label>Email</Field.Label>
              <Field.Control type="email" required placeholder="you@example.com" />
              <Field.Error match="valueMissing">Please enter your email</Field.Error>
              <Field.Error match="typeMismatch">Please enter a valid email</Field.Error>
            </Field.Root>
            <Field.Root name="address">
              <Field.Label>Address</Field.Label>
              <Field.Control required />
              <Field.Error match="valueMissing">Please enter your address</Field.Error>
            </Field.Root>
            <Combobox.Root items={countries} defaultValue="United States">
              <Combobox.Field>
                <label htmlFor={countryId}>Country</label>
                <Combobox.InputGroup>
                  <Combobox.Input id={countryId} placeholder="Search countries" />
                  <Combobox.ActionButtons>
                    <Combobox.Clear aria-label="Clear country">
                      <XIcon />
                    </Combobox.Clear>
                    <Combobox.Trigger aria-label="Show countries">
                      <CaretDownIcon />
                    </Combobox.Trigger>
                  </Combobox.ActionButtons>
                </Combobox.InputGroup>
              </Combobox.Field>
              <Combobox.Portal>
                <Combobox.Positioner sideOffset={4}>
                  <Combobox.Popup>
                    <Combobox.Empty>
                      <Combobox.EmptyMessage>No countries found.</Combobox.EmptyMessage>
                    </Combobox.Empty>
                    <Combobox.List>
                      {(country: string) => (
                        <Combobox.Item key={country} value={country}>
                          <Combobox.ItemIndicator>
                            <CheckIcon />
                          </Combobox.ItemIndicator>
                          <Combobox.ItemText>{country}</Combobox.ItemText>
                        </Combobox.Item>
                      )}
                    </Combobox.List>
                  </Combobox.Popup>
                </Combobox.Positioner>
              </Combobox.Portal>
            </Combobox.Root>
          </Fieldset.Root>

          <RadioGroup
            aria-labelledby="delivery"
            value={method}
            onValueChange={(value) => setMethod(value)}
          >
            <RadioGroupCaption id="delivery">Delivery</RadioGroupCaption>
            {Object.entries(delivery).map(([value, option]) => (
              <RadioGroupItem key={value}>
                <Radio.Root value={value as keyof typeof delivery}>
                  <Radio.Indicator />
                </Radio.Root>
                {option.label}
              </RadioGroupItem>
            ))}
          </RadioGroup>

          <Checkbox.Label>
            <Checkbox.Root name="updates">
              <Checkbox.Indicator>
                <CheckIcon />
              </Checkbox.Indicator>
            </Checkbox.Root>
            Email me about future releases
          </Checkbox.Label>

          <Button type="submit">Place order</Button>
        </Form>

        <aside className={s.Stack}>
          <h2 className={s.Heading}>Desk lamp</h2>
          <NumberField.Root
            id={quantityId}
            value={quantity}
            onValueChange={setQuantity}
            min={1}
            max={10}
          >
            <NumberField.ScrubArea>
              <NumberField.Label htmlFor={quantityId}>Quantity</NumberField.Label>
            </NumberField.ScrubArea>
            <NumberField.Group>
              <NumberField.Decrement aria-label="Remove one">
                <MinusIcon />
              </NumberField.Decrement>
              <NumberField.Input />
              <NumberField.Increment aria-label="Add one">
                <PlusIcon />
              </NumberField.Increment>
            </NumberField.Group>
          </NumberField.Root>
          <Table.Container className={s.Full}>
            <Table.Root aria-label="Order summary">
              <Table.Body>
                <Table.Row>
                  <Table.RowHead>Subtotal</Table.RowHead>
                  <Table.Cell data-numeric>{money.format(subtotal)}</Table.Cell>
                </Table.Row>
                <Table.Row>
                  <Table.RowHead>Shipping</Table.RowHead>
                  <Table.Cell data-numeric>
                    {shipping === 0 ? 'Free' : money.format(shipping)}
                  </Table.Cell>
                </Table.Row>
              </Table.Body>
              <Table.Footer>
                <Table.Row>
                  <Table.RowHead>Total</Table.RowHead>
                  <Table.Cell data-numeric>{money.format(subtotal + shipping)}</Table.Cell>
                </Table.Row>
              </Table.Footer>
            </Table.Root>
          </Table.Container>
          <Accordion.Root>
            {questions.map((question) => (
              <Accordion.Item key={question.title}>
                <Accordion.Header>
                  <Accordion.Trigger>
                    {question.title}
                    <Accordion.Icon />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Panel>
                  <Accordion.Content>{question.body}</Accordion.Content>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </aside>
      </div>
    </main>
  );
}
