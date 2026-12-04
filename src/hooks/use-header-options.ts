import { useTheme } from '@/hooks/use-theme';

// Header options shared by every Stack in the app (root, Transactions tab, Statistics tab),
// so all headers look the same and we write them only once.
export function useHeaderOptions() {
  const theme = useTheme();

  return {
    headerStyle: { backgroundColor: theme.background },
    headerTintColor: theme.text,
    headerShadowVisible: false, // no line under the header
    contentStyle: { backgroundColor: theme.background }, // no white flash in dark mode
  } as const; // "as const" keeps the exact values, so the Stack accepts the types
}
