import { Stack, useLocalSearchParams } from 'expo-router';
import EmptyState from '@/components/EmptyState';
import TransactionDetails from '@/components/TransactionDetails';
import { getTransaction } from '@/data/api';

// [id] in the file name = a DYNAMIC route: /transaction/1, /transaction/2 ...
// all open this same screen, each with a different id.
export default function TransactionDetailsScreen() {
  // read the [id] part of the address; route parameters are always strings
  const { id } = useLocalSearchParams<{ id: string }>();
  const transaction = getTransaction(id);

  // No transaction with this id (e.g. /transaction/99): show a message, not a crash.
  if (!transaction) {
    return (
      <>
        <Stack.Screen options={{ title: 'Not found' }} />
        <EmptyState title="Transaction not found" message="It may have been deleted." />
      </>
    );
  }

  return (
    <>
      {/* sets the header title of THIS screen to the transaction's name */}
      <Stack.Screen options={{ title: transaction.title }} />
      <TransactionDetails transaction={transaction} />
    </>
  );
}
