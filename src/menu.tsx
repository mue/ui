'use client';

import { cn } from 'cn';
import { DropdownMenu } from 'radix-ui';
import type { ReactNode } from 'react';

import { menuItem, menuList, menuSurface } from './menu-styles';

export type MenuItem = {
  label: string;
  icon?: ReactNode;
  onSelect: () => void;
  destructive?: boolean;
  disabled?: boolean;
};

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
          className={cn(menuSurface, menuList, 'min-w-40')}
        >
          {items.map(({ label, icon, onSelect, destructive, disabled }) => (
            <DropdownMenu.Item
              key={label}
              onSelect={onSelect}
              disabled={disabled}
              className={cn(
                menuItem,
                '[&_svg]:size-4 [&_svg]:shrink-0',
                destructive ? 'text-destructive' : '[&_svg]:text-muted-foreground',
              )}
            >
              {icon}
              {label}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
