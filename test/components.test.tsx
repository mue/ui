import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { Button, buttonStyles, IconButton } from '../src/button';
import { Chip, chipStyles } from '../src/chip';
import { Dialog, DialogFrame, DialogTitle } from '../src/dialog';
import { Field } from '../src/field';
import { Input } from '../src/input';
import { Menu } from '../src/menu';
import { crossFade, Trail } from '../src/motion';
import { PackCard, PackIcon, packTitleStyles } from '../src/pack-card';
import { Segmented } from '../src/segmented';
import { Select } from '../src/select';
import { TabPanel, Tabs } from '../src/tabs';
import { Tooltip, TooltipProvider } from '../src/tooltip';

const sizes = [
  { value: 's', label: 'Small' },
  { value: 'l', label: 'Large' },
];

describe('buttons', () => {
  it('is a plain button unless it wraps a link', () => {
    render(
      <>
        <Button>Save</Button>
        <Button asChild>
          <a href="/docs">Docs</a>
        </Button>
      </>,
    );

    expect(screen.getByRole('button', { name: 'Save' }).getAttribute('type')).toBe('button');
    expect(screen.getByRole('link', { name: 'Docs' }).hasAttribute('type')).toBe(false);
  });

  it('names an icon button from its label', () => {
    render(<IconButton label="Remove">x</IconButton>);
    expect(screen.getByRole('button', { name: 'Remove' })).toBeTruthy();
  });

  it('shows the label of an icon button as a tooltip, without a provider and only once', async () => {
    render(
      <Tooltip label="Remove it">
        <IconButton label="Remove">x</IconButton>
      </Tooltip>,
    );

    await userEvent.tab();
    expect((await screen.findByRole('tooltip')).textContent).toBe('Remove it');
    expect(screen.getAllByRole('tooltip')).toHaveLength(1);
  });

  it('keeps a disabled icon button named and reachable but does nothing', async () => {
    const run = vi.fn();

    render(
      <IconButton label="Undo" disabled onClick={run}>
        x
      </IconButton>,
    );

    await userEvent.tab();

    const button = screen.getByRole('button', { name: 'Undo' });

    expect(document.activeElement).toBe(button);
    expect(button.getAttribute('aria-disabled')).toBe('true');
    expect((await screen.findByRole('tooltip')).textContent).toBe('Undo');
    await userEvent.click(button);
    await userEvent.keyboard('{Enter}');
    expect(run).not.toHaveBeenCalled();
  });

  it('shows that a disabled button cannot be pressed', () => {
    for (const styles of [buttonStyles(), buttonStyles({ variant: 'primary' }), chipStyles()]) {
      expect(styles).toContain('disabled:cursor-not-allowed');
      expect(styles).not.toContain('disabled:pointer-events-none');
    }
  });

  it('draws an icon button in its own variant', () => {
    render(
      <IconButton label="Close" variant="ghost" size="sm">
        x
      </IconButton>,
    );

    const classes = screen.getByRole('button').className.split(' ');

    expect(classes).toContain('bg-transparent');
    expect(classes).not.toContain('ring-1');
    expect(classes).toContain('w-(--size-control-sm)');
  });

  it('keeps the size and the colour of its text, and lets a class replace the height', () => {
    render(<Button className="h-auto">Save</Button>);
    const classes = screen.getByRole('button').className.split(' ');

    expect(classes).toContain('text-(length:--text-body)');
    expect(classes).toContain('text-foreground');
    expect(classes).not.toContain('h-(--size-control)');
  });
});

describe('field', () => {
  it('links the label and the error to the input', () => {
    render(
      <Field label="Address" error="Enter a full address">
        <Input />
      </Field>,
    );

    const input = screen.getByLabelText('Address');
    const message = screen.getByRole('alert');

    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe(message.id);
  });
});

