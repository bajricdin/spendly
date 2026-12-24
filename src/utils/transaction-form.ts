import type { Category, Transaction, TransactionType } from '@/types';

export type TransactionFormValues = {
  title: string;
  amount: string;
  date: string;
  type: TransactionType | null;
  category: Category | null;
  hasNote: boolean;
  note: string;
};

export type TransactionFormErrors = Partial<Record<keyof TransactionFormValues, string>>;

export type TransactionInput = Omit<Transaction, 'id'>;

export function today(): string {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

export function emptyFormValues(): TransactionFormValues {
  return { title: '', amount: '', date: today(), type: null, category: null, hasNote: false, note: '' };
}

export function toFormValues(t: Transaction): TransactionFormValues {
  return {
    title: t.title,
    amount: String(t.amount),
    date: t.date,
    type: t.type,
    category: t.category,
    hasNote: Boolean(t.note),
    note: t.note ?? '',
  };
}

// accepts both 11,5 and 11.5
export function parseAmount(text: string): number {
  return Number(text.trim().replace(',', '.'));
}

export function fromFormValues(values: TransactionFormValues): TransactionInput {
  return {
    title: values.title.trim(),
    amount: parseAmount(values.amount),
    date: values.date,
    type: values.type!,
    category: values.category!,
    note: values.hasNote && values.note.trim() ? values.note.trim() : undefined,
  };
}

function isRealDate(text: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const [y, m, d] = text.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  // Feb 30 becomes Mar 2, so check that nothing moved
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

export function validateTransaction(
  values: TransactionFormValues,
  todayDate: string = today(),
): TransactionFormErrors {
  const errors: TransactionFormErrors = {};

  if (!values.title.trim()) errors.title = 'Enter a title.';

  const amount = parseAmount(values.amount);
  if (!values.amount.trim()) errors.amount = 'Enter an amount.';
  else if (Number.isNaN(amount)) errors.amount = 'The amount must be a number, e.g. 12,50.';
  else if (amount <= 0) errors.amount = 'The amount must be greater than 0.';

  if (!isRealDate(values.date)) errors.date = 'Enter a real date as YYYY-MM-DD.';
  else if (values.date > todayDate) errors.date = 'The date cannot be in the future.';

  if (!values.type) errors.type = 'Choose income or expense.';
  if (!values.category) errors.category = 'Choose a category.';

  return errors;
}
