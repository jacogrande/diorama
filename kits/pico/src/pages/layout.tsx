import type { CSSProperties } from 'react';
import { Button } from '@kit/button';
import { Card } from '@kit/card';
import { Field } from '@kit/field';
import { Switch } from '@kit/switch';
import { Table } from '@kit/table';
import { Tag } from '@kit/tag';
import s from './layout.module.css';

const roles = [
  { token: 'margin-page', size: '24px, or 16px on a phone', use: 'The sides and top of a page' },
  { token: 'margin-foot', size: '48px, or 32px on a phone', use: 'The foot of a page' },
  { token: 'margin-card', size: '16px', use: 'The padding of a card' },
  { token: 'gap-label', size: '4px', use: 'A label and its control' },
  { token: 'gap-buttons', size: '8px', use: 'Buttons side by side' },
  { token: 'gap-title', size: '12px', use: 'A card’s title and what is under it' },
  { token: 'gap-fields', size: '16px', use: 'One field and the next' },
  { token: 'gap-cards', size: '16px', use: 'One card and the next' },
  { token: 'gap-parts', size: '32px', use: 'Parts of a long page' },
];

const space = [
  { size: '2px', use: 'Rows in a sidebar. A page title and the line under it' },
  { size: '4px', use: 'A dialog’s title and its text' },
  { size: '6px', use: 'An icon and its word. One tick box and the next' },
  { size: '8px', use: 'A tag and the words beside it' },
  { size: '12px', use: 'Tabs and their panel' },
  { size: '16px', use: 'Two groups inside a card' },
  { size: '24px', use: 'A title and the buttons across from it' },
  { size: '32px', use: 'Use a named margin or gap' },
  { size: '48px', use: 'Use a named margin or gap' },
];

const sizes = [
  { token: 'control', size: '32px', use: 'A button, a field, a row in a sidebar' },
  { token: 'control-small', size: '26px', use: 'A flat button' },
  { token: 'target', size: '24px', use: 'The least that anything you press measures' },
  { token: 'row', size: '28px', use: 'A row in a menu or a list, and a tab' },
  { token: 'row-table', size: '38px', use: 'A row in a table' },
  { token: 'box', size: '17px', use: 'A tick box or a radio' },
  { token: 'icon', size: '16px', use: 'An icon in a control' },
  { token: 'icon-large', size: '18px', use: 'An icon in a sidebar' },
];

const type = [
  {
    name: 'page',
    sample: 'Planning Commission, 14 January',
    size: '24px on 30px',
    weight: 660,
    use: 'The one title of a page',
  },
  {
    name: 'title',
    sample: 'Meeting details',
    size: '16px on 24px',
    weight: 620,
    use: 'The title of a card, a dialog or a part of a form',
  },
  {
    name: 'label',
    sample: 'Location',
    size: '14px on 20px',
    weight: 560,
    use: 'The name of a field',
  },
  {
    name: 'strong',
    sample: 'Block party, Ferry Lane',
    size: '14px on 20px',
    weight: 520,
    use: 'The name of a record in a row, and what you press',
  },
  {
    name: 'text',
    sample: 'Subscribers get an email with the new packet.',
    size: '14px on 20px',
    weight: 450,
    use: 'Everything else you read',
  },
  {
    name: 'heading',
    sample: 'Status',
    size: '13px on 18px',
    weight: 560,
    use: 'The heading of a column or of a group in a menu',
  },
  {
    name: 'small',
    sample: 'Ines Halvorsen, 30 December',
    size: '13px on 18px',
    weight: 450,
    use: 'A note, and who did something and when',
  },
];

const widths = [
  { name: 'sidebar', size: '13rem', use: 'The sidebar' },
  { name: 'field', size: '16rem', use: 'A field, on any screen' },
  { name: 'side', size: '18rem', use: 'The column of cards beside the main one' },
  { name: 'dialog', size: '24rem', use: 'A dialog' },
  { name: 'measure', size: '32rem', use: 'The longest line of text' },
  { name: 'page', size: '80rem', use: 'Everything beside the sidebar' },
];

const gaps = [
  { between: 'Title and the line under it', gap: 'space-1, 2px' },
  { between: 'Label and control', gap: 'gap-label, 4px' },
  { between: 'Button and button', gap: 'gap-buttons, 8px' },
  { between: 'Card title and its content', gap: 'gap-title, 12px' },
  { between: 'Field and field', gap: 'gap-fields, 16px' },
  { between: 'Card and card', gap: 'gap-cards, 16px' },
];

