import { Tag } from '@kit/tag';

export default function ExampleTag() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--pico-space-4)' }}>
      <Tag>Draft</Tag>
      <Tag data-tone="ok">Ready</Tag>
      <Tag data-tone="warn">Needs a file</Tag>
      <Tag data-tone="bad">Refused</Tag>
      <Tag data-tone="official">Published</Tag>
    </div>
  );
}
