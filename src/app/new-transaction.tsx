import { Stack, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

// A MODAL screen (see presentation: 'modal' in the root layout).
// For now it only shows a text; Week 9 adds the form to create a transaction.
export default function NewTransactionScreen() {
  const theme = useTheme();
  const router = useRouter();

  // Close the modal. If it was opened directly (no history), go to the list instead.
  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <View style={styles.container}>
      {/* a modal has no back arrow, so we add a Cancel button on the left of its header */}
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable onPress={close}>
              <Text style={{ color: theme.primary, fontSize: FontSize.body }}>Cancel</Text>
            </Pressable>
          ),
        }}
      />
      <Text style={[styles.text, { color: theme.muted }]}>
        Here you will add a new transaction. The form comes next week.
      </Text>
      <Pressable onPress={close} style={[styles.button, { backgroundColor: theme.primary }]}>
        <Text style={{ color: theme.onPrimary, fontWeight: 'bold' }}>Done</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.lg, gap: Spacing.lg },
  text: { fontSize: FontSize.body },
  button: { paddingVertical: Spacing.sm, borderRadius: Radius.md, alignItems: 'center' },
});
