import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Semantic Status Colors
        'success': '#10B981',
        'on-success': '#FFFFFF',
        'success-container': '#ECFDF5',
        'on-success-container': '#065F46',

        'warning': '#F59E0B',
        'on-warning': '#FFFFFF',
        'warning-container': '#FFFBEB',
        'on-warning-container': '#92400E',

        // Brand & Surface Tokens — Obsidian & Electric Cyan Telemetry
        'accent': '#06B6D4',
        'accent-bright': '#22D3EE',
        'light-surface': '#F1F5F9',
        'dark-surface': '#060911',
        'dark-panel': '#0C121E',
        'dark-panel-elevated': '#11192A',
      },
      borderRadius: {
        'sm': '6px',
        'DEFAULT': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        'full': '9999px',
      },
      fontFamily: {
        'display': ['"Wix Madefor Display"', 'sans-serif'],
        'headline': ['"Wix Madefor Display"', 'sans-serif'],
        'title': ['"Instrument Sans"', 'sans-serif'],
        'body': ['"Instrument Sans"', 'sans-serif'],
        'label': ['"Instrument Sans"', 'sans-serif'],
        'mono': ['"Spline Sans Mono"', 'monospace'],
      },
      fontSize: {
        'display-lg': ['34px', { lineHeight: '40px', letterSpacing: '-0.6px', fontWeight: '700' }],
        'display-lg-mobile': ['26px', { lineHeight: '32px', letterSpacing: '-0.3px', fontWeight: '700' }],
        'headline-lg': ['24px', { lineHeight: '30px', letterSpacing: '-0.3px', fontWeight: '700' }],
        'headline-md': ['17px', { lineHeight: '24px', letterSpacing: '-0.1px', fontWeight: '600' }],
        'title-md': ['15px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '600' }],
        'body-md': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['12px', { lineHeight: '18px', letterSpacing: '0.1px', fontWeight: '500' }],
        'label-lg': ['13px', { lineHeight: '18px', letterSpacing: '0.1px', fontWeight: '600' }],
        'label-sm': ['11px', { lineHeight: '14px', letterSpacing: '0.25px', fontWeight: '600' }],
        'mono-md': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '500' }],
        'mono-lg': ['19px', { lineHeight: '24px', letterSpacing: '0.4px', fontWeight: '700' }],
      },
      boxShadow: {
        'card': '0 1px 2px rgba(15, 23, 42, 0.05), 0 10px 26px -6px rgba(15, 23, 42, 0.06)',
        'card-dark': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.05), 0 12px 32px -8px rgba(0, 0, 0, 0.55)',
        'glow-cyan': '0 0 20px -4px rgba(6, 182, 212, 0.4)',
      },
      transitionDuration: {
        'state-change': '150ms',
        'surface-enter': '250ms',
        'surface-exit': '150ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
        'surface-exit': 'cubic-bezier(0.3, 0, 1, 1)',
      },
    },
  },
  plugins: [forms, containerQueries],
};
