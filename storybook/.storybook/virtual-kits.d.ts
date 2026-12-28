declare module 'virtual:kits' {
  import type { ComponentType } from 'react';

  /** Kit name, then page path, to a function that loads the page with that kit. */
  export const kits: Record<string, Record<string, () => Promise<{ default: ComponentType }>>>;
}
