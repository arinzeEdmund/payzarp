import React from "react";
import {
  StatusBar,
  View,
} from "react-native";

export default function HomeScreen() {
  return (
    <View className="bg-white">
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      
    </View>
  );
}
