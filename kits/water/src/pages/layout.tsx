import { Button } from '@kit/button';
import { Field } from '@kit/field';
import { Switch } from '@kit/switch';
import m from './motion.module.css';
import s from './layout.module.css';

const space = [
  { step: 1, size: '2px', use: 'Rows packed in a panel' },
  { step: 2, size: '4px', use: 'A label and its control' },
  { step: 3, size: '6px', use: 'An icon and its word. A title and the line under it' },
  { step: 4, size: '8px', use: 'Controls side by side. A heading and its text' },
  { step: 5, size: '12px', use: 'Rows in a list. A control and the note beside it' },
  { step: 6, size: '16px', use: 'One field and the next' },
  { step: 7, size: '20px', use: 'The padding of a dialog' },
  { step: 8, size: '24px', use: 'Groups in a section. The side padding of a page' },
  { step: 9, size: '32px', use: 'Parts of one section' },
  { step: 10, size: '48px', use: 'One section and the next. The top of a page' },
  { step: 11, size: '64px', use: 'The foot of a page' },
];

const type = [
  {
    name: 'Display',
    token: '--water-text-display',
    size: '36px to 68px',
    weight: '600',
    use: 'The opening line of a page that has room',
    className: s.Display,
    sample: 'Trains to the coast',
  },
  {
    name: 'Headline',
    token: '--water-text-headline',
    size: '28px on 32px',
    weight: '600',
    use: 'The one title of a screen',
    className: s.Headline,
    sample: 'London to Harwich',
  },
  {
    name: 'Title',
    token: '--water-text-title',
    size: '18px on 24px',
    weight: '600',
    use: 'The title of a dialog or a section',
    className: s.TitleStep,
    sample: 'Change seat',
  },
  {
    name: 'Text',
    token: '--water-text',
    size: '14px on 20px',
    weight: '400, or 500 on a label',
    use: 'Everything else you read or press',
    className: s.Text,
    sample: 'The 07:42 calls at Colchester and Manningtree.',
  },
  {
    name: 'Small',
    token: '--water-text-small',
    size: '12px on 16px',
    weight: '400',
    use: 'A caption, a group in a menu, a tooltip',
    className: s.Small,
    sample: 'Coach C, seat 14',
  },
];

const widths = [
  { token: '--water-field-width', size: '16rem', use: 'A field, and so a form' },
  { token: '--water-column', size: '24rem', use: 'A dialog, an accordion, a narrow column' },
  { token: '--water-measure', size: '34rem', use: 'The longest line of text' },
  { token: '--water-page-width', size: '72rem', use: 'A whole page' },
];

export default function Layout() {
  return (
    <main className={m.Page}>
      <h1 className={m.Title}>Space, type and width</h1>
      <p className={m.Lead}>
        Every gap, size and width in the kit is one step of a short scale. The steps have names, so
        a layout says which one it means.
      </p>

      <h2 className={s.First}>Space</h2>
      <table className={s.Steps}>
        <thead>
          <tr>
            <th>Token</th>
            <th>Size</th>
            <th>Step</th>
            <th>What it goes between</th>
          </tr>
        </thead>
        <tbody>
          {space.map(({ step, size, use }) => (
            <tr key={step}>
              <td>
                <code>--water-space-{step}</code>
              </td>
              <td>{size}</td>
              <td>
                <span className={s.Gap} style={{ width: `var(--water-space-${step})` }} />
              </td>
              <td>{use}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className={m.Heading}>Type</h2>
      <table className={s.Type}>
        <thead>
          <tr>
            <th>Step</th>
            <th>Token</th>
            <th>Size and line</th>
            <th>Weight</th>
            <th>What it sets</th>
          </tr>
        </thead>
        <tbody>
          {type.map(({ name, token, size, weight, use, className, sample }) => (
            <tr key={name}>
              <td>
                <span className={className}>{sample}</span>
              </td>
              <td>
                <code>{token}</code>
              </td>
              <td>{size}</td>
              <td>{weight}</td>
              <td>{use}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className={m.Heading}>Width</h2>
      <ul className={s.Widths}>
        {widths.map(({ token, size, use }) => (
          <li key={token}>
            <span className={s.Span} style={{ maxWidth: `var(${token})` }} />
            <span>
              <code>{token}</code> {size}
            </span>
            <span>{use}</span>
          </li>
        ))}
      </ul>

      <h2 className={m.Heading}>One screen, with every gap named</h2>
      <div className={s.Screen}>
        <h3 className={s.ScreenTitle}>Booking 4127</h3>
        <p className={s.ScreenLead}>London to Harwich, Friday 12 March, the 07:42.</p>

        <section className={s.Section}>
          <h4 className={s.SectionTitle}>Passenger</h4>
          <p className={s.SectionNote}>The name has to match the ID shown at the gate.</p>
          <div className={s.Fields}>
            <Field.Root>
              <Field.Label>Name</Field.Label>
              <Field.Control defaultValue="Ingrid Solheim" />
            </Field.Root>
            <Field.Root>
              <Field.Label>Email</Field.Label>
              <Field.Control type="email" defaultValue="ingrid@solheim.example" />
              <Field.Description>The ticket goes here.</Field.Description>
            </Field.Root>
          </div>
        </section>

        <section className={s.Section}>
          <h4 className={s.SectionTitle}>On the day</h4>
          <div className={s.Rows}>
            <Switch.Label>
              <Switch.Root defaultChecked>
                <Switch.Thumb />
              </Switch.Root>
              Text me if the platform changes
            </Switch.Label>
            <Switch.Label>
              <Switch.Root>
                <Switch.Thumb />
              </Switch.Root>
              Quiet coach
            </Switch.Label>
          </div>
        </section>

        <div className={s.Actions}>
          <Button>Save booking</Button>
          <Button data-tone="quiet">Discard changes</Button>
        </div>
      </div>
      <dl className={s.Key}>
        <div>
          <dt>Title to its line</dt>
          <dd>8px, step 4</dd>
        </div>
        <div>
          <dt>Label to control</dt>
          <dd>4px, step 2</dd>
        </div>
        <div>
          <dt>Field to field</dt>
          <dd>16px, step 6</dd>
        </div>
        <div>
          <dt>Row to row</dt>
          <dd>12px, step 5</dd>
        </div>
        <div>
          <dt>Section to section</dt>
          <dd>48px, step 10</dd>
        </div>
      </dl>
    </main>
  );
}
