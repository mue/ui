import { cn } from 'cn';
import type { ComponentProps } from 'react';

export function Skeleton({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      aria-hidden
      className={cn(
        'animate-pulse rounded-[8px] bg-foreground/8 motion-reduce:animate-none',
        className,
      )}
      {...props}
    />
  );
}
