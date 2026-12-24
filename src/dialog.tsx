'use client';

import { cn } from 'cn';
import { XIcon } from 'lucide-react';
import { Dialog as Primitive } from 'radix-ui';
import { useRef, type ComponentProps, type ReactNode } from 'react';

import { IconButton } from './button';

const motion =
  'duration-200 ease-out data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none';

type DialogFrameProps = ComponentProps<typeof Primitive.Content> & {
  open: boolean;
  onClose: () => void;
  dismissible?: boolean;
  overlayClassName?: string;
};

export function DialogFrame({
  open,
  onClose,
  dismissible = true,
  overlayClassName,
  className,
  children,
  ...props
}: DialogFrameProps) {
  const opener = useRef<Element | null>(null);

  return (
    <Primitive.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Primitive.Portal>
        <Primitive.Overlay
          className={cn(
            'fixed inset-0 z-100 grid place-items-center bg-black/50',
            motion,
            overlayClassName,
          )}
        >
          <Primitive.Content
            onOpenAutoFocus={(event) => {
              opener.current = document.activeElement;
              event.preventDefault();
              (event.currentTarget as HTMLElement).focus();
            }}
            onCloseAutoFocus={(event) => {
              event.preventDefault();

              if (opener.current instanceof HTMLElement) {
                opener.current.focus();
              }
            }}
            onInteractOutside={(event) => !dismissible && event.preventDefault()}
            className={cn(
              'box-border rounded-(--radius-panel) text-(length:--text-body) text-foreground shadow-(--shadow-dialog) ring-1 ring-border outline-hidden data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
              motion,
              className,
            )}
            {...props}
          >
            {children}
          </Primitive.Content>
        </Primitive.Overlay>
      </Primitive.Portal>
    </Primitive.Root>
  );
}

export const DialogTitle = Primitive.Title;

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  description?: ReactNode;
  footer?: ReactNode;
  className?: string;
  children?: ReactNode;
};

export function Dialog({
  open,
  onClose,
  title,
  closeLabel,
  description,
  footer,
  className,
  children,
}: DialogProps) {
  return (
    <DialogFrame
      open={open}
      onClose={onClose}
      overlayClassName="overflow-y-auto p-4"
      className={cn('flex w-full max-w-[400px] flex-col gap-4 bg-background p-5', className)}
      {...(description ? {} : { 'aria-describedby': undefined })}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <DialogTitle className="m-0 text-[18px] leading-8 font-semibold">{title}</DialogTitle>

          {description && (
            <Primitive.Description className="m-0 text-(length:--text-body) text-muted-foreground">
              {description}
            </Primitive.Description>
          )}
        </div>

        <Primitive.Close asChild>
          <IconButton variant="ghost" size="sm" label={closeLabel}>
            <XIcon aria-hidden />
          </IconButton>
        </Primitive.Close>
      </div>

      {children}
      {footer && <div className="flex flex-wrap justify-end gap-2">{footer}</div>}
    </DialogFrame>
  );
}
