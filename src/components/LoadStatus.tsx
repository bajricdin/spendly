import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTransactionsStore } from '@/store/transactions-store';

// What a screen shows while the transactions are NOT ready yet:
// a spinner, or an error message with a button to try again.
export default function LoadStatus() {
  const theme = useTheme();
  const status = useTransactionsStore((state) => state.status);
  const load = useTransactionsStore((state) => state.load);

  if (status === 'error') {
    return (
      <View style={styles.center}>
        <Text style={[styles.error, { color: theme.text }]}>Could not load transactions</Text>
        <Pressable onPress={load} style={[styles.button, { backgroundColor: theme.primary }]}>
          <Text style={{ color: theme.onPrimary, fontWeight: 'bold' }}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={theme.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.md },
  error: { fontSize: FontSize.body },
  button: { paddingVertical: Spacing.sm, paddingHorizontal: Spacing.lg, borderRadius: Radius.md },
});
