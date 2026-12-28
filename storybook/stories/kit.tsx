import type { ComponentType } from 'react';
import type { StoryObj } from '@storybook/react-vite';
import { kits } from 'virtual:kits';

let activeKit: string | undefined;

/** Loads an example or demo page, like `examples/select/hero`, built with the chosen kit. */
export async function loadPage(
  page: string,
  { kit, mode }: Record<string, string>,
): Promise<ComponentType> {
  activeKit ??= kit;
  if (kit !== activeKit) {
    // Start from a clean page, so one kit's global styles can't affect another.
    const url = new URL(window.location.href);
    url.searchParams.set('globals', `kit:${kit};mode:${mode}`);
    window.location.replace(url);
    return new Promise(() => {});
  }
  if (!kits[kit]) throw new Error(`There is no "${kit}" kit. Choose one from the toolbar.`);
  return (await kits[kit][page]()).default;
}

/** A story for one page. Pass `source` to show the page's code in the docs. */
export function page(path: string, source?: string): StoryObj {
  return {
    loaders: [async ({ globals }) => ({ Page: await loadPage(path, globals) })],
    render: (_args, { loaded: { Page } }) => <Page />,
    parameters:
      source === undefined
        ? {}
        : {
            docs: {
              source: {
                language: 'tsx',
                transform: (_code: string, { globals }: { globals: { kit: string } }) =>
                  source.replaceAll('@kit/', `@diorama/${globals.kit}/`),
              },
            },
          },
  };
}

/** A story for one component example, like `select/hero`. */
export function example(path: string, source: string): StoryObj {
  return page(`examples/${path}`, source);
}
