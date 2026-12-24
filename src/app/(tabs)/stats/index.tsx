import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import EmptyState from '@/components/EmptyState';
import Loading from '@/components/Loading';
import SummaryRow from '@/components/SummaryRow';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTransactionsStore } from '@/store/transactions-store';
import { formatAmount } from '@/utils/format';

export default function StatsScreen() {
  const theme = useTheme();

  const transactions = useTransactionsStore((state) => state.transactions);
  const hydrated = useTransactionsStore((state) => state.hydrated);

  if (!hydrated) return <Loading />;
  if (transactions.length === 0) {
    return <EmptyState title="No statistics yet" message="Add a transaction to see your totals." />;
  }

  const expenses = transactions.filter((t) => t.type === 'expense');

  const byCategory: Record<string, number> = {};
  for (const t of expenses) {
    byCategory[t.category] = (byCategory[t.category] ?? 0) + t.amount;
  }

  // sort a copy, because sort() changes the array
  const biggest = [...expenses].sort((a, b) => b.amount - a.amount)[0];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <SummaryRow transactions={transactions} />

      {biggest ? (
        <>
          <Text style={[styles.heading, { color: theme.text }]}>Spending by category</Text>
          <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
            {Object.entries(byCategory).map(([category, total]) => (
              <View key={category} style={styles.row}>
                <Text style={{ color: theme.text }}>{category}</Text>
                <Text style={{ color: theme.expense, fontWeight: 'bold' }}>{total.toFixed(2)} KM</Text>
              </View>
            ))}
          </View>

          <Text style={[styles.heading, { color: theme.text }]}>Biggest expense</Text>
          <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={{ color: theme.text, fontWeight: 'bold' }}>{biggest.title}</Text>
            <Text style={{ color: theme.expense }}>{formatAmount(biggest)}</Text>
            <Link href={`/transaction/${biggest.id}`} style={[styles.link, { color: theme.primary }]}>
              Open transaction
            </Link>
          </View>
        </>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.md, gap: Spacing.md },
  heading: { fontSize: FontSize.title, fontWeight: 'bold' },
  box: { padding: Spacing.md, borderRadius: Radius.md, borderWidth: 1, gap: Spacing.sm },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  link: { marginTop: Spacing.xs, fontWeight: 'bold' },
});
