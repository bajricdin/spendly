export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Food'
  | 'Transport'
  | 'Shopping'
  | 'Education'
  | 'Bills'
  | 'Salary'
  | 'Other';

export type Transaction = {
  id: string;
  title: string;
  amount: number; // always positive, type says + or -
  type: TransactionType;
  category: Category;
  date: string;
  note?: string;
  receiptUrl?: string;
};
