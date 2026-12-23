'use client';

import { cn } from 'cn';
import { useId, type ReactNode } from 'react';

import { Tooltip } from './tooltip';

export type SegmentedOption<T extends string = string> = {
  value: T;
  label: ReactNode;
  icon?: ReactNode;
  tooltip?: string;
};

type SegmentedProps<T extends string> = {
  label: string;
  value: T;
  options: SegmentedOption<T>[];
  onChange: (value: T) => void;
  className?: string;
};

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  className,
}: SegmentedProps<T>) {
  const group = useId();

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        'inline-flex max-w-full rounded-(--radius-control) bg-muted p-[3px]',
        className,
      )}
    >
      {options.map((option) => {
        const selected = option.value === value;

        const segment = (
          <label
            key={option.value}
            className={cn(
              'relative box-border flex h-[30px] flex-auto cursor-pointer items-center justify-center gap-1.5 rounded-[8px] px-3 text-(length:--text-label) font-medium whitespace-nowrap transition-colors duration-150 has-focus-visible:ring-2 has-focus-visible:ring-ring [&_svg]:size-3.5 [&_svg]:shrink-0',
              selected
                ? 'bg-background text-foreground ring-1 ring-border'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <input
              type="radio"
              name={group}
              value={option.value}
              checked={selected}
              onChange={() => onChange(option.value)}
              className="absolute inset-0 m-0 size-full cursor-pointer opacity-0"
            />
            {option.icon}
            {option.label}
          </label>
        );

        return option.tooltip ? (
          <Tooltip key={option.value} label={option.tooltip}>
            {segment}
          </Tooltip>
        ) : (
          segment
        );
      })}
    </div>
  );
}
