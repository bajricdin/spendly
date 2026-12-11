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

// Form values → data to save.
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
