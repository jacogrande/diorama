import { Button } from '@kit/button';
import { Card } from '@kit/card';
import { Field } from '@kit/field';

export default function ExampleCard() {
  return (
    <Card.Root>
      <Card.Header>
        <Card.Title>Meeting details</Card.Title>
        <Button data-tone="quiet">Edit</Button>
      </Card.Header>
      <Card.Body>
        <Field.Root>
          <Field.Label>Location</Field.Label>
          <Field.Control defaultValue="Town Hall, room 2" />
        </Field.Root>
      </Card.Body>
    </Card.Root>
  );
}
