'use client';

import { cn } from 'cn';
import { useEffect, useId, useRef, type ReactNode } from 'react';

import { glideStyles, useGlide } from './motion';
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

function arrange(group: HTMLElement) {
  const options = [...group.querySelectorAll('label')];

  group.removeAttribute('data-wrapped');

  const wraps = options.some(({ offsetTop }) => offsetTop !== options[0]?.offsetTop);

  group.toggleAttribute('data-wrapped', wraps && options.length % 2 === 0);
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  className,
}: SegmentedProps<T>) {
  const group = useId();
  const glide = useGlide();

  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = frame.current!;
    const observer = new ResizeObserver(() => arrange(element));
    const watched = [element, element.parentElement!, ...element.querySelectorAll('label')];

    watched.forEach((each) => observer.observe(each));

    return () => observer.disconnect();
  }, [options.length]);

  return (
    <div
      ref={frame}
      role="radiogroup"
      aria-label={label}
      className={cn(
        'isolate inline-flex max-w-full flex-wrap rounded-(--radius-control) bg-muted p-[3px] data-wrapped:inline-grid data-wrapped:grid-cols-2',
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
              selected ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {selected && (
              <span
                ref={glide}
                aria-hidden
                data-glide
                className={cn(
                  glideStyles,
                  'inset-0 -z-1 rounded-[8px] bg-background ring-1 ring-border',
                )}
              />
            )}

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
