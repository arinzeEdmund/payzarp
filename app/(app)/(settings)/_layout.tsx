import { Stack } from "expo-router";
import React from "react";

const SettingsStackLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="settings" />
    </Stack>
  );
};

export default SettingsStackLayout;
