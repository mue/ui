'use client';

import { cn } from 'cn';
import type { ComponentProps } from 'react';

import { useField } from './field';

export const inputStyles =
  'box-border h-(--size-control) min-w-0 rounded-(--radius-control) border-0 bg-muted px-3 text-(length:--text-body) text-foreground ring-1 ring-transparent outline-hidden transition-shadow duration-150 [font-family:inherit] placeholder:text-muted-foreground hover:ring-border focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:text-[16px] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-destructive';

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input {...useField()} className={cn(inputStyles, 'w-full', className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      {...useField()}
      className={cn(inputStyles, 'h-auto min-h-20 w-full resize-y py-2 leading-normal', className)}
      {...props}
    />
  );
}
