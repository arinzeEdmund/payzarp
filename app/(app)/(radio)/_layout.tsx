import { Stack } from "expo-router";
import React from "react";

const RadioStackLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="radio" />
    </Stack>
  );
};

export default RadioStackLayout;
