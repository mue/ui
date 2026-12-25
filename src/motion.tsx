'use client';

import { cn } from 'cn';
import { useCallback, useLayoutEffect, useMemo, useRef } from 'react';

export { glideStyles, nudgeStyles, popStyles } from './motion-styles';

export const prefersLessMotion = () => {
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.body.classList.contains('no-animations')
  );
};

export function crossFade(change: () => void) {
  if (!document.startViewTransition || prefersLessMotion()) {
    change();
    return;
  }

  const { classList } = document.documentElement;

  classList.add('blending');

  const { ready } = document.startViewTransition(change);
  const settle = () => classList.remove('blending');

  ready.then(settle, settle);
}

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

type CarryOptions = { item: string; area?: string; colour?: string; icon?: string };

function chosenCopy(item: HTMLElement, origin: DOMRect, { colour, icon }: CarryOptions) {
  const { x, y, width, height } = item.getBoundingClientRect();
  const copy = document.createElement('div');

  copy.className = item.className;
  copy.append(...[...item.childNodes].map((node) => node.cloneNode(true)));
  copy.querySelector('[data-glide]')?.remove();

  if (icon) {
    copy.querySelector('svg')?.style.setProperty('color', icon);
  }

  Object.assign(copy.style, {
    position: 'absolute',
    left: `${x - origin.x}px`,
    top: `${y - origin.y}px`,
    width: `${width}px`,
    height: `${height}px`,
    background: 'none',
    color: colour ?? 'var(--foreground)',
    transition: 'none',
  });

  return copy;
}

function carry(mark: HTMLElement, options: CarryOptions) {
  const [move] = mark.getAnimations?.() ?? [];
  const chosen = mark.parentElement;
  const area = mark.closest(options.area ?? 'nav');

  if (!move?.effect || !chosen || !area) {
    return;
  }

  const { duration, easing } = move.effect.getTiming();
  const timing = { duration, easing };

  const from = mark.getBoundingClientRect();
  const to = chosen.getBoundingClientRect();
  const icon = chosen.querySelector(':scope > svg');
  const { color } = getComputedStyle(chosen);

  const items = [...area.querySelectorAll<HTMLElement>(options.item)];
  const labels = document.createElement('div');

  labels.style.cssText = 'position: absolute; inset: 0';
  labels.append(...items.map((item) => chosenCopy(item, to, options)));
  mark.append(labels);
  mark.style.zIndex = '1';
  mark.style.overflow = 'hidden';

  labels.animate(
    [
      { transform: `translate(${to.x - from.x}px, ${to.y - from.y}px)` },
      { transform: 'translate(0, 0)' },
    ],
    timing,
  );

  const waiting = [chosen, icon].map((element) => {
    return element?.animate([{ color }, { color }], timing);
  });

  const stop = () => {
    labels.remove();
    mark.style.zIndex = '';
    mark.style.overflow = '';
    waiting.forEach((animation) => animation?.cancel());
  };

  move.addEventListener('finish', stop);

  return stop;
}

export function useCarryingGlide({ item, area, colour, icon }: CarryOptions) {
  const glide = useGlide();

  return useMemo(() => {
    return (mark: HTMLElement | null) => {
      const settle = glide(mark);
      const stop = mark ? carry(mark, { item, area, colour, icon }) : undefined;

      return () => {
        settle?.();
        stop?.();
      };
    };
  }, [glide, item, area, colour, icon]);
}

function offsetIn(area: HTMLElement, target: HTMLElement) {
  let left = 0;
  let top = 0;

  for (
    let element: HTMLElement | null = target;
    element && element !== area && area.contains(element);
    element = element.offsetParent as HTMLElement | null
  ) {
    left += element.offsetLeft;
    top += element.offsetTop;
  }

  return { left, top };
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

    const moveTo = (from: Element) => {
      const target = from.closest<HTMLElement>(item);

      if (!target || !area.contains(target)) {
        hide();
        return;
      }

      const { left, top } = offsetIn(area, target);

      const appears = element.style.opacity !== '1';

      element.style.transitionProperty = appears ? 'opacity' : '';
      element.style.width = `${target.offsetWidth}px`;
      element.style.height = `${target.offsetHeight}px`;
      element.style.transform = `translate(${left}px, ${top}px)`;
      element.style.opacity = '1';
    };

    const show = (event: Event) => {
      if ((event as PointerEvent).pointerType === 'touch') {
        hide();
      } else {
        moveTo(event.target as Element);
      }
    };

    const [start, end] =
      follow === 'focus'
        ? (['focusin', 'focusout'] as const)
        : (['pointerover', 'pointerleave'] as const);

    area.dataset.trail = '';
    area.addEventListener(start, show);
    area.addEventListener(end, hide);

    if (follow === 'focus' && area.contains(document.activeElement)) {
      moveTo(document.activeElement!);
    }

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
