import { Ionicons } from "@expo/vector-icons";
import { StyledComponent } from "nativewind";
import React from "react";
import { View } from "react-native";

interface SettingsTabIconProps {
  focused: boolean;
}

const SettingsTabIcon: React.FC<SettingsTabIconProps> = ({ focused }) => {
  return (
    <View
      style={{
        alignItems: "center",
      }}
    >
      <View className={`items-center w-10 h-10 rounded-full justify-center items-center ${focused ? "bg-primaryColor" : "bg-black"}`}>
        <StyledComponent
             component={Ionicons}
             name={"settings"}
          className={`${
            focused ? "text-black" : "text-gray-400 dark:text-white"
          } `}
          size={17}
        />
      </View>
    </View>
  );
};

export default SettingsTabIcon;



