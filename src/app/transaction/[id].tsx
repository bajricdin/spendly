import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

// [id] in the file name = a DYNAMIC route: /transaction/1, /transaction/2 ...
// all open this same screen, each with a different id.
export default function TransactionDetailsScreen() {
  const theme = useTheme();

  // read the [id] part of the address; route parameters are always strings
  const { id } = useLocalSearchParams<{ id: string }>();

  return <Text style={[styles.text, { color: theme.text }]}>Details of transaction {id}</Text>;
}

const styles = StyleSheet.create({
  text: { padding: Spacing.md },
});
