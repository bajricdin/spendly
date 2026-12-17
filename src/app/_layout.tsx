/*
  Navigator tree of Spendly:

  Root Stack (this file)
  ├── (tabs)  – native tab bar, no header of its own
  │   ├── (transactions)  – Stack
  │   │   ├── index               "/"                   list of transactions
  │   │   └── transaction/[id]    "/transaction/2"      details of one transaction
  │   └── stats  – Stack
  │       └── index               "/stats"              statistics
  ├── about               "/about"             covers the tabs
  ├── new-transaction     "/new-transaction"   MODAL, slides up over the tabs
  ├── edit-transaction/[id]  "/edit-transaction/2"  MODAL, same form filled in
  └── +not-found          any unknown address
*/
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTransactionsStore } from '@/store/transactions-store';

// When the app is opened directly on e.g. /new-transaction, put the tabs underneath it.
export const unstable_settings = {
  anchor: '(tabs)',
};

// The root layout wraps every screen.
export default function RootLayout() {
  const headerOptions = useHeaderOptions();
  const load = useTransactionsStore((state) => state.load);

  // Load the transactions ONCE, when the app starts. An action never changes,
  // so this effect does not run again.
  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      {/* "auto" = dark status bar icons in light mode, light icons in dark mode */}
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        {/* the tabs have their own headers inside, so no header here (else we'd see two) */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: 'About' }} />
        {/* presentation: 'modal' = slides up from the bottom, over the tab bar */}
        <Stack.Screen
          name="new-transaction"
          options={{ presentation: 'modal', title: 'New transaction' }}
        />
        <Stack.Screen
          name="edit-transaction/[id]"
          options={{ presentation: 'modal', title: 'Edit transaction' }}
        />
      </Stack>
    </>
  );
}
