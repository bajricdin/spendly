import { StyleSheet, Text, View } from 'react-native';
import { FontSize, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

// A simple second screen. Because this file is in src/app, Expo Router
// turns it into the route "/about" automatically.
export default function AboutScreen() {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.text }]}>Spendly</Text>
      <Text style={[styles.text, { color: theme.muted }]}>
        Spendly helps you track your income and expenses, organize them by category and keep an
        eye on your monthly spending.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.lg, gap: Spacing.sm },
  title: { fontSize: FontSize.hero, fontWeight: 'bold' },
  text: { fontSize: FontSize.body, lineHeight: 22 },
});
