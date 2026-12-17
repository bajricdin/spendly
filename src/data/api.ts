import type { Transaction } from '@/types';
import type { TransactionInput } from '@/utils/transaction-form';
import { transactions } from './transactions';

// A fake API: it waits a bit and then returns the mock data, like a real server would.
// Supabase replaces this in Week 13.

// wait(800) = a Promise that finishes after 800 milliseconds
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// async = this function returns a Promise; await pauses inside it until the wait is over.
// Pass { fail: true } to test the error state.
export async function fetchTransactions(options: { fail?: boolean } = {}): Promise<Transaction[]> {
  await wait(800);
  if (options.fail) throw new Error('Could not load transactions');
  return [...transactions]; // a NEW array, so React sees that the list changed
}

// Finds one transaction by its id, or returns undefined when there is none.
// Ids are strings ('1', '2'...), and so are route parameters, so we compare strings.
export function getTransaction(id: string): Transaction | undefined {
  return transactions.find((t) => t.id === id);
}

// "Saves" a new transaction: gives it an id and puts it first in the list.
export async function saveTransaction(input: TransactionInput): Promise<Transaction> {
  await wait(600);
  const transaction: Transaction = { ...input, id: String(Date.now()) }; // the time = a unique id
  transactions.unshift(transaction); // unshift = add to the START of the array
  return transaction;
}

// Replaces the fields of an existing transaction (keeps its id and receipt photo)
// and returns the new version.
export async function updateTransaction(id: string, input: TransactionInput): Promise<Transaction> {
  await wait(600);
  const index = transactions.findIndex((t) => t.id === id);
  if (index === -1) throw new Error('Transaction not found');
  transactions[index] = { ...transactions[index], ...input };
  return transactions[index];
}

// Removes a transaction from the "server", so it doesn't come back after a refresh.
export function deleteTransaction(id: string): void {
  const index = transactions.findIndex((t) => t.id === id);
  if (index !== -1) transactions.splice(index, 1); // splice = remove 1 item at this position
}
