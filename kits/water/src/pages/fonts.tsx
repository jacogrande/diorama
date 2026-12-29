import * as React from 'react';
import { Button } from '@kit/button';
import { Field } from '@kit/field';
import { Switch } from '@kit/switch';
import m from './motion.module.css';
import s from './fonts.module.css';

const sans = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const serif = "Georgia, 'Times New Roman', serif";

interface Face {
  name: string;
  note: string;
  /** The font stack for text and controls. */
  text: string;
  /** The font stack for headings, when a second face sets them. */
  heading?: string;
  headingWeight?: number;
  /** The file in ./faces that this face needs, when Google Fonts doesn't carry it. */
  file?: string;
}

/**
 * Faces that Google Fonts doesn't carry are files in ./faces, each beside its licence. Vercetti's
 * licence doesn't let it be passed on in public, so git ignores its file and a fresh copy of the
 * repo has none. This finds the files that are here.
 */
const files = import.meta.glob<string>('./faces/*.{woff2,ttf}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const own = [
  { family: 'Vercetti', file: './faces/vercetti-regular.woff2', weight: 400 },
  { family: 'Fudd', file: './faces/fudd.ttf', weight: 400 },
  { family: 'Liga Sans', file: './faces/liga-sans-bold.woff2', weight: 700 },
];

const ownFaces = own
  .filter(({ file }) => files[file])
  .map(
    ({ family, file, weight }) =>
      `@font-face { font-family: '${family}'; src: url('${files[file]}'); font-weight: ${weight}; font-display: swap; }`,
  )
  .join('\n');

const now: Face = {
  name: 'Uncut Sans',
  note: 'The face the kit uses now. Plain and upright, with nothing to catch the eye.',
  text: `'Uncut Sans Variable', ${sans}`,
};

const faces: Face[] = [
  {
    name: 'Schibsted Grotesk',
    note: 'Crisp and a little wide, drawn for a news publisher. The capital I has serifs, so I, l and 1 are easy to tell apart.',
    text: `'Schibsted Grotesk', ${sans}`,
  },
  {
    name: 'Sen',
    note: 'Geometric, with round bowls that match the round controls. Even and open at small sizes.',
    text: `'Sen', ${sans}`,
  },
  {
    name: 'Familjen Grotesk',
    note: 'Narrow, so more fits on a line. Its a has one storey, which gives plain text a hand-drawn turn.',
    text: `'Familjen Grotesk', ${sans}`,
  },
  {
    name: 'Zen Maru Gothic',
    note: 'Every stroke ends round, like the icons. It has no weight between medium and bold, so headings come out bolder.',
    text: `'Zen Maru Gothic', ${sans}`,
  },
  {
    name: 'Atkinson Hyperlegible Next',
    note: 'Drawn for the Braille Institute so that no two characters look alike. The zero has a slash through it.',
    text: `'Atkinson Hyperlegible Next', ${sans}`,
  },
  {
    name: 'SUSE',
    note: 'Plain at a glance, with a tail on the l and an open g. The most unusual of the single faces.',
    text: `'SUSE', ${sans}`,
  },
  {
    name: 'Instrument Sans',
    note: 'A little narrow and tight, with flat-cut ends. Close to Uncut Sans, and a shade sharper.',
    text: `'Instrument Sans', ${sans}`,
  },
  {
    name: 'Geist',
    note: 'Even, tight and neutral. A great many new products use it, so it brings the least of its own.',
    text: `'Geist', ${sans}`,
  },
  {
    name: 'Vercetti',
    note: 'Light and geometric, with round bowls. It has one weight, so a heading is no bolder than the text under it.',
    text: `'Vercetti', ${sans}`,
    headingWeight: 400,
    file: './faces/vercetti-regular.woff2',
  },
  {
    name: 'Fudd',
    note: 'Thin and narrow, with wide gaps between words and a pointed w. Drawn in 1998, in one weight.',
    text: `'Fudd', ${sans}`,
    headingWeight: 400,
    file: './faces/fudd.ttf',
  },
  {
    name: 'Funnel Display with Funnel Sans',
    note: 'Two cuts of one family, so headings and text match. The heading cut is the wider one.',
    text: `'Funnel Sans', ${sans}`,
    heading: `'Funnel Display', ${sans}`,
  },
  {
    name: 'Bricolage Grotesque with Hanken Grotesk',
    note: 'Headings have notches cut where strokes meet, which show at large sizes. Text is a plain face close to Uncut Sans.',
    text: `'Hanken Grotesk', ${sans}`,
    heading: `'Bricolage Grotesque', ${sans}`,
  },
  {
    name: 'Unbounded with Golos Text',
    note: 'Wide, round headings that take a lot of room, over plain text. The loudest here.',
    text: `'Golos Text', ${sans}`,
    heading: `'Unbounded', ${sans}`,
    headingWeight: 500,
  },
  {
    name: 'Newsreader with Onest',
    note: 'The only serif here. Headings read like a newspaper, and text and controls stay plain.',
    text: `'Onest', ${sans}`,
    heading: `'Newsreader', ${serif}`,
    headingWeight: 500,
  },
  {
    name: 'Liga Sans with Uncut Sans',
    note: 'Liga Sans comes in bold only, so it sets the headings and Uncut Sans sets the rest. Compact and plain.',
    text: now.text,
    heading: `'Liga Sans', ${sans}`,
    headingWeight: 700,
    file: './faces/liga-sans-bold.woff2',
  },
];

