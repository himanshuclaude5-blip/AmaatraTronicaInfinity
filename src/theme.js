/* Astryx theme carrying the ink-and-copper palette (mirrors styles/tokens.css). Build with: npm run theme */
import { defineTheme } from '@astryxdesign/core/theme';

const paper = 'oklch(98.3% 0.006 75)';
const paper2 = 'oklch(95% 0.017 70)';
const card = 'oklch(99.6% 0.002 75)';
const ink = 'oklch(25% 0.062 258)';
const ink2 = 'oklch(36% 0.050 258)';
const accent = 'oklch(51% 0.125 48)';
const accentInk = 'oklch(98.5% 0.008 75)';

export const tronicaTheme = defineTheme({
  name: 'tronica',
  typography: {
    scale: { base: 16, ratio: 1.2 },
    body: { family: 'Figtree', fallbacks: 'ui-sans-serif, system-ui, sans-serif' },
    heading: { family: 'Marcellus', fallbacks: 'ui-serif, Georgia, serif' },
  },
  radius: { base: 4, multiplier: 1 },
  tokens: {
    '--color-accent': accent,
    '--color-on-accent': accentInk,
    '--color-text-accent': accent,
    '--color-icon-accent': accent,
    '--color-background-body': paper,
    '--color-background-surface': paper,
    '--color-background-card': card,
    '--color-background-popover': card,
    '--color-background-muted': paper2,
    '--color-text-primary': ink,
    '--color-text-secondary': ink2,
    '--color-icon-primary': ink,
    '--color-icon-secondary': ink2,
    '--color-border': 'oklch(89% 0.018 68)',
    '--color-border-emphasized': 'oklch(74% 0.040 60)',
    '--color-border-control': 'oklch(58% 0.035 258)',
    '--color-error': 'oklch(48% 0.19 27)',
    '--color-text-error': 'oklch(46% 0.18 27)',
    '--color-neutral': 'oklch(25% 0.062 258 / 0.08)',
    '--size-element-md': '44px',
    '--size-element-lg': '52px',
  },
});
