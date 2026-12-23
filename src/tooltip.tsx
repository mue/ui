'use client';

import { Slot, Tooltip as Primitive } from 'radix-ui';
import {
  createContext,
  useContext,
  type ComponentProps,
  type FocusEvent,
  type ReactNode,
} from 'react';

const ProvidedContext = createContext(false);
const NestedContext = createContext(false);

export function TooltipProvider({ children, ...props }: ComponentProps<typeof Primitive.Provider>) {
  return (
    <Primitive.Provider {...props}>
      <ProvidedContext value={true}>{children}</ProvidedContext>
    </Primitive.Provider>
  );
}

const ignoreClickFocus = (event: FocusEvent<HTMLElement>) => {
  if (!event.currentTarget.matches(':focus-visible')) {
    event.preventDefault();
  }
};

function NestedTrigger({ children, ...props }: { children: ReactNode }) {
  return (
    <NestedContext value={true}>
      <Slot.Root {...props}>{children}</Slot.Root>
    </NestedContext>
  );
}

type TooltipProps = {
  label: ReactNode;
  side?: 'top' | 'right' | 'bottom' | 'left';
  children: ReactNode;
};

export function Tooltip({ label, side = 'bottom', children }: TooltipProps) {
  const provided = useContext(ProvidedContext);
  const nested = useContext(NestedContext);

  if (nested) {
    return children;
  }

  const tooltip = (
    <Primitive.Root>
      <Primitive.Trigger asChild onFocus={ignoreClickFocus}>
        <NestedTrigger>{children}</NestedTrigger>
      </Primitive.Trigger>

      <Primitive.Portal>
        <Primitive.Content
          side={side}
          sideOffset={6}
          collisionPadding={8}
          className="z-9999 max-w-[240px] rounded-[8px] bg-popover px-2.5 py-1.5 text-center text-(length:--text-caption) font-medium text-popover-foreground shadow-(--shadow-menu) ring-1 ring-border duration-150 select-none animate-in fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 motion-reduce:animate-none"
        >
          {label}
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );

  return provided ? tooltip : <Primitive.Provider>{tooltip}</Primitive.Provider>;
}
