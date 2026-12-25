import { cn } from 'cn';

const GLIDE = 'duration-300 ease-out-expo motion-reduce:transition-none';

export const glideStyles = cn('pointer-events-none absolute transition-transform', GLIDE);

export const popStyles =
  'animate-in duration-200 ease-out fade-in zoom-in-50 motion-reduce:animate-none';

const nudge =
  'transition-[color,translate] duration-200 ease-out-expo motion-reduce:transition-none';

export const nudgeStyles = {
  forward: `${nudge} pointer-fine:motion-safe:in-[:is(a,button):hover]:translate-x-0.5`,
  back: `${nudge} pointer-fine:motion-safe:in-[:is(a,button):hover]:-translate-x-0.5`,
  out: `${nudge} pointer-fine:motion-safe:in-[:is(a,button):hover]:translate-x-0.5 pointer-fine:motion-safe:in-[:is(a,button):hover]:-translate-y-0.5`,
};
