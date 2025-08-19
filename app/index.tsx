import { WebView } from "react-native-webview";
import Constants from "expo-constants";
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCallback, useEffect, useState } from "react";
import * as SplashScreen from "expo-splash-screen";
import images from "@/constants/images";
import "./globals.css";

export default function App() {
  const colorScheme = useColorScheme();
  const [webViewLoaded, setWebViewLoaded] = useState(false);
  const [showLoadingIndicator, setShowLoadingIndicator] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);
  const [canHideSplash, setCanHideSplash] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoadingIndicator(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Minimum 7-second timer
  useEffect(() => {
    const minTimer = setTimeout(() => {
      setMinTimeElapsed(true);
    }, 7000);

    return () => clearTimeout(minTimer);
  }, []);

  // Only allow hiding splash when both conditions are met
  useEffect(() => {
    if (webViewLoaded && minTimeElapsed) {
      setCanHideSplash(true);
    }
  }, [webViewLoaded, minTimeElapsed]);

  // Fallback timeout to hide splash if WebView doesn't load
  // useEffect(() => {
  //   const fallbackTimer = setTimeout(() => {
  //     console.log("Fallback timeout: hiding splash screen after 10 seconds");
  //     setWebViewLoaded(true);
  //     SplashScreen.hideAsync();
  //   }, 10000);

  //   return () => clearTimeout(fallbackTimer);
  // }, []);

  // Consider loaded when progress reaches 100% or after a short delay
  // useEffect(() => {
  //   if (loadingProgress >= 1.0 && !webViewLoaded) {
  //     console.log("WebView reached 100% progress, considering it loaded");
  //     const progressTimer = setTimeout(() => {
  //       setWebViewLoaded(true);
  //     }, 10000); // Wait 2 seconds after 100% progress

  //     return () => clearTimeout(progressTimer);
  //   }
  // }, [loadingProgress, webViewLoaded]);

  // const handleLoadStart = () => {
  //   console.log("WebView loading started");
  //   setWebViewLoaded(false);
  // };

  const handleLoadEnd = () => {
    console.log("WebView loading ended successfully");
    setWebViewLoaded(true);
  };

  // const handleLoadProgress = (progress: any) => {
  //   const progressValue = progress.nativeEvent.progress;
  //   console.log("WebView loading progress:", progressValue);
  //   setLoadingProgress(progressValue);
  // };

  const handleError = (error: any) => {
    console.log("WebView error:", error);
    // If there's an error, still hide splash after 5 seconds
    setTimeout(() => {
      setWebViewLoaded(true);
      SplashScreen.hideAsync();
    }, 5000);
  };

  const handleHttpError = (error: any) => {
    console.log("WebView HTTP error:", error);
    setTimeout(() => {
      setWebViewLoaded(true);
      SplashScreen.hideAsync();
    }, 5000);
  };

  // Hide splash when both conditions are met
  useEffect(() => {
    if (canHideSplash) {
      SplashScreen.hideAsync();
    }
  }, [canHideSplash]);

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
      ]}
    >
      <WebView
        style={styles.webview}
        source={{ uri: "https://katundu-app.vercel.app/" }}
        scalesPageToFit={false}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        allowsFullscreenVideo={true}
        // onLoadStart={handleLoadStart}
        onLoadEnd={handleLoadEnd}
        // onLoadProgress={handleLoadProgress}
        onError={handleError}
        onHttpError={handleHttpError}
        startInLoadingState={true}
        mixedContentMode="compatibility"
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
      />
      {!canHideSplash && (
        <View style={styles.splashOverlay}>
          <View className="mb-24 h-60 max-w-[390px]">
            <Image
              source={images.splashIcon}
              className="max-h-[300px] max-w-[300px]"
              resizeMode="contain"
            />
          </View>

          <View className="my-4 max-h-[90px] max-w-[320px]">
            <Image
              source={images.wordmark}
              className="max-h-[90px] max-w-[320px]"
              resizeMode="contain"
            />
          </View>
          <Text className="text-center text-2xl font-[900] text-[#4D5DFA]">
            Your perfect logistics partner
          </Text>
          {showLoadingIndicator && (
            <View className="mt-8">
              <ActivityIndicator size="large" color="#4D5DFA" />
            </View>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
  webview: {
    flex: 1,
    backgroundColor: "transparent",
  },
  splashOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    gap: 16,
  },
});
9;
