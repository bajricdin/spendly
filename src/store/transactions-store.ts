import { create } from 'zustand';
import * as api from '@/data/api';
import type { Transaction } from '@/types';

// idle = not started yet, then loading, then ready or error
type Status = 'idle' | 'loading' | 'error' | 'ready';

// What the store holds: the data AND the functions (actions) that change it.
type TransactionsState = {
  transactions: Transaction[];
  status: Status;
  load: () => Promise<void>;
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
}));
