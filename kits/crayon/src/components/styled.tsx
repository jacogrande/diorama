import * as React from 'react';
import '@fontsource-variable/inter/index.css';
import '@fontsource-variable/newsreader/opsz.css';

// The kit's colours, cuts and timings. The registry only follows `from`, so this can't be a bare import.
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

/** Attaches a default class to a Base UI part or tag. A `className` you pass is added after it. */
export function styled<P extends React.ElementType>(part: P, className: string): Styled<P> {
  return create(part, className, false) as unknown as Styled<P>;
}

/**
 * Like `styled`, but the default class steps aside when you pass `render`, so
 * `<Dialog.Trigger render={<Button />}>` looks like your Button instead of mixing both styles.
 */
export function trigger<P extends React.ElementType>(part: P, className: string): Styled<P> {
  return create(part, className, true) as unknown as Styled<P>;
}
