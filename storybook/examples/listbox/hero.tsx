import { Listbox } from '@kit/listbox';
import { CheckIcon } from '@kit/icons';

const songs = [
  { title: 'Billie Jean', value: 'billie-jean' },
  { title: 'Dancing Queen', value: 'dancing-queen' },
  { title: 'Hotel California', value: 'hotel-california' },
  { title: 'Heroes', value: 'heroes' },
  { title: 'Superstition', value: 'superstition' },
  { title: 'Respect', value: 'respect' },
  { title: 'Blue Monday', value: 'blue-monday' },
  { title: 'Around the World', value: 'around-the-world' },
];

export default function ExampleListbox() {
  return (
    <Listbox.Root defaultValue="billie-jean">
      <Listbox.Panel>
        <Listbox.Header>
          <Listbox.Label>Playlist</Listbox.Label>
        </Listbox.Header>
        <Listbox.List>
          {songs.map((song) => (
            <Listbox.Item key={song.value} value={song.value}>
              <Listbox.ItemIndicator>
                <CheckIcon />
              </Listbox.ItemIndicator>
              <Listbox.ItemText>{song.title}</Listbox.ItemText>
            </Listbox.Item>
          ))}
        </Listbox.List>
      </Listbox.Panel>
    </Listbox.Root>
  );
}
