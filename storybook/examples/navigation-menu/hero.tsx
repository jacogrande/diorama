import { NavigationMenu } from '@kit/navigation-menu';
import { CaretDownIcon } from '@kit/icons';

export default function ExampleNavigationMenu() {
  return (
    <NavigationMenu.Root>
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>
            Overview
            <NavigationMenu.Icon>
              <CaretDownIcon />
            </NavigationMenu.Icon>
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.GridLinkList>
              {overviewLinks.map((item) => (
                <li key={item.href}>
                  <NavigationMenu.LinkCard href={item.href}>
                    <NavigationMenu.LinkTitle>{item.title}</NavigationMenu.LinkTitle>
                    <NavigationMenu.LinkDescription>
                      {item.description}
                    </NavigationMenu.LinkDescription>
                  </NavigationMenu.LinkCard>
                </li>
              ))}
            </NavigationMenu.GridLinkList>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <NavigationMenu.Trigger>
            Handbook
            <NavigationMenu.Icon>
              <CaretDownIcon />
            </NavigationMenu.Icon>
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.FlexLinkList>
              {handbookLinks.map((item) => (
                <li key={item.href}>
                  <NavigationMenu.LinkCard href={item.href}>
                    <NavigationMenu.LinkTitle>{item.title}</NavigationMenu.LinkTitle>
                    <NavigationMenu.LinkDescription>
                      {item.description}
                    </NavigationMenu.LinkDescription>
                  </NavigationMenu.LinkCard>
                </li>
              ))}
            </NavigationMenu.FlexLinkList>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <NavigationMenu.TriggerLink href="https://github.com/mui/base-ui">
            GitHub
          </NavigationMenu.TriggerLink>
        </NavigationMenu.Item>
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner
          sideOffset={10}
          collisionPadding={{ top: 5, bottom: 5, left: 20, right: 20 }}
          collisionAvoidance={{ side: 'none' }}
        >
          <NavigationMenu.Popup>
            <NavigationMenu.Arrow />
            <NavigationMenu.Viewport />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}

const overviewLinks = [
  {
    href: '/react/overview/quick-start',
    title: 'Quick Start',
    description: 'Install and assemble your first component.',
  },
  {
    href: '/react/overview/accessibility',
    title: 'Accessibility',
    description: 'Learn how we build accessible components.',
  },
  {
    href: '/react/overview/releases',
    title: 'Releases',
    description: 'See what’s new in the latest Base UI versions.',
  },
  {
    href: '/react/overview/about',
    title: 'About',
    description: 'Learn more about Base UI and our mission.',
  },
] as const;

const handbookLinks = [
  {
    href: '/react/handbook/styling',
    title: 'Styling',
    description:
      'Base UI components can be styled with plain CSS, Tailwind CSS, CSS-in-JS, or CSS Modules.',
  },
  {
    href: '/react/handbook/animation',
    title: 'Animation',
    description:
      'Base UI components can be animated with CSS transitions, CSS animations, or JavaScript libraries.',
  },
  {
    href: '/react/handbook/composition',
    title: 'Composition',
    description:
      'Base UI components can be replaced and composed with your own existing components.',
  },
] as const;
