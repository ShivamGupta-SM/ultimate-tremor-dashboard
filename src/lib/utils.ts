// Tremor cx [v0.0.0]

import clsx, { type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cx(...args: ClassValue[]) {
  return twMerge(clsx(...args));
}

// Tremor focusInput [v0.0.1]

export const focusInput = [
  // base
  'focus:ring-2',
  // ring color
  'focus:ring-blue-200 focus:dark:ring-blue-700/30',
  // border color
  'focus:border-blue-500 focus:dark:border-blue-700',
];

// Tremor focusRing [v0.0.1]

export const focusRing = [
  // base
  'outline outline-offset-2 outline-0 focus-visible:outline-2',
  // outline color
  'outline-blue-500 dark:outline-blue-500',
];

// Tremor hasErrorInput [v0.0.1]

export const hasErrorInput = [
  // base
  'ring-2',
  // border color
  'border-red-500 dark:border-red-700',
  // ring color
  'ring-red-200 dark:ring-red-700/30',
];

// Formatters for charts and data display
export const formatters = {
  unit: (value: number) => `${value}`,

  currency: (value: number | { number: number; maxFractionDigits?: number }) => {
    if (typeof value === 'number') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 2,
      }).format(value);
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: value.maxFractionDigits ?? 2,
    }).format(value.number);
  },

  percentage: (value: number | { number: number; decimals?: number }) => {
    if (typeof value === 'number') {
      return `${value.toFixed(1)}%`;
    }
    return `${value.number.toFixed(value.decimals ?? 1)}%`;
  },
};

// Standalone percentage formatter function
export const percentageFormatter = (value: number) => {
  return `${value.toFixed(1)}%`;
};
