import HomeTabIcon from "@/components/navigationTabs/home";
import RadioTabIcon from "@/components/navigationTabs/radio";
import SettingsTabIcon from "@/components/navigationTabs/settings";
import TopHotTabIcon from "@/components/navigationTabs/tophot";
import ZarpTabIcon from "@/components/navigationTabs/zarp";
import { Tabs } from "expo-router";
import React from "react";
import { useColorScheme } from "react-native";

const AppLayout = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: "absolute",
          bottom: 25,
          left: 20,
          right: 20,
          elevation: 5,
          marginHorizontal: 30,
          backgroundColor: isDark ? "#000C1A" : "#1111",
          borderRadius: 40,
          paddingTop: 15,
          paddingBottom: 15,
          height: 70,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 5 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
        },
        tabBarItemStyle: {
          justifyContent: "center",
          alignItems: "center",
        },
      }}
    >
      <Tabs.Screen
        name="(home)"
        options={{
          tabBarIcon: ({ focused }) => <HomeTabIcon focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="(tophot)"
        options={{
          tabBarIcon: ({ focused }) => <TopHotTabIcon focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="(radio)"
        options={{
          tabBarIcon: ({ focused }) => <RadioTabIcon focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="(zarp)"
        options={{
          tabBarIcon: ({ focused }) => <ZarpTabIcon focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="(settings)"
        options={{
          tabBarIcon: ({ focused }) => <SettingsTabIcon focused={focused} />,
        }}
      />
    </Tabs>
  );
};

export default AppLayout;
