'use client';

import { cn } from 'cn';
import { DropdownMenu } from 'radix-ui';
import type { ReactNode } from 'react';

import { menuItem, menuList, menuSurface } from './menu-styles';
import { Trail } from './motion';

type MenuEntry = {
  label: string;
  icon?: ReactNode;
  destructive?: boolean;
  disabled?: boolean;
};

export type MenuItem =
  | (MenuEntry & { onSelect: (event: Event) => void; href?: never })
  | (MenuEntry & { href: string; target?: string; onSelect?: (event: Event) => void })
  | 'separator';

type MenuProps = {
  trigger: ReactNode;
  items: MenuItem[];
  align?: 'start' | 'center' | 'end';
};

export function Menu({ trigger, items, align = 'end' }: MenuProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align={align}
          sideOffset={4}
          className={cn(menuSurface, menuList, 'relative isolate min-w-40')}
        >
          <Trail follow="focus" item='[role="menuitem"]' />

          {items.map((item, index) => {
            if (item === 'separator') {
              return (
                <DropdownMenu.Separator
                  key={`separator-${index}`}
                  className="mx-1.5 my-1 h-px bg-border"
                />
              );
            }

            const content = (
              <>
                {item.icon}
                {item.label}
              </>
            );

            return (
              <DropdownMenu.Item
                key={item.label}
                asChild={item.href !== undefined}
                onSelect={item.onSelect}
                disabled={item.disabled}
                className={cn(
                  menuItem,
                  'no-underline [&_svg]:size-4 [&_svg]:shrink-0',
                  item.destructive
                    ? 'text-destructive'
                    : 'text-popover-foreground [&_svg]:text-muted-foreground',
                )}
              >
                {item.href === undefined ? (
                  content
                ) : (
                  <a
                    href={item.href}
                    target={item.target}
                    rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
                  >
                    {content}
                  </a>
                )}
              </DropdownMenu.Item>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
