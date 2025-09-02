import { chartHtml } from "@/constants/chart";
import React from "react";
import { StatusBar, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

export default function Radio() {
  const colorScheme = useColorScheme();
  return (
    <>
      <StatusBar
        barStyle={colorScheme === "dark" ? "light-content" : "dark-content"}
        backgroundColor={colorScheme === "dark" ? "#1f2937" : "#1f2937"}
      />
      <SafeAreaView className="flex-1 bg-black dark:bg-black">
        <WebView
          originWhitelist={["*"]}
          source={{ html: chartHtml }}
          style={{ flex: 1, backgroundColor: "black" }}
        />
      </SafeAreaView>
    </>
  );
}
