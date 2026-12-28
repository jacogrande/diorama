import { Collapsible } from '@kit/collapsible';

export default function ExampleCollapsible() {
  return (
    <Collapsible.Root>
      <Collapsible.Trigger>
        Recovery keys
        <Collapsible.Icon />
      </Collapsible.Trigger>
      <Collapsible.Panel>
        <Collapsible.Content>
          <div>alien-bean-pasta</div>
          <div>wild-irish-burrito</div>
          <div>horse-battery-staple</div>
        </Collapsible.Content>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}
