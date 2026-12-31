import * as React from 'react';
import '@fontsource-variable/ibm-plex-sans/index.css';
import '@fontsource/ibm-plex-mono/500.css';

// The kit's values and shared surfaces. The registry only follows `from`, so this can't be a bare import.
export { default as theme } from './theme.module.css';

type ClassName = string | ((state: any) => string | undefined) | undefined;

/** The part itself for components (generics intact), or a component for a plain tag like 'div'. */
type Styled<P> = P extends keyof React.JSX.IntrinsicElements
  ? React.ComponentType<React.ComponentPropsWithRef<P>>
  : P;

function join(base: string, className: ClassName): ClassName {
  if (typeof className === 'function') {
    return (state: unknown) => [base, className(state)].filter(Boolean).join(' ');
  }
  return className ? `${base} ${className}` : base;
}

function create(part: React.ElementType, base: string, yieldsToRender: boolean) {
  const Part = part as React.ElementType;
  const Component = React.forwardRef<unknown, { className?: ClassName; render?: unknown }>(
    (props, ref) => {
      const skip = yieldsToRender && props.render !== undefined;
      return (
        <Part
          {...props}
          ref={ref}
          className={skip ? props.className : join(base, props.className)}
        />
      );
    },
  );
  Component.displayName =
    typeof part === 'string' ? part : ((part as { displayName?: string }).displayName ?? 'Styled');
  return Component;
}

/** Attaches default classes to a Base UI part or tag. A `className` you pass is added after them. */
export function styled<P extends React.ElementType>(part: P, ...classes: string[]): Styled<P> {
  return create(part, classes.join(' '), false) as unknown as Styled<P>;
}

/**
 * Like `styled`, but the default classes step aside when you pass `render`, so
 * `<Dialog.Trigger render={<Button />}>` looks like your Button instead of mixing both styles.
 */
export function trigger<P extends React.ElementType>(part: P, ...classes: string[]): Styled<P> {
  return create(part, classes.join(' '), true) as unknown as Styled<P>;
}
