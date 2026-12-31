import * as React from 'react';
import { Button } from '@kit/button';
import { Dialog } from '@kit/dialog';
import { Drawer } from '@kit/drawer';
import { Field } from '@kit/field';
import { Form } from '@kit/form';
import { CaretDownIcon } from '@kit/icons';
import { Input, InputLabel } from '@kit/input';
import { Menu } from '@kit/menu';
import { Menubar, MenubarMenu } from '@kit/menubar';
import { Meter } from '@kit/meter';
import { Progress } from '@kit/progress';
import { Table } from '@kit/table';
import { Toast } from '@kit/toast';
import { SelectField, Toasts } from './shared';
import s from './demo.module.css';

interface Project {
  id: number;
  name: string;
  owner: string;
  status: 'active' | 'review' | 'done';
  progress: number;
}

const initialProjects: Project[] = [
  { id: 1, name: 'Website refresh', owner: 'Ines', status: 'active', progress: 64 },
  { id: 2, name: 'Mobile onboarding', owner: 'Theo', status: 'review', progress: 90 },
  { id: 3, name: 'Billing migration', owner: 'Ruth', status: 'active', progress: 35 },
  { id: 4, name: 'Help center', owner: 'Sam', status: 'done', progress: 100 },
];

const statusLabels = { active: 'Active', review: 'In review', done: 'Done' };

const filters = [
  { label: 'All statuses', value: 'all' },
  ...Object.entries(statusLabels).map(([value, label]) => ({ value, label })),
];

export default function ProjectsDemo() {
  return (
    <Toast.Provider>
      <Projects />
      <Toasts />
    </Toast.Provider>
  );
}

