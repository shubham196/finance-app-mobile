import { BUDGET_CONSTANTS } from './constants';

export const formatCurrency = (amount: number): string => {
  return `${BUDGET_CONSTANTS.CURRENCY_SYMBOL}${amount.toLocaleString('en-IN')}`;
};

export const formatDate = (date: Date): string => {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const inputDate = new Date(date);
  inputDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  yesterday.setHours(0, 0, 0, 0);

  if (inputDate.getTime() === today.getTime()) {
    return 'Today';
  }
  if (inputDate.getTime() === yesterday.getTime()) {
    return 'Yesterday';
  }

  return inputDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const formatDateGroup = (date: Date): string => {
  const inputDate = new Date(date);
  return inputDate.toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });
};

export const getDateKey = (date: Date): string => {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

