import type { ReactNode } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Transaction } from '@/types';
import { formatAmount } from '@/utils/format';

type TransactionDetailsProps = {
  transaction: Transaction;
  children?: ReactNode;
};

export default function TransactionDetails({ transaction, children }: TransactionDetailsProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const isIncome = transaction.type === 'income';

  const rows = [
    { label: 'Type', value: isIncome ? 'Income' : 'Expense' },
    { label: 'Category', value: transaction.category },
    { label: 'Date', value: transaction.date },
    { label: 'Note', value: transaction.note ?? 'No note for this transaction.' },
  ];

  return (
    <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: Spacing.md + insets.bottom }]}>
      <View style={styles.content}>
        {transaction.receiptUrl ? (
          <Image source={{ uri: transaction.receiptUrl }} style={styles.receipt} resizeMode="cover" />
        ) : null}

        <Text style={[styles.amount, { color: isIncome ? theme.income : theme.expense }]}>
          {formatAmount(transaction)}
        </Text>
        <Text style={[styles.title, { color: theme.text }]}>{transaction.title}</Text>

        {rows.map((row) => (
          <View key={row.label} style={[styles.row, { borderColor: theme.border }]}>
            <Text style={[styles.label, { color: theme.muted }]}>{row.label}</Text>
            <Text style={[styles.value, { color: theme.text }]}>{row.value}</Text>
          </View>
        ))}

        {children}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: Spacing.md },
  content: { width: '100%', maxWidth: 600, alignSelf: 'center', gap: Spacing.sm },
  receipt: { width: '100%', aspectRatio: 16 / 9, borderRadius: Radius.md },
  amount: { fontSize: FontSize.hero, fontWeight: 'bold' },
  title: { fontSize: FontSize.hero, fontWeight: 'bold' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
  },
  label: { fontSize: FontSize.body },
  value: { fontSize: FontSize.body, flexShrink: 1, textAlign: 'right' },
});
