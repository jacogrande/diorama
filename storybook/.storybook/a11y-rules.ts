/** What each jsx-a11y rule reports. Oxlint has these only on its website. */
export const a11yRules: Record<string, string> = {
  'alt-text': 'An image, area or image input with no `alt`.',
  'anchor-has-content': 'A link with nothing for a screen reader to read.',
  'anchor-is-valid': 'A link with a missing or placeholder `href`, such as `#`.',
  'aria-activedescendant-has-tabindex':
    'An element with `aria-activedescendant` that can’t be focused.',
  'aria-props': 'An `aria-*` attribute that doesn’t exist.',
  'aria-proptypes': 'An `aria-*` attribute with a value it doesn’t accept.',
  'aria-role': 'A `role` that doesn’t exist or is abstract.',
  'aria-unsupported-elements':
    'ARIA on an element that doesn’t support it, such as `meta` or `script`.',
  'autocomplete-valid': 'An `autocomplete` value that isn’t valid for its input.',
  'click-events-have-key-events': 'A click handler with no keyboard equivalent.',
  'control-has-associated-label': 'A control with no text label.',
  'heading-has-content': 'An empty heading.',
  'html-has-lang': 'An `html` element with no `lang`.',
  'iframe-has-title': 'An `iframe` with no `title`.',
  'img-redundant-alt': '`alt` text that says “image”, “photo” or “picture”.',
  'interactive-supports-focus':
    'An element with an interactive role and handlers that can’t be focused.',
  'label-has-associated-control': 'A `label` with no text or no control.',
  lang: 'A `lang` that isn’t a real language code.',
  'media-has-caption': 'Audio or video with no captions track.',
  'mouse-events-have-key-events':
    '`onMouseOver` without `onFocus`, or `onMouseOut` without `onBlur`.',
  'no-access-key': 'An `accessKey`, which can clash with screen reader shortcuts.',
  'no-aria-hidden-on-focusable': '`aria-hidden` on an element that can be focused.',
  'no-autofocus': 'Use of `autoFocus`.',
  'no-distracting-elements': 'A `marquee` or `blink` element.',
  'no-interactive-element-to-noninteractive-role':
    'A control given a role that isn’t interactive, such as a button with `role="img"`.',
  'no-noninteractive-element-interactions':
    'Mouse or keyboard handlers on content such as a list item or heading.',
  'no-noninteractive-element-to-interactive-role':
    'Content given an interactive role, such as a heading with `role="button"`.',
  'no-noninteractive-tabindex': 'A `tabIndex` on an element that isn’t interactive.',
  'no-redundant-roles': 'A `role` the element already has, such as a button with `role="button"`.',
  'no-static-element-interactions': 'Handlers on a `div` or `span` with no `role`.',
  'prefer-tag-over-role': 'A `role` where an HTML element does the same job.',
  'role-has-required-aria-props': 'A `role` without the ARIA attributes it needs.',
  'role-supports-aria-props': 'An `aria-*` attribute the element’s role doesn’t support.',
  scope: 'A `scope` on anything but a `th`.',
  'tabindex-no-positive': 'A `tabIndex` above zero, which changes the tab order.',
};
