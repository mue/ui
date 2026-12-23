'use client';

import { createContext, useContext, useId, type ReactNode } from 'react';

type FieldState = { id: string; describedBy?: string; invalid: boolean };

const FieldContext = createContext<FieldState | null>(null);

export function useField() {
  const field = useContext(FieldContext);

  return field
    ? {
        id: field.id,
        'aria-describedby': field.describedBy,
        'aria-invalid': field.invalid || undefined,
      }
    : {};
}

type FieldProps = {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
};

export function Field({ label, hint, error, children }: FieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  const message = error || hint;

  return (
    <FieldContext
      value={{ id, describedBy: message ? messageId : undefined, invalid: Boolean(error) }}
    >
      <div className="flex min-w-0 flex-col gap-1.5">
        <label
          htmlFor={id}
          className="text-(length:--text-label) font-medium text-muted-foreground"
        >
          {label}
        </label>

        {children}

        {message && (
          <span
            id={messageId}
            role={error ? 'alert' : undefined}
            className={
              error
                ? 'text-(length:--text-label) text-destructive'
                : 'text-(length:--text-caption) text-muted-foreground'
            }
          >
            {message}
          </span>
        )}
      </div>
    </FieldContext>
  );
}
