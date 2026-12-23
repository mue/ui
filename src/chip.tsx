import { cn } from 'cn';
import type { ComponentProps } from 'react';

export const chipStyles = (selected = false) => {
  return cn(
    'box-border inline-flex h-(--size-control-sm) shrink-0 cursor-pointer items-center gap-1.5 rounded-full border-0 px-3.5 text-(length:--text-body) font-medium whitespace-nowrap outline-hidden transition-colors duration-150 [font-family:inherit] no-underline ring-1 focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-3.5 [&_svg]:shrink-0',
    selected
      ? 'bg-foreground text-background ring-foreground'
      : 'bg-transparent text-muted-foreground ring-border not-disabled:hover:text-foreground not-disabled:hover:ring-muted-foreground',
  );
};

type ChipProps = ComponentProps<'button'> & { selected?: boolean };

export function Chip({ selected = false, className, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(chipStyles(selected), className)}
      {...props}
    />
  );
}
