import type { Transaction } from '@/types';

export function formatAmount(transaction: Transaction): string {
  const sign = transaction.type === 'income' ? '+' : '-';
  return `${sign}${transaction.amount.toFixed(2)} KM`;
}
