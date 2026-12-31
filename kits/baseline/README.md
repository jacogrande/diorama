# Baseline kit

All Base UI components with the styles from Base UI's own docs examples (v1.10.0), unmodified, and a
table.
Start here when you make a new kit.

```tsx
import { Dialog } from '@diorama/baseline';

<Dialog.Root>
  <Dialog.Trigger>Open</Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Backdrop />
    <Dialog.Popup>…</Dialog.Popup>
  </Dialog.Portal>
</Dialog.Root>;
```

- **Same API as Base UI.** Every part takes the same props, so the
  [Base UI docs](https://base-ui.com) apply. A `className` you pass is added to the stock one.
- **Extra parts.** Stock layout elements such as `Dialog.Actions` and `Select.Field` are included.
  They are marked in each component file.
- **`Table`.** Base UI has none, so this one is ours, in the look of the stock examples. Every kit has
  the same parts.
- **`render` on triggers.** `<Dialog.Trigger render={<Button />}>` uses only the Button's styles.
- **Dark mode** follows the operating system in your app, as in the stock styles. In Storybook, use
  the toolbar button.
- **Preview components.** Base UI ships Listbox and Password Field as previews, so their APIs may
  change.
- **Linter rules.** `oxlint.json` installs with the kit, and other kits can build on it. See
  [Linter rules](../../README.md#linter-rules).

The components are in `src/components`, with one `.tsx` and one `.module.css` each. The examples and
demo pages are in the shared [`storybook`](../../storybook) folder.
