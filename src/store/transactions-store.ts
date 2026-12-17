import { create } from 'zustand';
import * as api from '@/data/api';
import type { Transaction } from '@/types';
import type { TransactionInput } from '@/utils/transaction-form';

// idle = not started yet, then loading, then ready or error
type Status = 'idle' | 'loading' | 'error' | 'ready';

// What the store holds: the data AND the functions (actions) that change it.
type TransactionsState = {
  transactions: Transaction[];
  status: Status;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addTransaction: (input: TransactionInput) => Promise<void>;
  updateTransaction: (id: string, input: TransactionInput) => Promise<void>;
  deleteTransaction: (id: string) => void;
};

// The GLOBAL store: one copy of the transactions that every screen reads.
// set = change the state, get = read the current state inside an action.
export const useTransactionsStore = create<TransactionsState>()((set, get) => ({
  transactions: [],
  status: 'idle',

  // Called once when the app starts, and again by "Try again".
  load: async () => {
    if (get().status === 'loading') return; // already on its way
    set({ status: 'loading' }); // set MERGES: "transactions" stays as it is
    try {
      const transactions = await api.fetchTransactions();
      set({ transactions, status: 'ready' });
    } catch {
      set({ status: 'error' });
    }
  },

  // Like load, but the status stays 'ready', so the old list stays on the screen.
  refresh: async () => {
    try {
      set({ transactions: await api.fetchTransactions() });
    } catch {
      // keep the old list if refreshing fails
    }
  },

  // The three changes work the same way: tell the "server", then set a NEW array.
  // Never push or splice here: with the same array, React does not see a change.
  addTransaction: async (input) => {
    const added = await api.saveTransaction(input);
    set((state) => ({ transactions: [added, ...state.transactions] })); // new one first
  },

  updateTransaction: async (id, input) => {
    const updated = await api.updateTransaction(id, input);
    set((state) => ({
      transactions: state.transactions.map((t) => (t.id === id ? updated : t)), // swap one
    }));
  },

  deleteTransaction: (id) => {
    api.deleteTransaction(id);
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
