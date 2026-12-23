import { cn } from 'cn';
import { Slot } from 'radix-ui';
import type { ComponentProps } from 'react';

import { Tooltip } from './tooltip';

const base =
  'box-border inline-flex shrink-0 cursor-pointer items-center justify-center border-0 whitespace-nowrap no-underline transition-[background-color,color,box-shadow,filter,scale] duration-150 outline-hidden [font-family:inherit] focus-visible:ring-2 focus-visible:ring-ring not-disabled:not-aria-disabled:active:scale-98 disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0';

const variants = {
  primary:
    'bg-primary font-semibold ring-offset-background focus-visible:ring-offset-2 text-primary-foreground not-disabled:not-aria-disabled:hover:brightness-90',
  secondary:
    'bg-card font-medium text-foreground ring-1 ring-border not-disabled:not-aria-disabled:hover:bg-secondary',
  ghost:
    'bg-transparent font-medium text-muted-foreground not-disabled:not-aria-disabled:hover:bg-secondary not-disabled:not-aria-disabled:hover:text-foreground',
  destructive:
    'bg-destructive font-semibold ring-offset-background focus-visible:ring-offset-2 text-destructive-foreground not-disabled:not-aria-disabled:hover:brightness-90',
};

const sizes = {
  sm: 'h-(--size-control-sm) gap-1.5 rounded-[8px] px-3 text-(length:--text-label) [&_svg]:size-3.5',
  md: 'h-(--size-control) gap-2 rounded-(--radius-control) px-3.5 text-(length:--text-body) [&_svg]:size-4',
  lg: 'h-(--size-control-lg) gap-2 rounded-(--radius-control) px-5 text-[16px] [&_svg]:size-[18px]',
};

const squares = {
  sm: 'w-(--size-control-sm) px-0 [&_svg]:size-4',
  md: 'w-(--size-control) px-0',
  lg: 'w-(--size-control-lg) px-0',
};

export type ButtonStyle = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export const buttonStyles = ({ variant = 'secondary', size = 'md' }: ButtonStyle = {}) => {
  return cn(base, variants[variant], sizes[size]);
};

export const iconButtonStyles = ({ variant = 'secondary', size = 'md' }: ButtonStyle = {}) => {
  return cn(buttonStyles({ variant, size }), squares[size]);
};

type ButtonProps = ComponentProps<'button'> & ButtonStyle & { asChild?: boolean };

export function Button({ variant, size, asChild, className, ...props }: ButtonProps) {
  const Component = asChild ? Slot.Root : 'button';

  return (
    <Component
      {...(asChild ? {} : { type: 'button' as const })}
      className={cn(buttonStyles({ variant, size }), className)}
      {...props}
    />
  );
}

type IconButtonProps = Omit<ButtonProps, 'aria-label'> & {
  label: string;
  tooltip?: boolean;
  side?: ComponentProps<typeof Tooltip>['side'];
};

const inert = { onClick: undefined, onPointerDown: undefined, onKeyDown: undefined };

export function IconButton({
  variant,
  size = 'md',
  asChild,
  label,
  tooltip = true,
  side,
  disabled,
  className,
  ...props
}: IconButtonProps) {
  const button = (
    <Button
      asChild={asChild}
      variant={variant}
      size={size}
      aria-label={label}
      className={cn(squares[size], className)}
      {...props}
      {...(disabled && { ...inert, type: 'button', 'aria-disabled': true })}
    />
  );

  return tooltip ? (
    <Tooltip label={label} side={side}>
      {button}
    </Tooltip>
  ) : (
    button
  );
}