export default function Layout() {
  return (
    <main className={s.Page}>
      <h1 className={s.PageTitle}>Layout</h1>
      <p className={s.Lead}>
        Every margin, gap, size and width on a screen has a name, and so does every rank of text.
        Use a name that says the job first, and a step of the scale when no name fits.
      </p>

      <div className={s.Stack}>
        <Card.Root>
          <Card.Header>
            <Card.Title id="margins-and-gaps">Margins and gaps</Card.Title>
          </Card.Header>
          <Table.Container>
            <Table.Root aria-labelledby="margins-and-gaps">
              <Table.Header>
                <Table.Row>
                  <Table.Head>Token</Table.Head>
                  <Table.Head>Size</Table.Head>
                  <Table.Head>Drawn</Table.Head>
                  <Table.Head>What it is for</Table.Head>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {roles.map(({ token, size, use }) => (
                  <Table.Row key={token}>
                    <Table.RowHead className={s.Token}>--pico-{token}</Table.RowHead>
                    <Table.Cell>{size}</Table.Cell>
                    <Table.Cell>
                      <span
                        className={s.Gap}
                        style={{ '--step': `var(--pico-${token})` } as CSSProperties}
                      />
                    </Table.Cell>
                    <Table.Cell className={s.Use}>{use}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Table.Container>
        </Card.Root>

        <Card.Root>
          <Card.Header>
            <Card.Title id="steps-of-space">Steps of space</Card.Title>
          </Card.Header>
          <Table.Container>
            <Table.Root aria-labelledby="steps-of-space">
              <Table.Header>
                <Table.Row>
                  <Table.Head>Token</Table.Head>
                  <Table.Head data-numeric>Size</Table.Head>
                  <Table.Head>Step</Table.Head>
                  <Table.Head>What it goes between</Table.Head>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {space.map(({ size, use }, i) => (
                  <Table.Row key={size}>
                    <Table.RowHead className={s.Token}>--pico-space-{i + 1}</Table.RowHead>
                    <Table.Cell data-numeric>{size}</Table.Cell>
                    <Table.Cell>
                      <span
                        className={s.Gap}
                        style={{ '--step': `var(--pico-space-${i + 1})` } as CSSProperties}
                      />
                    </Table.Cell>
                    <Table.Cell className={s.Use}>{use}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Table.Container>
        </Card.Root>

        <Card.Root>
          <Card.Header>
            <Card.Title id="text">Text, by rank</Card.Title>
          </Card.Header>
          <Table.Container>
            <Table.Root aria-labelledby="text">
              <Table.Header>
                <Table.Row>
                  <Table.Head>Sample</Table.Head>
                  <Table.Head>Token</Table.Head>
                  <Table.Head>Size and line</Table.Head>
                  <Table.Head data-numeric>Weight</Table.Head>
                  <Table.Head>What it sets</Table.Head>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {type.map(({ name, sample, size, weight, use }) => (
                  <Table.Row key={name}>
                    <Table.Cell className={s.Sample} style={{ font: `var(--pico-type-${name})` }}>
                      {sample}
                    </Table.Cell>
                    <Table.RowHead className={s.Token}>--pico-type-{name}</Table.RowHead>
                    <Table.Cell className={s.Token}>{size}</Table.Cell>
                    <Table.Cell data-numeric>{weight}</Table.Cell>
                    <Table.Cell className={s.Use}>{use}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Table.Container>
        </Card.Root>

        <Card.Root>
          <Card.Header>
            <Card.Title>Depth</Card.Title>
          </Card.Header>
          <Card.Body>
            <p>
              Three levels, and no more. Each one has its own surface and shadow, so a glance says
              what lies on what.
            </p>
          </Card.Body>
          <div className={s.OnPage}>
            <strong>The page</strong>
            --pico-page, with no shadow
            <div className={s.OnCard}>
              <strong>A card</strong>
              --pico-surface with --pico-card
              <div className={s.Floating}>
                <strong>What opens over it</strong>
                --pico-surface with --pico-float
              </div>
            </div>
          </div>
        </Card.Root>

        <Card.Root>
          <Card.Header>
            <Card.Title id="size">Size</Card.Title>
          </Card.Header>
          <Table.Container>
            <Table.Root aria-labelledby="size">
              <Table.Header>
                <Table.Row>
                  <Table.Head>Token</Table.Head>
                  <Table.Head>Size</Table.Head>
                  <Table.Head>Drawn</Table.Head>
                  <Table.Head>What it is for</Table.Head>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {sizes.map(({ token, size, use }) => (
                  <Table.Row key={token}>
                    <Table.RowHead className={s.Token}>--pico-{token}</Table.RowHead>
                    <Table.Cell>{size}</Table.Cell>
                    <Table.Cell>
                      <span
                        className={s.Tall}
                        style={{ '--step': `var(--pico-${token})` } as CSSProperties}
                      />
                    </Table.Cell>
                    <Table.Cell className={s.Use}>{use}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Table.Container>
        </Card.Root>

        <Card.Root>
          <Card.Header>
            <Card.Title>Width</Card.Title>
          </Card.Header>
          <ul className={s.Widths}>
            {widths.map(({ name, size, use }) => {
              const token = name === 'measure' ? '--pico-measure' : `--pico-${name}-width`;
              return (
                <li key={name}>
                  <strong>{token}</strong>
                  <span>
                    {size}. {use}
                  </span>
                  <span className={s.Span} style={{ maxWidth: `var(${token})` }} />
                </li>
              );
            })}
          </ul>
        </Card.Root>
      </div>

      <section className={s.Screen} aria-labelledby="screen">
        <h2 id="screen" className={s.ScreenTitle}>
          One screen, with every gap named
        </h2>

        <header className={s.Header}>
          <div>
            <p className={s.PageTitle}>Block party, Ferry Lane</p>
            <p className={s.State}>
              <Tag>Draft</Tag>
              Saved 30 December at 4:12 pm
            </p>
          </div>
          <div className={s.Actions}>
            <Button data-tone="quiet">Preview permit</Button>
            <Button>Issue permit</Button>
          </div>
        </header>

        <div className={s.Columns}>
          <div className={s.Stack}>
            <Card.Root>
              <Card.Header>
                <Card.Title>Applicant</Card.Title>
              </Card.Header>
              <Card.Body className={s.Fields}>
                <Field.Root>
                  <Field.Label>Name</Field.Label>
                  <Field.Control defaultValue="Tomas Brandvold" />
                </Field.Root>
                <Field.Root>
                  <Field.Label>Email</Field.Label>
                  <Field.Control type="email" defaultValue="tomas@brandvold.example" />
                  <Field.Description>The permit goes here.</Field.Description>
                </Field.Root>
              </Card.Body>
            </Card.Root>

            <Card.Root>
              <Card.Header>
                <Card.Title>Street closure</Card.Title>
              </Card.Header>
              <Card.Body className={s.Fields}>
                <Field.Root>
                  <Field.Label>From</Field.Label>
                  <Field.Control defaultValue="Quarry Road" />
                </Field.Root>
                <Field.Root>
                  <Field.Label>To</Field.Label>
                  <Field.Control defaultValue="Ferry landing" />
                </Field.Root>
                <Switch.Label className={s.Whole}>
                  <Switch.Root defaultChecked>
                    <Switch.Thumb />
                  </Switch.Root>
                  Tell the fire department
                </Switch.Label>
              </Card.Body>
            </Card.Root>
          </div>

          <Card.Root>
            <Card.Header>
              <Card.Title id="fees">Fees</Card.Title>
            </Card.Header>
            <Table.Container>
              <Table.Root aria-labelledby="fees">
                <Table.Body>
                  <Table.Row>
                    <Table.RowHead>Permit</Table.RowHead>
                    <Table.Cell data-numeric>$45.00</Table.Cell>
                  </Table.Row>
                  <Table.Row>
                    <Table.RowHead>Barrier deposit</Table.RowHead>
                    <Table.Cell data-numeric>$150.00</Table.Cell>
                  </Table.Row>
                </Table.Body>
                <Table.Footer>
                  <Table.Row>
                    <Table.RowHead>Total</Table.RowHead>
                    <Table.Cell data-numeric>$195.00</Table.Cell>
                  </Table.Row>
                </Table.Footer>
              </Table.Root>
            </Table.Container>
          </Card.Root>
        </div>

        <dl className={s.Key}>
          {gaps.map(({ between, gap }) => (
            <div key={between}>
              <dt>{between}</dt>
              <dd>{gap}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
