// @vitest-environment node
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

import { compile } from '@tailwindcss/node';
import { Scanner } from '@tailwindcss/oxide';
import { cn } from 'cn';
import { describe, expect, it } from 'vitest';

const root = resolve(import.meta.dirname, '..');
const theme = readFileSync(resolve(root, 'theme.css'), 'utf8');

const tokens = (selector: string) => {
  const block = theme.split(`${selector} {`)[1]!.split('\n  }')[0]!;

  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name!, value!]),
  );
};

const light = tokens(':root');
const dark: Record<string, string> = { ...light, ...tokens('.dark') };

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5]
    .map((at) => parseInt(hex.slice(at, at + 2), 16) / 255)
    .map((part) => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4));

  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};

const contrast = (a: string, b: string) => {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);

  return (high! + 0.05) / (low! + 0.05);
};

const text = [
  ['foreground', 'background'],
  ['foreground', 'secondary'],
  ['card-foreground', 'card'],
  ['popover-foreground', 'popover'],
  ['muted-foreground', 'background'],
  ['muted-foreground', 'card'],
  ['muted-foreground', 'muted'],
  ['brand-ink', 'background'],
  ['brand-ink', 'card'],
  ['primary-foreground', 'primary'],
  ['destructive-foreground', 'destructive'],
  ['destructive', 'background'],
] as const;

describe.each([
  ['light', light],
  ['dark', dark],
])('%s theme', (_, palette) => {
  it.each(text)('%s on %s passes WCAG AA', (front, back) => {
    expect(contrast(palette[front]!, palette[back]!)).toBeGreaterThanOrEqual(4.5);
  });
});

const files = readdirSync(resolve(root, 'src'));
const strings = files.flatMap((file) => {
  const source = readFileSync(resolve(root, 'src', file), 'utf8');

  return [...source.matchAll(/'([^'\n]*)'/g)].map(([, value]) => value!);
});

describe('classes', () => {
  it('survive class merging, so no style is dropped without a word', () => {
    for (const value of strings.filter((entry) => entry.includes(' '))) {
      expect(cn(value).split(' ').sort()).toEqual(value.split(' ').sort());
    }
  });

  it('are found through the theme file alone', async () => {
    const compiler = await compile(
      `@import 'tailwindcss/theme.css' layer(theme);
       @import 'tailwindcss/utilities.css' source(none);
       @import 'tw-animate-css';
       @import './theme.css';`,
      { base: root, onDependency: () => {} },
    );

    const css = compiler.build(new Scanner({ sources: compiler.sources }).scan());

    expect(css).toContain('.h-\\(--size-control\\)');
    expect(css).toContain('.bg-primary');
    expect(css).toContain('--size-control: 36px');
  });
});

describe('docs', () => {
  const index = readFileSync(resolve(root, 'llms.txt'), 'utf8');
  const helpers = new Set(['menu-styles.tsx', 'motion-styles.tsx']);

  it.each(files.filter((file) => !helpers.has(file)))('%s has a page and a listing', (file) => {
    const page = `docs/components/${file.replace('.tsx', '.md')}`;

    expect(readFileSync(resolve(root, page), 'utf8')).toContain('## Accessibility');
    expect(index).toContain(page);
  });
});
