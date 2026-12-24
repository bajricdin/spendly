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
import { useHeaderOptions } from '@/hooks/use-header-options';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const headerOptions = useHeaderOptions();

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* text on the iOS back button */}
        <Stack.Screen
          name="about"
          options={{ title: 'About', headerBackTitle: 'Transactions' }}
        />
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
