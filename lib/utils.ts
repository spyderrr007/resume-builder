import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export const months = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function yearOptions(start = 1980): number[] {
  const current = new Date().getFullYear();
  return Array.from({ length: current - start + 2 }, (_, i) => current - i);
}

export function makeMonthYear(month: string, year: string): string {
  if (!month || !year) return '';
  return `${month} ${year}`;
}
