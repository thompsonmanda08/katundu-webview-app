import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import "react-native-reanimated";
import "./globals.css";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  // Don't hide splash screen here - let the WebView handle it
  useEffect(() => {
    if (!loaded) {
      return;
    }
    // Fonts are loaded, but don't hide splash - let WebView loading handle it
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
      <StatusBar
        style="light"
        translucent
        backgroundColor="rgba(0,0,0,0)"
        hidden={false}
      />
    </>
  );
}
