import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import EmptyState from '@/components/EmptyState';
import { FontSize, Spacing } from '@/constants/theme';
import { getTransaction } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';

// [id] in the file name = a DYNAMIC route: /transaction/1, /transaction/2 ...
// all open this same screen, each with a different id.
export default function TransactionDetailsScreen() {
  const theme = useTheme();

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

  return <Text style={[styles.title, { color: theme.text }]}>{transaction.title}</Text>;
}

const styles = StyleSheet.create({
  title: { padding: Spacing.md, fontSize: FontSize.title, fontWeight: 'bold' },
});
