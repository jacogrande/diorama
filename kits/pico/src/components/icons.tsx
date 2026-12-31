import * as React from 'react';
import type { Icon, IconProps, IconWeight } from '@phosphor-icons/react';
import * as Phosphor from '@phosphor-icons/react/ssr';

/**
 * Sets a Phosphor icon up for the kit: 16px, and a block so it doesn't sit on the text's baseline.
 * The `/ssr` icons are used because they work in server and client components.
 */
function icon(Base: Icon, weight: IconWeight = 'regular') {
  const KitIcon = React.forwardRef<SVGSVGElement, IconProps>((props, ref) => (
    <Base
      size={16}
      weight={weight}
      {...props}
      ref={ref}
      style={{ display: 'block', ...props.style }}
    />
  ));
  KitIcon.displayName = Base.displayName;
  return KitIcon;
}

export const AlignCenterIcon = icon(Phosphor.TextAlignCenterIcon);
export const AlignLeftIcon = icon(Phosphor.TextAlignLeftIcon);
export const AlignRightIcon = icon(Phosphor.TextAlignRightIcon);
export const BoldIcon = icon(Phosphor.TextBIcon);
export const CaretDownIcon = icon(Phosphor.CaretDownIcon);
export const CaretRightIcon = icon(Phosphor.CaretRightIcon);
export const CaretUpDownIcon = icon(Phosphor.CaretUpDownIcon);
export const CaretUpIcon = icon(Phosphor.CaretUpIcon);
// Ticks are drawn as small as 14px, often white on the accent, so they need the thicker line.
export const CheckIcon = icon(Phosphor.CheckIcon, 'bold');
export const EyeIcon = icon(Phosphor.EyeIcon);
export const EyeOffIcon = icon(Phosphor.EyeSlashIcon);
export const HeartFilledIcon = icon(Phosphor.HeartIcon, 'fill');
export const HeartOutlineIcon = icon(Phosphor.HeartIcon);
export const HorizontalRuleIcon = icon(Phosphor.MinusIcon, 'bold');
export const InfoIcon = icon(Phosphor.InfoIcon);
export const ItalicIcon = icon(Phosphor.TextItalicIcon);
export const MinusIcon = icon(Phosphor.MinusIcon);
export const PlusIcon = icon(Phosphor.PlusIcon);
export const UnderlineIcon = icon(Phosphor.TextUnderlineIcon);
export const XIcon = icon(Phosphor.XIcon);

/** The mouse pointer while you drag a number. From the Base UI v1.10.0 docs (MIT, see LICENSE-base-ui). */
export function CursorGrowIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg
      width="26"
      height="14"
      viewBox="0 0 24 14"
      {...props}
      style={{
        display: 'block',
        fill: 'var(--pico-ink)',
        stroke: 'var(--pico-surface)',
        ...props.style,
      }}
    >
      <path d="M19.5 5.5L6.49737 5.51844V2L1 6.9999L6.5 12L6.49737 8.5L19.5 8.5V12L25 6.9999L19.5 2V5.5Z" />
    </svg>
  );
}
