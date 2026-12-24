export const menuSurface =
  'z-9999 box-border overflow-hidden rounded-(--radius-panel) bg-popover text-(length:--text-body) text-popover-foreground shadow-(--shadow-menu) ring-1 ring-border outline-hidden duration-150 ease-out data-[side=bottom]:slide-in-from-top-1 data-[side=top]:slide-in-from-bottom-1 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none';

export const menuList = 'max-h-[260px] overflow-x-hidden overflow-y-auto p-1';

export const menuItem =
  'box-border flex min-h-9 cursor-pointer items-center gap-3 rounded-[8px] px-2.5 py-1.5 outline-hidden select-none not-data-[disabled=false]:data-disabled:cursor-not-allowed not-data-[disabled=false]:data-disabled:opacity-50 data-highlighted:bg-secondary in-data-trail:data-highlighted:bg-transparent data-[selected=true]:bg-secondary';

export const menuNote = 'ms-auto shrink-0 ps-3 text-(length:--text-caption) text-muted-foreground';

export const menuCheck = 'size-4 shrink-0 text-brand-ink';
