import * as React from 'react';
import { flushSync } from 'react-dom';
import {
  CalendarBlankIcon,
  DoorIcon,
  FileTextIcon,
  FolderIcon,
  HandHeartIcon,
  UsersIcon,
} from '@phosphor-icons/react/ssr';
import { Button } from '@kit/button';
import { Card } from '@kit/card';
import { Code } from '@kit/code';
import { Dialog } from '@kit/dialog';
import { Field } from '@kit/field';
import { CaretUpDownIcon, CheckIcon } from '@kit/icons';
import { Menu } from '@kit/menu';
import { Select } from '@kit/select';
import { Switch } from '@kit/switch';
import { Table } from '@kit/table';
import { Tabs } from '@kit/tabs';
import { Tag } from '@kit/tag';
import { Toast } from '@kit/toast';
import s from './meetings.module.css';

// Harlow Ferry and the people in it are invented.
const sections = [
  { name: 'Meetings', Icon: CalendarBlankIcon },
  { name: 'Policies', Icon: FileTextIcon },
  { name: 'Records requests', Icon: FolderIcon },
  { name: 'Directory', Icon: UsersIcon },
  { name: 'Rooms', Icon: DoorIcon },
  { name: 'Volunteers', Icon: HandHeartIcon },
];
const boards = ['Planning Commission', 'Select Board', 'Parks Committee'].map((board) => ({
  label: board,
  value: board,
}));

const states = {
  ready: { label: 'Ready', tone: 'ok' },
  missing: { label: 'Needs a file', tone: 'warn' },
  none: { label: 'No file needed', tone: undefined },
};

interface Item {
  title: string;
  state: keyof typeof states;
}

const agenda: Item[] = [
  { title: 'Call to order and roll call', state: 'ready' },
  { title: 'Minutes of 10 December 2026', state: 'ready' },
  { title: 'Site plan, 18 Quarry Road', state: 'missing' },
  { title: 'Zoning map amendment, Mill District', state: 'ready' },
  { title: 'Ferry landing parking study', state: 'ready' },
  { title: 'Public comment', state: 'none' },
  { title: 'Adjournment', state: 'none' },
];

const changes = [
  { what: 'Item 4 map replaced', who: 'Ines Halvorsen, 30 December' },
  { what: 'Item 5 added', who: 'Tomas Brandvold, 29 December' },
  { what: 'Packet created', who: 'Ines Halvorsen, 22 December' },
];

export default function MeetingsPage() {
  return (
    <Toast.Provider>
      <Meetings />
      <Toasts />
    </Toast.Provider>
  );
}

