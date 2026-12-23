'use client';

import { cn } from 'cn';
import { Tabs as Primitive } from 'radix-ui';
import type { ComponentProps, ReactNode } from 'react';

export const tabStyles =
  'relative box-border flex h-11 shrink-0 cursor-pointer items-center gap-2 border-0 bg-transparent px-3 text-(length:--text-body) font-medium whitespace-nowrap no-underline outline-hidden transition-colors duration-150 [font-family:inherit] after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:bg-brand after:transition-transform after:duration-300 after:ease-out-expo after:content-[""] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset motion-reduce:after:transition-none';

export const tabStateStyles = (active: boolean) => {
  return active
    ? 'text-foreground after:scale-x-100'
    : 'text-muted-foreground after:scale-x-0 hover:text-foreground';
};

export type Tab<T extends string = string> = { value: T; label: ReactNode; count?: number };

type TabsProps<T extends string> = {
  label: string;
  value: T;
  tabs: Tab<T>[];
  onChange: (value: T) => void;
  className?: string;
  children?: ReactNode;
};

export function Tabs<T extends string>({
  label,
  value,
  tabs,
  onChange,
  className,
  children,
}: TabsProps<T>) {
  return (
    <Primitive.Root value={value} onValueChange={(next) => onChange(next as T)}>
      <Primitive.List
        aria-label={label}
        className={cn(
          'flex overflow-x-auto border-0 border-b border-solid border-border [scrollbar-width:none]',
          className,
        )}
      >
        {tabs.map((tab) => (
          <Primitive.Trigger
            key={tab.value}
            value={tab.value}
            className={cn(tabStyles, tabStateStyles(tab.value === value))}
          >
            {tab.label}
            {tab.count !== undefined && <TabCount>{tab.count}</TabCount>}
          </Primitive.Trigger>
        ))}
      </Primitive.List>

      {children}
    </Primitive.Root>
  );
}

export function TabCount({ children }: { children: ReactNode }) {
  return (
    <span className="box-border grid h-5 min-w-5 place-items-center rounded-full bg-secondary px-1.5 text-(length:--text-caption) font-semibold tabular-nums">
      {children}
    </span>
  );
}

export function TabPanel({ className, ...props }: ComponentProps<typeof Primitive.Content>) {
  return <Primitive.Content className={cn('outline-hidden', className)} {...props} />;
}
