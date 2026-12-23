import { cn } from 'cn';
import type { ComponentProps } from 'react';

export const panelStyles =
  'box-border rounded-(--radius-panel) bg-card text-(length:--text-body) text-card-foreground ring-1 ring-border';

export const panelRowsStyles = 'm-0 flex list-none flex-col divide-y divide-border p-0';

export function Panel({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn(panelStyles, 'p-4', className)} {...props} />;
}

export function PanelRows({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(panelStyles, panelRowsStyles, '[&>*]:px-4 [&>*]:py-3', className)}
      {...props}
    />
  );
}
