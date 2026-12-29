/* Astryx theme carrying the Hallmark "Garden" palette. Build with: npm run theme */
import { defineTheme } from '@astryxdesign/core/theme';

const paper = 'oklch(95.8% 0.024 90)';
const paper2 = 'oklch(92.6% 0.030 90)';
const ink = 'oklch(23% 0.050 152)';
const ink2 = 'oklch(33% 0.048 150)';
const accent = 'oklch(46% 0.135 142)';
const accentInk = 'oklch(97% 0.015 95)';

export const tronicaTheme = defineTheme({
  name: 'tronica',
  typography: {
    scale: { base: 16, ratio: 1.2 },
    body: { family: 'Hanken Grotesk', fallbacks: 'ui-sans-serif, system-ui, sans-serif' },
    heading: { family: 'Vollkorn', fallbacks: 'ui-serif, Georgia, serif' },
  },
  radius: { base: 4, multiplier: 1 },
  tokens: {
    '--color-accent': accent,
    '--color-on-accent': accentInk,
    '--color-text-accent': accent,
    '--color-icon-accent': accent,
    '--color-background-body': paper,
    '--color-background-surface': paper,
    '--color-background-card': paper,
    '--color-background-popover': 'oklch(97.6% 0.014 90)',
    '--color-background-muted': paper2,
    '--color-text-primary': ink,
    '--color-text-secondary': ink2,
    '--color-icon-primary': ink,
    '--color-icon-secondary': ink2,
    '--color-border': 'oklch(83% 0.024 112)',
    '--color-border-emphasized': 'oklch(68% 0.042 138)',
    '--color-border-control': 'oklch(52% 0.034 142)',
    '--color-error': 'oklch(48% 0.19 27)',
    '--color-text-error': 'oklch(46% 0.18 27)',
    '--color-neutral': 'oklch(23% 0.050 152 / 0.09)',
    '--size-element-md': '44px',
    '--size-element-lg': '52px',
  },
});
