import { Stack } from "expo-router";
import React from "react";

const TopHotStackLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="tophot" />
    </Stack>
  );
};

export default TopHotStackLayout;
