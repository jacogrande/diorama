import { Tabs } from '@kit/tabs';

export default function ExampleTabs() {
  return (
    <Tabs.Root defaultValue="overview">
      <Tabs.List>
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="projects">Projects</Tabs.Tab>
        <Tabs.Tab value="account">Account</Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.PanelViewport>
        <Tabs.Panel value="overview">
          <Tabs.Paragraph>Workspace stats and activity.</Tabs.Paragraph>
        </Tabs.Panel>
        <Tabs.Panel value="projects">
          <Tabs.Paragraph>Milestones and deadlines.</Tabs.Paragraph>
        </Tabs.Panel>
        <Tabs.Panel value="account">
          <Tabs.Paragraph>Profile and preferences.</Tabs.Paragraph>
        </Tabs.Panel>
      </Tabs.PanelViewport>
    </Tabs.Root>
  );
}
