'use client';

import { cn } from 'cn';
import { CheckIcon, ChevronDownIcon } from 'lucide-react';
import { Select as Primitive } from 'radix-ui';

import { useField } from './field';
import { inputStyles } from './input';
import { menuCheck, menuItem, menuList, menuNote, menuSurface } from './menu-styles';
import { Trail } from './motion';

export type SelectOption<T extends string = string> = {
  value: T;
  label: string;
  disabled?: boolean;
  note?: string;
};

type SelectProps<T extends string> = {
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
};

export function Select<T extends string>({
  value,
  options,
  onChange,
  label,
  placeholder,
  disabled,
  className,
}: SelectProps<T>) {
  const index = options.findIndex((option) => option.value === value);

  return (
    <Primitive.Root
      value={index === -1 ? '' : String(index)}
      onValueChange={(next) => {
        const option = options[Number(next)];

        if (next !== '' && option) {
          onChange(option.value);
        }
      }}
      disabled={disabled}
    >
      <Primitive.Trigger
        {...useField()}
        aria-label={label}
        className={cn(
          inputStyles,
          'group/select flex cursor-pointer items-center justify-between gap-2 pe-2.5 text-start data-[state=open]:ring-border',
          className,
        )}
      >
        <span className="flex-1 truncate">
          {options[index]?.label ?? <span className="text-muted-foreground">{placeholder}</span>}
        </span>

        <ChevronDownIcon
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground transition-[rotate] duration-200 ease-out-expo group-data-[state=open]/select:rotate-180 motion-reduce:transition-none"
        />
      </Primitive.Trigger>

      <Primitive.Portal>
        <Primitive.Content
          position="popper"
          align="end"
          sideOffset={4}
          className={cn(
            menuSurface,
            'max-w-[min(360px,90vw)] min-w-(--radix-select-trigger-width)',
          )}
        >
          <Primitive.Viewport className={cn(menuList, 'relative isolate')}>
            <Trail follow="focus" item='[role="option"]' />

            {options.map((option, position) => (
              <Primitive.Item
                key={option.value}
                value={String(position)}
                textValue={option.label}
                disabled={option.disabled}
                className={menuItem}
              >
                <span className="min-w-0 flex-1 truncate">
                  <Primitive.ItemText>{option.label}</Primitive.ItemText>
                </span>

                {option.note && <span className={menuNote}>{option.note}</span>}

                <CheckIcon
                  aria-hidden
                  className={cn(menuCheck, option.value !== value && 'invisible')}
                />
              </Primitive.Item>
            ))}
          </Primitive.Viewport>
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
