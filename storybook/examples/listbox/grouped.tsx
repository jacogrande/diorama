import { Listbox } from '@kit/listbox';
import { CheckIcon } from '@kit/icons';

interface Member {
  id: string;
  fullName: string;
}

interface Team {
  name: string;
  members: Member[];
}

const teams: Team[] = [
  {
    name: 'Engineering',
    members: [
      { id: 'user-1', fullName: 'Alex Morgan' },
      { id: 'user-2', fullName: 'Sam Taylor' },
      { id: 'user-3', fullName: 'Jamie Wilson' },
    ],
  },
  {
    name: 'Design',
    members: [
      { id: 'user-4', fullName: 'Robin Chen' },
      { id: 'user-5', fullName: 'Casey Brown' },
      { id: 'user-6', fullName: 'Charlie Davis' },
    ],
  },
];

export default function ExampleListboxGrouped() {
  return (
    <Listbox.Root defaultValue="user-2">
      <Listbox.Panel>
        <Listbox.Header>
          <Listbox.Label>Assign to</Listbox.Label>
        </Listbox.Header>
        <Listbox.List>
          {teams.map((team) => (
            <Listbox.Group key={team.name}>
              <Listbox.GroupLabel>{team.name}</Listbox.GroupLabel>
              {team.members.map((member) => (
                <Listbox.Item key={member.id} value={member.id}>
                  <Listbox.ItemIndicator>
                    <CheckIcon />
                  </Listbox.ItemIndicator>
                  <Listbox.ItemText>{member.fullName}</Listbox.ItemText>
                </Listbox.Item>
              ))}
            </Listbox.Group>
          ))}
        </Listbox.List>
      </Listbox.Panel>
    </Listbox.Root>
  );
}
