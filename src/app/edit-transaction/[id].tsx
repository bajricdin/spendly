import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, Text } from 'react-native';
import EmptyState from '@/components/EmptyState';
import Loading from '@/components/Loading';
import TransactionForm from '@/components/TransactionForm';
import { FontSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTransaction, useTransactionsStore } from '@/store/transactions-store';
import { fromFormValues, toFormValues } from '@/utils/transaction-form';
import type { TransactionFormValues } from '@/utils/transaction-form';

export default function EditTransactionScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const transaction = useTransaction(id);
  const hydrated = useTransactionsStore((state) => state.hydrated);
  const updateTransaction = useTransactionsStore((state) => state.updateTransaction);

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  function handleSubmit(values: TransactionFormValues) {
    updateTransaction(id, fromFormValues(values));
    close();
  }

  const cancelButton = () => (
    <Pressable onPress={close}>
      <Text style={{ color: theme.primary, fontSize: FontSize.body }}>Cancel</Text>
    </Pressable>
  );

  // wait for the saved data: the form reads initialValues only once
  let content = <Loading />;
  if (hydrated && transaction) {
    content = (
      <TransactionForm
        initialValues={toFormValues(transaction)}
        submitLabel="Save changes"
        onSubmit={handleSubmit}
      />
    );
  } else if (hydrated) {
    content = <EmptyState title="Transaction not found" message="It may have been deleted." />;
  }

  return (
    <>
      <Stack.Screen options={{ headerLeft: cancelButton }} />
      {content}
    </>
  );
}
