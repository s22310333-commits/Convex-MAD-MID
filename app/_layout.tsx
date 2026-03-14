import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ConvexProvider, ConvexReactClient } from "convex/react";

// Inisialisasi Convex Client menggunakan URL yang di-generate otomatis di file .env.local
const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!, {
  unsavedChangesWarning: false,
});

export default function RootLayout() {
  return (
    // Bungkus seluruh aplikasi dengan ConvexProvider
    <ConvexProvider client={convex}>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="attendance" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="lms" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="pre-registration" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="digital-id" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="notifications" options={{ animation: 'slide_from_right' }} />
      </Stack>
    </ConvexProvider>
  );
}

//yudi