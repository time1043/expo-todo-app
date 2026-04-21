import { ConvexProvider, ConvexReactClient } from 'convex/react';
import { Stack } from 'expo-router';

import { ThemeProvider } from '@/hooks/useTheme';

// https://docs.convex.dev/quickstart/react-native
const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!, {
  unsavedChangesWarning: false,
});

export default function RootLayout() {
  // https://docs.expo.dev/router/advanced/stack/
  return (
    <ConvexProvider client={convex}>
      <ThemeProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
        </Stack>
      </ThemeProvider>
    </ConvexProvider>
  );
}
