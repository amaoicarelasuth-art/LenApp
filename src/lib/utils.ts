import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const generateIKD = () => {
  let currentIdCount = parseInt(localStorage.getItem('lenapp_last_ikd') || '0', 10);
  currentIdCount += 1;
  localStorage.setItem('lenapp_last_ikd', currentIdCount.toString());
  const padded = currentIdCount.toString().padStart(3, '0');
  return `IKD-${padded}`;
};
