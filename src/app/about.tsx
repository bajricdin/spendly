import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { sampleTransactions } from '@/data/sample-transactions';
import { useTheme } from '@/hooks/use-theme';
import { useTransactionsStore } from '@/store/transactions-store';

// A simple second screen. Because this file is in src/app, Expo Router
// turns it into the route "/about" automatically.
export default function AboutScreen() {
  const theme = useTheme();

  // For testing: delete what is saved on the phone and start again with the sample data.
  async function reset() {
    await useTransactionsStore.persist.clearStorage();
    useTransactionsStore.setState({ transactions: sampleTransactions });
  }

  function confirmReset() {
    Alert.alert('Reset all data?', 'Your transactions will be replaced by the sample data.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: reset },
    ]);
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.text }]}>Spendly</Text>
      <Text style={[styles.text, { color: theme.muted }]}>
        Spendly helps you track your income and expenses, organize them by category and keep an
        eye on your monthly spending.
      </Text>
      <Pressable onPress={confirmReset} style={[styles.button, { borderColor: theme.danger }]}>
        <Text style={{ color: theme.danger, fontWeight: 'bold' }}>Reset to sample data</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.lg, gap: Spacing.sm },
  title: { fontSize: FontSize.hero, fontWeight: 'bold' },
  text: { fontSize: FontSize.body, lineHeight: 22 },
  button: {
    minHeight: 48,
    marginTop: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
