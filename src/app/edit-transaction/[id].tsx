import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, Text } from 'react-native';
import EmptyState from '@/components/EmptyState';
import LoadStatus from '@/components/LoadStatus';
import TransactionForm from '@/components/TransactionForm';
import { FontSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTransaction, useTransactionsStore } from '@/store/transactions-store';
import { fromFormValues, toFormValues } from '@/utils/transaction-form';
import type { TransactionFormValues } from '@/utils/transaction-form';

// MODAL: edit an existing transaction with the SAME form as "new".
export default function EditTransactionScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const transaction = useTransaction(id);
  const status = useTransactionsStore((state) => state.status);
  const updateTransaction = useTransactionsStore((state) => state.updateTransaction);

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  async function handleSubmit(values: TransactionFormValues) {
    await updateTransaction(id, fromFormValues(values));
    close();
  }

  const cancelButton = () => (
    <Pressable onPress={close}>
      <Text style={{ color: theme.primary, fontSize: FontSize.body }}>Cancel</Text>
    </Pressable>
  );

  // Wait until the transactions are loaded: the form reads initialValues only ONCE,
  // so if we showed it too early it would start empty and stay empty.
  let content = <LoadStatus />;
  if (status === 'ready' && transaction) {
    content = (
      <TransactionForm
        initialValues={toFormValues(transaction)} // starts filled in with the saved values
        submitLabel="Save changes"
        onSubmit={handleSubmit}
      />
    );
  } else if (status === 'ready') {
    content = <EmptyState title="Transaction not found" message="It may have been deleted." />;
  }

  return (
    <>
      <Stack.Screen options={{ headerLeft: cancelButton }} />
      {content}
    </>
  );
}
