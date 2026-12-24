import { create } from 'zustand';
import { sampleTransactions } from '@/data/sample-transactions';
import type { Transaction } from '@/types';
import type { TransactionInput } from '@/utils/transaction-form';

// What the store holds: the data AND the functions (actions) that change it.
type TransactionsState = {
  transactions: Transaction[];
  addTransaction: (input: TransactionInput) => void;
  updateTransaction: (id: string, input: TransactionInput) => void;
  deleteTransaction: (id: string) => void;
};

// The GLOBAL store: one copy of the transactions that every screen reads.
export const useTransactionsStore = create<TransactionsState>()((set) => ({
  transactions: sampleTransactions,

  // Every change sets a NEW array. Never push or splice here:
  // with the same array, React does not see a change.
  addTransaction: (input) => {
    const added: Transaction = { ...input, id: String(Date.now()) }; // the time = a unique id
    set((state) => ({ transactions: [added, ...state.transactions] })); // new one first
  },

  // { ...t, ...input } = the old fields (id, receipt photo), overwritten by the new ones
  updateTransaction: (id, input) => {
    set((state) => ({
      transactions: state.transactions.map((t) => (t.id === id ? { ...t, ...input } : t)),
    }));
  },

  deleteTransaction: (id) => {
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id), // keep all the others
    }));
  },
}));

// One transaction by its id (undefined when there is none), for details and edit.
// Ids are strings ('1', '2'...), and so are route parameters, so we compare strings.
export function useTransaction(id: string) {
  return useTransactionsStore((state) => state.transactions.find((t) => t.id === id));
}
