// app/_layout.tsx
import "../global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { DappProviders } from "../src/providers/DappProviders";

export default function RootLayout() {
  return (
    <DappProviders>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade",
          presentation: "card",
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="home" options={{ headerShown: false }} />
        <Stack.Screen name="auth-callback.web" options={{ headerShown: false }} />
      </Stack>
    </DappProviders>
  );
}
