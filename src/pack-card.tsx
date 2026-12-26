'use client';

import { cn } from 'cn';
import {
  useState,
  type ComponentProps,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
} from 'react';

import { panelStyles } from './panel';

export const cardStyles = cn(
  panelStyles,
  'group/card relative overflow-hidden transition-[box-shadow,translate] duration-300 ease-out-expo hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-18px_rgb(0_0_0/45%)] hover:ring-foreground/25 motion-reduce:transition-none motion-reduce:hover:translate-y-0',
);

export const packTitleStyles =
  'm-0 line-clamp-2 cursor-pointer border-0 bg-transparent p-0 text-start text-[15px] leading-snug font-semibold text-inherit no-underline outline-hidden transition-colors duration-150 [font-family:inherit] group-hover/card:text-brand-ink after:absolute after:inset-0 after:rounded-(--radius-panel) after:content-[""] focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset';

export const packActionStyles =
  'relative isolate box-border grid size-7 cursor-pointer place-items-center rounded-full border-0 bg-background/90 p-0 text-[15px] text-foreground transition-[opacity,color] duration-150 before:absolute before:-inset-1.5 before:-z-1 before:rounded-full before:content-[""] hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring';

const initials = (name: string) => {
  const words = name.trim().split(/\s+/).slice(0, 2);

  return words
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase();
};

const field = (colour?: string) => ({
  className: colour
    ? 'bg-[linear-gradient(to_bottom,rgb(255_255_255/8%),rgb(0_0_0/12%))]'
    : 'bg-muted',
  style: colour ? ({ backgroundColor: colour } satisfies CSSProperties) : undefined,
});

export type PackImageProps = Pick<
  ComponentProps<'img'>,
  'alt' | 'className' | 'loading' | 'onError' | 'ref'
> & { src: string };

type PackIconProps = {
  name: string;
  src?: string;
  image?: ComponentType<PackImageProps>;
  className?: string;
};

function PlainImage({ alt, ...props }: PackImageProps) {
  return <img alt={alt} draggable={false} {...props} />;
}

export function PackIcon({ name, src, image: Image = PlainImage, className }: PackIconProps) {
  const [failed, setFailed] = useState<string | null>(null);

  if (src && failed !== src) {
    const fail = () => setFailed(src);

    return (
      <Image
        src={src}
        alt=""
        loading="lazy"
        onError={fail}
        ref={(element) => {
          if (element?.complete && element.naturalWidth === 0) {
            fail();
          }
        }}
        className={cn('shrink-0 object-cover', className)}
      />
    );
  }

  return (
    <span
      aria-hidden
      className={cn(
        'grid shrink-0 place-items-center bg-background font-bold text-foreground',
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}

type PackTileProps = PackIconProps & { colour?: string; dimmed?: boolean };

export function PackTile({ colour, dimmed, className, ...icon }: PackTileProps) {
  const { className: background, style } = field(colour);

  return (
    <span
      aria-hidden
      style={style}
      className={cn(
        'grid size-12 shrink-0 place-items-center overflow-hidden rounded-(--radius-control) text-[12px] transition-[opacity,filter] duration-200',
        background,
        dimmed && 'opacity-50 grayscale',
        className,
      )}
    >
      <PackIcon {...icon} className="size-2/3 rounded-[8px]" />
    </span>
  );
}

type PackCardProps = Omit<ComponentProps<'article'>, 'title'> &
  Omit<PackIconProps, 'className'> & {
    title: ReactNode;
    picture?: ReactNode;
    colour?: string;
    byline?: ReactNode;
    caption?: ReactNode;
    mark?: ReactNode;
    action?: ReactNode;
    footer?: ReactNode;
    dimmed?: boolean;
  };

export function PackCard({
  name,
  src,
  image,
  colour,
  title,
  picture,
  byline,
  caption,
  mark,
  action,
  footer,
  dimmed = false,
  className,
  ...props
}: PackCardProps) {
  const { className: background, style } = field(colour);

  return (
    <article className={cn(cardStyles, 'flex h-full flex-col', className)} {...props}>
      <div
        style={style}
        className={cn(
          'grid aspect-[4/3] shrink-0 place-items-center overflow-hidden transition-[opacity,filter] duration-200',
          background,
          dimmed && 'opacity-50 grayscale',
        )}
      >
        {picture ?? (
          <PackIcon
            name={name}
            src={src}
            image={image}
            className="size-16 rounded-[16px] text-[20px] shadow-[0_10px_28px_-10px_rgb(0_0_0/50%)] transition-transform duration-500 ease-out-expo group-hover/card:scale-105 motion-reduce:transition-none sm:size-18"
          />
        )}
      </div>

      {mark && <div className="absolute start-2.5 top-2.5 z-1">{mark}</div>}
      {action && <div className="absolute end-2.5 top-2.5 z-1">{action}</div>}

      <div className={cn('flex flex-1 flex-col p-4', dimmed && 'text-muted-foreground')}>
        {title}

        {byline && (
          <p className="m-0 mt-1 truncate text-(length:--text-label) text-muted-foreground">
            {byline}
          </p>
        )}

        {caption && (
          <p className="m-0 mt-auto truncate pt-3 text-(length:--text-caption) text-muted-foreground tabular-nums">
            {caption}
          </p>
        )}
      </div>

      {footer && (
        <div className="relative z-1 flex items-center gap-1 border-0 border-t border-solid border-border py-2 ps-4 pe-2">
          {footer}
        </div>
      )}
    </article>
  );
}