/** What Google Fonts is asked for: each family, with the weights the kit uses. */
const families: Record<string, string> = {
  'Schibsted Grotesk': 'wght@400..700',
  Sen: 'wght@400..700',
  'Familjen Grotesk': 'wght@400..700',
  'Zen Maru Gothic': 'wght@400;500;700',
  'Atkinson Hyperlegible Next': 'wght@400..700',
  SUSE: 'wght@400..700',
  'Instrument Sans': 'wght@400..700',
  Geist: 'wght@400..700',
  'Funnel Sans': 'wght@400..700',
  'Funnel Display': 'wght@400..700',
  'Hanken Grotesk': 'wght@400..700',
  'Bricolage Grotesque': 'opsz,wght@12..96,400..700',
  'Golos Text': 'wght@400..700',
  Unbounded: 'wght@400..700',
  Onest: 'wght@400..700',
  Newsreader: 'opsz,wght@6..72,400..700',
};

const href = `https://fonts.googleapis.com/css2?${Object.entries(families)
  .map(([family, axes]) => `family=${family.replaceAll(' ', '+')}:${axes}`)
  .join('&')}&display=swap`;

const sheet = 'water-fonts-to-try';
const ownSheet = 'water-fonts-in-files';
const trial = 'water-font-on-trial';

/** Puts one face on everything the kit draws, until the page is loaded again. */
function useTrial() {
  const [name, setName] = React.useState(() =>
    typeof document === 'undefined' ? undefined : document.getElementById(trial)?.dataset.face,
  );

  function start(face?: Face) {
    document.getElementById(trial)?.remove();
    if (face) {
      const style = document.createElement('style');
      style.id = trial;
      style.dataset.face = face.name;
      style.textContent = `:root:root { --water-font: ${face.text}; font-synthesis-weight: none; } :root h1, :root h2, :root h3 { font-family: ${face.heading ?? face.text}; }`;
      document.head.append(style);
    }
    setName(face?.name);
  }

  return [name, start] as const;
}

function Specimen({ face, tried, onTry }: { face: Face; tried?: boolean; onTry?: () => void }) {
  if (face.file && !files[face.file]) {
    return (
      <section className={s.Face}>
        <div className={s.About}>
          <h2 className={s.Name}>{face.name}</h2>
          <p className={s.Note}>{face.note}</p>
        </div>
        <p className={s.Absent}>
          This face’s file isn’t in this copy of the repo, because its licence doesn’t let it be
          passed on in public. Download it from its designer and save it as{' '}
          <code>{face.file.replace('./', 'src/pages/')}</code>.
        </p>
      </section>
    );
  }

  return (
    <section className={s.Face}>
      <div className={s.About}>
        <h2 className={s.Name}>{face.name}</h2>
        <p className={s.Note}>{face.note}</p>
        {onTry && (
          <Button data-tone="quiet" onClick={onTry}>
            {tried ? 'Stop trying it' : 'Try it across the kit'}
          </Button>
        )}
      </div>
      <div
        className={s.Sample}
        style={
          {
            '--water-font': face.text,
            '--heading-font': face.heading ?? face.text,
            '--heading-weight': face.headingWeight ?? 600,
          } as React.CSSProperties
        }
      >
        <p className={s.Headline}>The 07:42 to Harwich leaves from platform 9</p>
        <div className={s.Body}>
          <div className={s.Reading}>
            <p className={s.Text}>
              Fares go up on 3 March. A return booked before then keeps today’s price, and you can
              change the date once for free.
            </p>
            <p className={s.Glyphs}>Rag Qty 1Il 0O 36890 £24.50</p>
          </div>
          <div className={s.Controls}>
            <Field.Root>
              <Field.Label>Passenger</Field.Label>
              <Field.Control defaultValue="Ingrid Solheim" />
            </Field.Root>
            <Switch.Label>
              <Switch.Root defaultChecked>
                <Switch.Thumb />
              </Switch.Root>
              Quiet coach
            </Switch.Label>
            <div className={s.Buttons}>
              <Button>Book a seat</Button>
              <Button data-tone="quiet">Change the date</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Fonts() {
  const [tried, start] = useTrial();

  // Most faces come from Google Fonts, and only once this page has been opened. The rest are files.
  React.useEffect(() => {
    if (document.getElementById(sheet)) return;
    const link = document.createElement('link');
    link.id = sheet;
    link.rel = 'stylesheet';
    link.href = href;
    const style = document.createElement('style');
    style.id = ownSheet;
    style.textContent = ownFaces;
    document.head.append(link, style);
  }, []);

  return (
    <main className={m.Page}>
      <h1 className={m.Title}>Faces to choose from</h1>
      <p className={m.Lead}>
        Each sets the same heading, text and controls. Try one across the kit, then open any other
        page to see it there. It lasts until you reload.
      </p>

      <Specimen face={now} />
      {faces.map((face) => (
        <Specimen
          key={face.name}
          face={face}
          tried={tried === face.name}
          onTry={() => start(tried === face.name ? undefined : face)}
        />
      ))}
    </main>
  );
}
