'use client';

import { cn } from 'cn';
import { useCallback, useLayoutEffect, useRef } from 'react';

const GLIDE = 'duration-300 ease-out-expo motion-reduce:transition-none';

export const glideStyles = cn('pointer-events-none absolute transition-transform', GLIDE);

export const popStyles =
  'animate-in duration-200 ease-out fade-in zoom-in-50 motion-reduce:animate-none';

const milliseconds = (time: string) => parseFloat(time) * (time.endsWith('ms') ? 1 : 1000);

function timingOf(element: HTMLElement) {
  const { transitionProperty, transitionDuration, transitionTimingFunction } =
    getComputedStyle(element);

  const still = transitionProperty === 'none';

  return {
    duration: still ? 0 : milliseconds(transitionDuration) || 0,
    easing: transitionTimingFunction || 'ease-out',
  };
}

export function useGlide() {
  const last = useRef<DOMRect | null>(null);

  return useCallback((element: HTMLElement | null) => {
    if (!element) {
      return;
    }

    const from = last.current;
    const to = element.getBoundingClientRect();
    const timing = timingOf(element);
    const moved = from && (from.x !== to.x || from.y !== to.y);

    if (from?.width && moved && timing.duration) {
      element.animate?.(
        [
          {
            width: `${from.width}px`,
            height: `${from.height}px`,
            transform: `translate(${from.x - to.x}px, ${from.y - to.y}px)`,
          },
          { width: `${to.width}px`, height: `${to.height}px`, transform: 'none' },
        ],
        timing,
      );
    }

    return () => {
      last.current = element.getBoundingClientRect();
    };
  }, []);
}

type TrailProps = { item: string; follow?: 'pointer' | 'focus'; className?: string };

export function Trail({ item, follow = 'pointer', className }: TrailProps) {
  const mark = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const element = mark.current;
    const area = element?.parentElement;

    if (!element || !area) {
      return;
    }

    const hide = () => {
      element.style.opacity = '0';
    };

    const show = (event: Event) => {
      const target = (event.target as Element).closest<HTMLElement>(item);
      const touched = (event as PointerEvent).pointerType === 'touch';

      if (!target || !area.contains(target) || touched) {
        hide();
        return;
      }

      const appears = element.style.opacity !== '1';

      element.style.transitionProperty = appears ? 'opacity' : '';
      element.style.width = `${target.offsetWidth}px`;
      element.style.height = `${target.offsetHeight}px`;
      element.style.transform = `translate(${target.offsetLeft}px, ${target.offsetTop}px)`;
      element.style.opacity = '1';
    };

    const [start, end] =
      follow === 'focus'
        ? (['focusin', 'focusout'] as const)
        : (['pointerover', 'pointerleave'] as const);

    area.dataset.trail = '';
    area.addEventListener(start, show);
    area.addEventListener(end, hide);

    return () => {
      delete area.dataset.trail;
      area.removeEventListener(start, show);
      area.removeEventListener(end, hide);
    };
  }, [item, follow]);

  return (
    <span
      ref={mark}
      aria-hidden
      data-glide
      style={{ opacity: 0 }}
      className={cn(
        'pointer-events-none absolute top-0 left-0 -z-1 rounded-[8px] bg-secondary transition-[transform,width,height,opacity] duration-200 ease-out-expo motion-reduce:transition-none',
        className,
      )}
    />
  );
}