describe('choices', () => {
  it('moves between segments with the arrow keys', async () => {
    const Example = () => {
      const [value, setValue] = useState('s');

      return <Segmented label="Size" value={value} options={sizes} onChange={setValue} />;
    };

    render(<Example />);
    await userEvent.click(screen.getByRole('radio', { name: 'Small' }));
    await userEvent.keyboard('{ArrowRight}');
    expect((screen.getByRole('radio', { name: 'Large' }) as HTMLInputElement).checked).toBe(true);
  });

  it('picks an option from a select with the keyboard', async () => {
    const change = vi.fn();

    render(<Select label="Size" value="s" options={sizes} onChange={change} />);
    screen.getByRole('combobox', { name: 'Size' }).focus();
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}');
    expect(change).toHaveBeenCalledWith('l');
  });

  it('shows the panel of the open tab', async () => {
    const Example = () => {
      const [value, setValue] = useState('s');

      return (
        <Tabs label="Size" value={value} tabs={sizes} onChange={setValue}>
          <TabPanel value="s">Small panel</TabPanel>
          <TabPanel value="l">Large panel</TabPanel>
        </Tabs>
      );
    };

    render(<Example />);
    await userEvent.click(screen.getByRole('tab', { name: 'Large' }));
    expect(screen.getByRole('tabpanel').textContent).toBe('Large panel');
  });

  it('says whether a chip is on', () => {
    render(<Chip selected>Nature</Chip>);
    expect(screen.getByRole('button', { pressed: true })).toBeTruthy();
  });
});

describe('overlays', () => {
  it('names a dialog and closes it with Escape', async () => {
    const close = vi.fn();

    render(
      <Dialog open onClose={close} title="Reset Mue" closeLabel="Close" description="Really?">
        Body
      </Dialog>,
    );

    expect(screen.getByRole('dialog', { name: 'Reset Mue', description: 'Really?' })).toBeTruthy();
    await userEvent.keyboard('{Escape}');
    expect(close).toHaveBeenCalled();
  });

  it('keeps a frame open on a click outside only when it is not dismissible', async () => {
    const close = vi.fn();

    const frame = (dismissible: boolean) => (
      <DialogFrame open onClose={close} dismissible={dismissible} aria-describedby={undefined}>
        <DialogTitle>Welcome</DialogTitle>
      </DialogFrame>
    );

    const { rerender } = render(frame(false));
    const overlay = screen.getByRole('dialog', { name: 'Welcome' }).parentElement!;

    await userEvent.click(overlay, { pointerEventsCheck: 0 });
    expect(close).not.toHaveBeenCalled();

    rerender(frame(true));
    await userEvent.click(overlay, { pointerEventsCheck: 0 });
    expect(close).toHaveBeenCalledOnce();
  });

  it('puts focus back where it was when a dialog closes', async () => {
    const Example = () => {
      const [open, setOpen] = useState(false);

      return (
        <>
          <Button onClick={() => setOpen(true)}>Open</Button>
          <Dialog open={open} onClose={() => setOpen(false)} title="Reset" closeLabel="Close" />
        </>
      );
    };

    render(<Example />);
    await userEvent.click(screen.getByRole('button', { name: 'Open' }));
    await userEvent.keyboard('{Escape}');
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Open' })),
    );
  });

  it('runs a menu item', async () => {
    const select = vi.fn();

    render(<Menu trigger={<Button>More</Button>} items={[{ label: 'Edit', onSelect: select }]} />);
    await userEvent.click(screen.getByRole('button', { name: 'More' }));
    await userEvent.click(screen.getByRole('menuitem', { name: 'Edit' }));
    expect(select).toHaveBeenCalled();
  });

  it('mixes links and actions in a menu', async () => {
    render(
      <Menu
        trigger={<Button>Share</Button>}
        items={[
          { label: 'Email', href: 'mailto:' },
          'separator',
          { label: 'Copy link', onSelect: (event) => event.preventDefault() },
        ]}
      />,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Share' }));
    expect(screen.getByRole('menuitem', { name: 'Email' }).getAttribute('href')).toBe('mailto:');
    expect(screen.getByRole('separator')).toBeTruthy();
    await userEvent.click(screen.getByRole('menuitem', { name: 'Copy link' }));
    expect(screen.getByRole('menuitem', { name: 'Copy link' })).toBeTruthy();
  });

  it('describes its trigger while a tooltip is open', async () => {
    render(
      <TooltipProvider delayDuration={0}>
        <Tooltip label="Remove this pack">
          <IconButton label="Remove">x</IconButton>
        </Tooltip>
      </TooltipProvider>,
    );

    await userEvent.tab();
    expect(await screen.findByRole('button', { description: 'Remove this pack' })).toBeTruthy();
  });
});

it('renders on the server', () => {
  const html = renderToString(
    <Field label="Size">
      <Select value="s" options={sizes} onChange={() => {}} />
    </Field>,
  );

  expect(html).toContain('Small');
});

