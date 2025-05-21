import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "./globals.css";
export default function RootLayout() {
  return (
    <>

        <StatusBar hidden={true} />

      <Stack>
        <Stack.Screen 
          name="(tabs)" 
          options={{ headerShown: false, animation: "fade" }}
        />
        <Stack.Screen 
          name="onboarding" 
          options={{ headerShown: false, animation: "fade" }} 
        />
        <Stack.Screen 
          name="new" 
          options={{ presentation: "modal", title: "New Plant" }} 
        />
      </Stack>
    </>
  );
}
