import { Accordion } from '@kit/accordion';

export default function ExampleAccordion() {
  return (
    <Accordion.Root multiple>
      <Accordion.Item>
        <Accordion.Header>
          <Accordion.Trigger>
            What is Base UI?
            <Accordion.Icon />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>
          <Accordion.Content>
            Base UI is a library of high-quality unstyled React components for design systems and
            web apps.
          </Accordion.Content>
        </Accordion.Panel>
      </Accordion.Item>

      <Accordion.Item>
        <Accordion.Header>
          <Accordion.Trigger>
            How do I get started?
            <Accordion.Icon />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>
          <Accordion.Content>
            Head to the “Quick start” guide in the docs. If you’ve used unstyled libraries before,
            you’ll feel at home.
          </Accordion.Content>
        </Accordion.Panel>
      </Accordion.Item>

      <Accordion.Item>
        <Accordion.Header>
          <Accordion.Trigger>
            Can I use it for my project?
            <Accordion.Icon />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>
          <Accordion.Content>Of course! Base UI is free and open source.</Accordion.Content>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  );
}