describe('pack cards', () => {
  it('shows a picture in place of the icon', () => {
    const { container } = render(
      <PackCard name="Deep Sea" title="Deep Sea" picture={<span data-testid="picture" />} />,
    );

    expect(screen.getByTestId('picture')).toBeTruthy();
    expect(container.textContent).toBe('Deep Sea');
  });

  it('shows what it is given and keeps the title a link', () => {
    render(
      <PackCard
        name="Istanbul"
        title={
          <a href="/istanbul" className={packTitleStyles}>
            Istanbul
          </a>
        }
        byline="by Alex"
        caption="10 photos"
        footer={<button type="button">Remove</button>}
      />,
    );

    const card = screen.getByRole('article');

    expect(screen.getByRole('link', { name: 'Istanbul' }).getAttribute('href')).toBe('/istanbul');
    expect(screen.getByRole('button', { name: 'Remove' })).toBeTruthy();
    expect(card.textContent).toContain('by Alex');
  });

  it('falls back to initials when an icon cannot be loaded, and tries a new one', () => {
    const { container, rerender } = render(<PackIcon name="Seven wonders" src="/a.png" />);

    fireEvent.error(container.querySelector('img')!);
    expect(container.textContent).toBe('SW');

    rerender(<PackIcon name="Seven wonders" src="/b.png" />);
    expect(container.querySelector('img')?.getAttribute('src')).toBe('/b.png');
  });

  it('draws icons with the image component it is given', () => {
    const { container } = render(
      <PackIcon
        name="Istanbul"
        src="/a.png"
        image={({ src, className }) => <span data-src={src} className={className} />}
      />,
    );

    expect(container.querySelector('[data-src="/a.png"]')).toBeTruthy();
  });
});

describe('motion', () => {
  it('follows the pointer with one highlight, and hides when it leaves', () => {
    render(
      <div data-testid="area" className="relative">
        <Trail item="button" />
        <button>One</button>
        <button>Two</button>
        <p>Between</p>
      </div>,
    );

    const area = screen.getByTestId('area');
    const mark = area.querySelector<HTMLElement>('[data-glide]')!;

    expect(area.dataset.trail).toBe('');
    expect(mark.style.opacity).toBe('0');

    fireEvent.pointerOver(screen.getByText('One'));
    expect(mark.style.opacity).toBe('1');

    fireEvent.pointerOver(screen.getByText('Between'));
    expect(mark.style.opacity).toBe('0');

    fireEvent.pointerOver(screen.getByText('Two'));
    fireEvent.pointerLeave(area);
    expect(mark.style.opacity).toBe('0');
  });

  it('measures an item inside another positioned one from the area itself', () => {
    render(
      <nav data-testid="area" className="relative">
        <Trail item="a" />
        <ul data-testid="list">
          <li>
            <a href="#one">One</a>
          </li>
        </ul>
      </nav>,
    );

    const area = screen.getByTestId('area');
    const list = screen.getByTestId('list');
    const link = screen.getByText('One');
    const place = (element: HTMLElement, top: number, parent: HTMLElement) => {
      Object.defineProperties(element, {
        offsetTop: { value: top },
        offsetLeft: { value: 0 },
        offsetParent: { value: parent },
      });
    };

    place(list, 100, area);
    place(link, 20, list);
    fireEvent.pointerOver(link);

    expect(area.querySelector<HTMLElement>('[data-glide]')!.style.transform).toBe(
      'translate(0px, 120px)',
    );
  });

  it('blends a change, or just makes it where that is not possible or wanted', async () => {
    const change = vi.fn();

    const start = vi.fn((run: () => void) => {
      run();
      return { ready: Promise.resolve() };
    });

    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    crossFade(change);
    expect(change).toHaveBeenCalledTimes(1);

    Object.assign(document, { startViewTransition: start });
    crossFade(change);
    expect(start).toHaveBeenCalledTimes(1);
    expect(document.documentElement.classList).toContain('blending');

    await Promise.resolve();
    expect(document.documentElement.classList).not.toContain('blending');

    document.body.classList.add('no-animations');
    crossFade(change);
    expect(start).toHaveBeenCalledTimes(1);
    expect(change).toHaveBeenCalledTimes(3);

    document.body.classList.remove('no-animations');
    Reflect.deleteProperty(document, 'startViewTransition');
    vi.unstubAllGlobals();
  });

  it('marks only the selected option', () => {
    const options = [
      { value: 'a', label: 'A' },
      { value: 'b', label: 'B' },
    ];

    const { container, rerender } = render(
      <Segmented label="Pick" value="a" options={options} onChange={() => {}} />,
    );

    rerender(<Segmented label="Pick" value="b" options={options} onChange={() => {}} />);
    const marks = container.querySelectorAll('[data-glide]');

    expect(marks).toHaveLength(1);
    expect(marks[0]?.closest('label')?.textContent).toBe('B');
  });
});