function Meetings() {
  const toasts = Toast.useToastManager();
  const [items, setItems] = React.useState(agenda);
  const [published, setPublished] = React.useState(false);
  const [location, setLocation] = React.useState('');
  const [error, setError] = React.useState(true);
  const [notify, setNotify] = React.useState(true);
  const [tab, setTab] = React.useState('agenda');
  const [blocked, setBlocked] = React.useState(false);
  const locationRef = React.useRef<HTMLInputElement>(null);
  const titleRef = React.useRef<HTMLHeadingElement>(null);
  const cardRef = React.useRef<HTMLDivElement>(null);
  const boardId = React.useId();
  const missing = items.findIndex((item) => item.state === 'missing');

  function change(index: number, next: Item | null) {
    setItems(items.flatMap((item, i) => (i !== index ? [item] : next ? [next] : [])));
  }

  /** Says what is still needed and moves there. Returns false when the packet is ready. */
  function findProblem() {
    const noLocation = !location.trim();
    if (!noLocation && missing < 0) return false;

    // Both problems are on the first tab, which has to be on the page before it can take focus.
    flushSync(() => {
      setTab('agenda');
      setError(noLocation);
      setBlocked(missing >= 0);
    });
    if (noLocation) locationRef.current?.focus();
    else cardRef.current?.querySelector<HTMLElement>(`[data-item="${missing}"]`)?.focus();
    return true;
  }

  /** A published record is locked, so everything that could change it goes away or is disabled. */
  function publish() {
    setPublished(true);
    toasts.add({
      title: 'Revision 3 published',
      description: notify ? '214 subscribers will get an email.' : 'No email was sent.',
    });
  }

  return (
    <div className={s.App}>
      <aside className={s.Side}>
        <div className={s.Identity}>
          <span className={s.Wordmark}>pico</span>
          <strong>Town of Harlow Ferry</strong>
        </div>
        <nav aria-label="Sections">
          {sections.map(({ name, Icon }, i) => (
            <a key={name} href="#main" aria-current={i === 0 ? 'page' : undefined}>
              <Icon aria-hidden />
              {name}
            </a>
          ))}
        </nav>
        <p className={s.Who}>Ines Halvorsen, clerk</p>
      </aside>

      <main id="main" className={s.Main}>
        <header className={s.Header}>
          <div>
            <h1 ref={titleRef} tabIndex={-1} data-published={published || undefined}>
              Planning Commission, 14 January
            </h1>
            <p>
              {published ? <Tag data-tone="official">Published</Tag> : <Tag>Draft</Tag>}
              {published
                ? 'Revision 3, published by Ines Halvorsen on 30 December at 4:20 pm'
                : 'Revision 3, saved 30 December at 4:12 pm'}
            </p>
          </div>
          <div className={s.Actions}>
            <Button data-tone="quiet">Preview packet</Button>
            <Dialog.Root
              onOpenChange={(open, details) => {
                if (open && findProblem()) details.cancel();
              }}
            >
              {!published && (
                <Dialog.Trigger render={<Button />}>Publish revision 3</Dialog.Trigger>
              )}
              <Dialog.Portal>
                <Dialog.Backdrop />
                <Dialog.Popup
                  finalFocus={() => (titleRef.current?.dataset.published ? titleRef.current : true)}
                >
                  <Dialog.Intro>
                    <Dialog.Title>Publish revision 3?</Dialog.Title>
                    <Dialog.Description>
                      {notify
                        ? '214 subscribers will get an email with the new packet.'
                        : 'Subscribers won’t get an email.'}{' '}
                      Revision 2 stays in the history.
                    </Dialog.Description>
                  </Dialog.Intro>
                  <Dialog.Actions>
                    <Dialog.Close>Cancel</Dialog.Close>
                    <Dialog.Close render={<Button onClick={publish} />}>
                      Publish revision 3
                    </Dialog.Close>
                  </Dialog.Actions>
                </Dialog.Popup>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </header>

        <Tabs.Root value={tab} onValueChange={setTab}>
          <Tabs.List>
            <Tabs.Tab value="agenda">Agenda</Tabs.Tab>
            <Tabs.Tab value="notice">Public notice</Tabs.Tab>
            <Tabs.Tab value="minutes">Minutes</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>

          <Tabs.Panel value="agenda" className={s.Panel}>
            <Card.Root ref={cardRef}>
              <Card.Header>
                <Card.Title id="items">
                  {items.length} {items.length === 1 ? 'item' : 'items'}
                </Card.Title>
                {!published && (
                  <Button
                    data-tone="quiet"
                    onClick={() => setItems([...items, { title: 'New item', state: 'missing' }])}
                  >
                    Add item
                  </Button>
                )}
              </Card.Header>
              <p role="alert" className={s.Blocked}>
                {blocked &&
                  missing >= 0 &&
                  `Item ${missing + 1} needs a file before you can publish.`}
              </p>
              <Table.Container>
                <Table.Root aria-labelledby="items">
                  <Table.Header>
                    <Table.Row>
                      <Table.Head>No.</Table.Head>
                      <Table.Head>Item</Table.Head>
                      <Table.Head>Status</Table.Head>
                      {!published && (
                        <Table.Head>
                          <span className={s.Hidden}>Actions</span>
                        </Table.Head>
                      )}
                    </Table.Row>
                  </Table.Header>
                  <Table.Body>
                    {items.length === 0 && (
                      <Table.Empty colSpan={4}>
                        The agenda is empty. Add an item to start it.
                      </Table.Empty>
                    )}
                    {items.map((item, i) => (
                      <Table.Row key={i}>
                        <Table.Cell className={s.Number}>{i + 1}</Table.Cell>
                        <Table.RowHead>{item.title}</Table.RowHead>
                        <Table.Cell>
                          <Tag data-tone={states[item.state].tone}>{states[item.state].label}</Tag>
                        </Table.Cell>
                        {!published && (
                          <Table.Cell>
                            <Menu.Root>
                              <Menu.Trigger
                                render={<Button data-tone="flat" />}
                                className={s.More}
                                data-item={i}
                                aria-label={`Actions for item ${i + 1}, ${item.title}`}
                              >
                                Actions
                              </Menu.Trigger>
                              <Menu.Portal>
                                <Menu.Positioner sideOffset={4} align="end">
                                  <Menu.Popup>
                                    <Menu.Item
                                      onClick={() => change(i, { ...item, state: 'ready' })}
                                    >
                                      Upload a file
                                    </Menu.Item>
                                    <Menu.Item
                                      onClick={() => change(i, { ...item, state: 'none' })}
                                    >
                                      Mark as no file needed
                                    </Menu.Item>
                                    <Menu.Separator />
                                    <Menu.Item onClick={() => change(i, null)}>
                                      Remove item
                                    </Menu.Item>
                                  </Menu.Popup>
                                </Menu.Positioner>
                              </Menu.Portal>
                            </Menu.Root>
                          </Table.Cell>
                        )}
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Root>
              </Table.Container>
            </Card.Root>

            <div className={s.Stack}>
              <Card.Root>
                <Card.Header>
                  <Card.Title>Meeting details</Card.Title>
                </Card.Header>
                <Card.Body>
                  <Select.Field className={s.Fill}>
                    <Select.Root items={boards} defaultValue={boards[0].value} disabled={published}>
                      <Select.Label>Board</Select.Label>
                      <Select.Trigger id={boardId}>
                        <Select.Value />
                        <Select.Icon>
                          <CaretUpDownIcon />
                        </Select.Icon>
                      </Select.Trigger>
                      <Select.Portal>
                        <Select.Positioner sideOffset={4}>
                          <Select.Popup>
                            <Select.List>
                              {boards.map((board) => (
                                <Select.Item key={board.value} value={board.value}>
                                  <Select.ItemIndicator>
                                    <CheckIcon />
                                  </Select.ItemIndicator>
                                  <Select.ItemText>{board.label}</Select.ItemText>
                                </Select.Item>
                              ))}
                            </Select.List>
                          </Select.Popup>
                        </Select.Positioner>
                      </Select.Portal>
                    </Select.Root>
                  </Select.Field>
                  <Field.Root invalid={error} disabled={published}>
                    <Field.Label>Location</Field.Label>
                    <Field.Control
                      ref={locationRef}
                      value={location}
                      onValueChange={(value) => {
                        setLocation(value);
                        setError(!value.trim());
                      }}
                    />
                    <Field.Error match={error}>Enter a location before you publish.</Field.Error>
                  </Field.Root>
                  <Switch.Label>
                    <Switch.Root checked={notify} onCheckedChange={setNotify} disabled={published}>
                      <Switch.Thumb />
                    </Switch.Root>
                    Email 214 subscribers
                  </Switch.Label>
                  <p>
                    Video access code <Code>Q7K0-M1BL</Code>
                  </p>
                </Card.Body>
              </Card.Root>

              <Card.Root>
                <Card.Header>
                  <Card.Title>Changes</Card.Title>
                </Card.Header>
                <ul className={s.Changes}>
                  {changes.map((item) => (
                    <li key={item.what}>
                      {item.what}
                      <span>{item.who}</span>
                    </li>
                  ))}
                </ul>
              </Card.Root>
            </div>
          </Tabs.Panel>

          <Tabs.Panel value="notice" className={s.Panel}>
            <Card.Root>
              <Card.Header>
                <Card.Title>No public notice yet</Card.Title>
              </Card.Header>
              <Card.Body>
                <p>The notice is written from the agenda, once every item has its file.</p>
                <Button data-tone="quiet" className={s.Start} onClick={() => setTab('agenda')}>
                  Go to the agenda
                </Button>
              </Card.Body>
            </Card.Root>
          </Tabs.Panel>

          <Tabs.Panel value="minutes" className={s.Panel}>
            <Card.Root>
              <Card.Header>
                <Card.Title>No minutes yet</Card.Title>
              </Card.Header>
              <Card.Body>
                <p>You can add minutes after the meeting on 14 January.</p>
              </Card.Body>
            </Card.Root>
          </Tabs.Panel>
        </Tabs.Root>
      </main>
    </div>
  );
}

function Toasts() {
  const { toasts } = Toast.useToastManager();
  return (
    <Toast.Portal>
      <Toast.Viewport>
        {toasts.map((toast) => (
          <Toast.Root key={toast.id} toast={toast}>
            <Toast.Content>
              <Toast.Text>
                <Toast.Title />
                <Toast.Description />
              </Toast.Text>
              <Toast.Close>Dismiss</Toast.Close>
            </Toast.Content>
          </Toast.Root>
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  );
}