function Projects() {
  const toasts = Toast.useToastManager();
  const [projects, setProjects] = React.useState(initialProjects);
  const [query, setQuery] = React.useState('');
  const [status, setStatus] = React.useState('all');
  const [creating, setCreating] = React.useState(false);
  const [detailsId, setDetailsId] = React.useState<number | null>(null);
  const [detailsOpen, setDetailsOpen] = React.useState(false);

  const searchRef = React.useRef<HTMLInputElement>(null);

  const details = projects.find((project) => project.id === detailsId);
  const visible = projects.filter(
    (project) =>
      (status === 'all' || project.status === status) &&
      project.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  function clearFilters() {
    setQuery('');
    setStatus('all');
    searchRef.current?.focus(); // the button that was focused is about to disappear
  }

  function create(name: string, owner: string) {
    const id = Math.max(0, ...projects.map((project) => project.id)) + 1;
    setProjects([...projects, { id, name, owner, status: 'active', progress: 0 }]);
    setCreating(false);
    toasts.add({ title: 'Project created', description: name });
  }

  function archive(project: Project) {
    setProjects((current) => current.filter((item) => item.id !== project.id));
    const toastId = toasts.add({
      title: 'Project archived',
      description: project.name,
      actionProps: {
        children: 'Undo',
        onClick() {
          setProjects((current) => [...current, project].sort((a, b) => a.id - b.id));
          toasts.close(toastId);
        },
      },
    });
  }

  return (
    <main className={s.Page}>
      <Menubar aria-label="Main">
        <BarMenu label="Project">
          <MenubarMenu.Item onClick={() => setCreating(true)}>New project</MenubarMenu.Item>
          <MenubarMenu.Separator />
          <MenubarMenu.Item
            onClick={() => {
              setProjects(initialProjects);
              setQuery('');
              setStatus('all');
            }}
          >
            Reset demo
          </MenubarMenu.Item>
        </BarMenu>
        <BarMenu label="View">
          {filters.map((filter) => (
            <MenubarMenu.Item key={filter.value} onClick={() => setStatus(filter.value)}>
              {filter.label}
            </MenubarMenu.Item>
          ))}
        </BarMenu>
      </Menubar>

      <header className={s.Header} style={{ marginTop: '1.5rem' }}>
        <h1 className={s.Title}>Projects</h1>
        <Dialog.Root open={creating} onOpenChange={setCreating}>
          <Dialog.Trigger>New project</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop />
            <Dialog.Popup>
              <Dialog.Intro>
                <Dialog.Title>New project</Dialog.Title>
                <Dialog.Description>You can change these details later.</Dialog.Description>
              </Dialog.Intro>
              <Form<{ name: string; owner: string }>
                onFormSubmit={(values) => create(values.name, values.owner)}
              >
                <Field.Root name="name">
                  <Field.Label>Name</Field.Label>
                  <Field.Control required />
                  <Field.Error match="valueMissing">Please name the project</Field.Error>
                </Field.Root>
                <Field.Root name="owner">
                  <Field.Label>Owner</Field.Label>
                  <Field.Control required />
                  <Field.Error match="valueMissing">Please add an owner</Field.Error>
                </Field.Root>
                <Dialog.Actions>
                  <Dialog.Close>Cancel</Dialog.Close>
                  <Button type="submit">Create</Button>
                </Dialog.Actions>
              </Form>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </header>

      <div className={s.RowEnd}>
        <InputLabel>
          Search
          <Input
            ref={searchRef}
            placeholder="Project name"
            value={query}
            onValueChange={(value) => setQuery(value)}
          />
        </InputLabel>
        <SelectField label="Status" items={filters} value={status} onValueChange={setStatus} />
      </div>

      <Table.Container className={s.Block}>
        <Table.Root aria-label="Projects">
          <Table.Header>
            <Table.Row>
              <Table.Head>Name</Table.Head>
              <Table.Head>Owner</Table.Head>
              <Table.Head>Status</Table.Head>
              <Table.Head data-numeric>Progress</Table.Head>
              <Table.Head>Actions</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {visible.map((project) => (
              <Table.Row key={project.id}>
                <Table.RowHead>{project.name}</Table.RowHead>
                <Table.Cell>{project.owner}</Table.Cell>
                <Table.Cell>{statusLabels[project.status]}</Table.Cell>
                <Table.Cell data-numeric>{project.progress}%</Table.Cell>
                <Table.Cell>
                  <Menu.Root>
                    <Menu.Trigger aria-label={`Actions for ${project.name}`}>
                      Actions <CaretDownIcon />
                    </Menu.Trigger>
                    <Menu.Portal>
                      <Menu.Positioner sideOffset={4} align="end">
                        <Menu.Popup>
                          <Menu.Item
                            onClick={() => {
                              setDetailsId(project.id);
                              setDetailsOpen(true);
                            }}
                          >
                            View details
                          </Menu.Item>
                          <Menu.Separator />
                          <Menu.Item onClick={() => archive(project)}>Archive</Menu.Item>
                        </Menu.Popup>
                      </Menu.Positioner>
                    </Menu.Portal>
                  </Menu.Root>
                </Table.Cell>
              </Table.Row>
            ))}
            {visible.length === 0 && (
              <Table.Empty colSpan={5}>
                <div className={s.Row}>
                  {projects.length === 0 ? (
                    <>
                      No projects yet.
                      <Button onClick={() => setCreating(true)}>New project</Button>
                    </>
                  ) : (
                    <>
                      No projects match these filters.
                      <Button onClick={clearFilters}>Clear filters</Button>
                    </>
                  )}
                </div>
              </Table.Empty>
            )}
          </Table.Body>
        </Table.Root>
      </Table.Container>

      <Meter.Root value={projects.length} max={10}>
        <Meter.Label>Projects used</Meter.Label>
        <Meter.Value>{() => `${projects.length} of 10`}</Meter.Value>
        <Meter.Track>
          <Meter.Indicator />
        </Meter.Track>
      </Meter.Root>

      <Drawer.Root swipeDirection="right" open={detailsOpen} onOpenChange={setDetailsOpen}>
        <Drawer.Portal>
          <Drawer.Backdrop />
          <Drawer.Viewport>
            <Drawer.Popup>
              <Drawer.Content>
                <Drawer.Title>{details?.name}</Drawer.Title>
                <Drawer.Description>Owned by {details?.owner}</Drawer.Description>
                <div style={{ marginBottom: '1.5rem' }}>
                  <Progress.Root value={details?.progress ?? 0}>
                    <Progress.Label>Progress</Progress.Label>
                    <Progress.Value />
                    <Progress.Track>
                      <Progress.Indicator />
                    </Progress.Track>
                  </Progress.Root>
                </div>
                <Drawer.Actions>
                  <Drawer.Close>Close</Drawer.Close>
                </Drawer.Actions>
              </Drawer.Content>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    </main>
  );
}

function BarMenu({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <MenubarMenu.Root>
      <MenubarMenu.Trigger>{label}</MenubarMenu.Trigger>
      <MenubarMenu.Portal>
        <MenubarMenu.Positioner sideOffset={4}>
          <MenubarMenu.Popup>{children}</MenubarMenu.Popup>
        </MenubarMenu.Positioner>
      </MenubarMenu.Portal>
    </MenubarMenu.Root>
  );
}
