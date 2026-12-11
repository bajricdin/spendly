import type { Category, Transaction, TransactionType } from '@/types';

// What the form holds while the user types. Text fields are ALWAYS strings
// (even the amount), because a TextInput only gives us text.
export type TransactionFormValues = {
  title: string;
  amount: string; // e.g. '64,30' – converted to a number only when saving
  date: string; // 'YYYY-MM-DD'
  type: TransactionType | null; // null = nothing chosen yet
  category: Category | null;
  hasNote: boolean; // the "Add a note" switch
  note: string;
};

// One message per field that is wrong, e.g. { amount: 'Enter an amount.' }
export type TransactionFormErrors = Partial<Record<keyof TransactionFormValues, string>>;

// The data we save: a Transaction without the id (the "server" gives the id).
export type TransactionInput = Omit<Transaction, 'id'>;

// Today's date as 'YYYY-MM-DD' (padStart turns 7 into '07').
export function today(): string {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, '0'); // months start at 0
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

// The empty form for a NEW transaction. The date is filled in with today.
export function emptyFormValues(): TransactionFormValues {
  return { title: '', amount: '', date: today(), type: null, category: null, hasNote: false, note: '' };
}

// An existing transaction → form values (for the EDIT form).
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

// '11,5' or '11.5' → 11.5 (people in Bosnia often type a comma)
export function parseAmount(text: string): number {
  return Number(text.trim().replace(',', '.'));
}

// Form values → data to save. Only call this after validation passed.
export function fromFormValues(values: TransactionFormValues): TransactionInput {
  return {
    title: values.title.trim(),
    amount: parseAmount(values.amount),
    date: values.date,
    type: values.type!, // "!" = we know it's not null, validation checked it
    category: values.category!,
    note: values.hasNote && values.note.trim() ? values.note.trim() : undefined,
  };
}

// Is 'YYYY-MM-DD' a real date? (2026-02-30 is not)
function isRealDate(text: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false; // wrong shape
  const [y, m, d] = text.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  // JavaScript turns Feb 30 into Mar 2, so check that nothing moved
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

// A PURE function: same input → always the same output, it changes nothing.
// todayDate is a parameter (with a default) so it can be tested with a fixed date.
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
