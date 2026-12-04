import { Stack } from 'expo-router';
import { useHeaderOptions } from '@/hooks/use-header-options';

// The Stack inside the Statistics tab, so this tab has its own header.
export default function StatsLayout() {
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen name="index" options={{ title: 'Statistics' }} />
    </Stack>
  );
}
