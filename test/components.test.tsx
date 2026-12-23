import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { Button, IconButton } from '../src/button';
import { Chip } from '../src/chip';
import { Dialog } from '../src/dialog';
import { Field } from '../src/field';
import { Input } from '../src/input';
import { Menu } from '../src/menu';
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

  it('runs a menu item', async () => {
    const select = vi.fn();

    render(<Menu trigger={<Button>More</Button>} items={[{ label: 'Edit', onSelect: select }]} />);
    await userEvent.click(screen.getByRole('button', { name: 'More' }));
    await userEvent.click(screen.getByRole('menuitem', { name: 'Edit' }));
    expect(select).toHaveBeenCalled();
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
