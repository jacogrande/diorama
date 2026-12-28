import type { ComponentType } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { kits } from 'virtual:kits';
import { loadPage } from './kit';
import s from './overview.module.css';

interface Example {
  slug: string;
  name: string;
  Page: ComponentType;
}

const pages = Object.keys(Object.values(kits)[0]).filter((page) => page.endsWith('/hero'));

function toName(slug: string) {
  const words = slug.split('-').map((word) => word[0].toUpperCase() + word.slice(1));
  return words.join(' ').replace('Otp', 'OTP');
}

export default {
  title: 'Overview',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export const Overview: StoryObj = {
  name: 'All components',
  loaders: [
    async ({ globals }) => ({
      examples: await Promise.all(
        pages.sort().map(async (page): Promise<Example> => {
          const slug = page.split('/')[1];
          return { slug, name: toName(slug), Page: await loadPage(page, globals) };
        }),
      ),
    }),
  ],
  render: (_args, { loaded, globals }) => (
    <main className={s.Grid}>
      {(loaded.examples as Example[]).map(({ slug, name, Page }) => (
        <section key={slug} className={s.Cell} aria-label={name}>
          <h2 className={s.Name}>
            <a
              href={`./?path=/docs/components-${slug}--docs&globals=kit:${globals.kit};mode:${globals.mode}`}
              target="_top"
            >
              {name}
            </a>
          </h2>
          <div className={s.Example}>
            <Page />
          </div>
        </section>
      ))}
    </main>
  ),
};
