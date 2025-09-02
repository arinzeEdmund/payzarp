import { Stack } from "expo-router";
import React from "react";

const ZarpStackLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="zarp" />
    </Stack>
  );
};

export default ZarpStackLayout;
