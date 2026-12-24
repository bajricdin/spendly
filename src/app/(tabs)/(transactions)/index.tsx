import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '@/components/EmptyState';
import FilterChip from '@/components/FilterChip';
import Loading from '@/components/Loading';
import SummaryRow from '@/components/SummaryRow';
import TransactionCard from '@/components/TransactionCard';
import { Spacing } from '@/constants/theme';
import { useTransactionsStore } from '@/store/transactions-store';
import type { Transaction, TransactionType } from '@/types';

type Filter = 'all' | TransactionType;

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expenses' },
];

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const transactions = useTransactionsStore((state) => state.transactions);
  const hydrated = useTransactionsStore((state) => state.hydrated);
  const deleteTransaction = useTransactionsStore((state) => state.deleteTransaction);

  const [filter, setFilter] = useState<Filter>('all');

  function confirmDelete(transaction: Transaction) {
    Alert.alert('Delete transaction?', `"${transaction.title}" will be removed.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteTransaction(transaction.id),
      },
    ]);
  }

  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth = (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns;

  const visible = filter === 'all' ? transactions : transactions.filter((t) => t.type === filter);

  if (!hydrated) return <Loading />;

  return (
    <FlatList
      key={columns} // FlatList needs a new key when the columns change
      numColumns={columns}
      columnWrapperStyle={columns > 1 ? { gap: Spacing.md } : undefined}
      data={visible}
      keyExtractor={(t) => t.id}
      renderItem={({ item }) => (
        <TransactionCard
          transaction={item}
          style={{ width: cardWidth }}
          onPress={() => router.push(`/transaction/${item.id}`)}
          onLongPress={() => confirmDelete(item)}
        />
      )}
      ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
      ListHeaderComponent={
        <View style={styles.header}>
          <SummaryRow transactions={transactions} />
          <View style={styles.chips}>
            {FILTERS.map((f) => (
              <FilterChip
                key={f.value}
                label={f.label}
                selected={filter === f.value}
                onPress={() => setFilter(f.value)}
              />
            ))}
          </View>
        </View>
      }
      ListEmptyComponent={
        filter === 'all' ? (
          <EmptyState title="No transactions yet" message="Your transactions will appear here." />
        ) : (
          <EmptyState
            title={filter === 'income' ? 'No income yet' : 'No expenses yet'}
            message="Choose another filter."
          />
        )
      }
      contentContainerStyle={[styles.list, { paddingBottom: Spacing.md + insets.bottom }]}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: Spacing.md, flexGrow: 1 },
  header: { gap: Spacing.md, marginBottom: Spacing.md },
  chips: { flexDirection: 'row', gap: Spacing.sm },
});
