import { Tabs } from "expo-router";
import { Bookmark, Home, Search, User } from "lucide-react-native";
import React from "react";

const _Layout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#151312", // secondary
          borderTopWidth: 0,
          height: 90,
          paddingTop: 8, // top padding
          paddingBottom: 8, // bottom padding
        },
        tabBarActiveTintColor: "#E50914", // darkAccent
        tabBarInactiveTintColor: "#9CA4AB", // text
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Home color={color} size={focused ? size + 2 : size} />
          ),
        }}
      />

      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Search color={color} size={focused ? size + 2 : size} />
          ),
        }}
      />

      <Tabs.Screen
        name="saved"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Bookmark color={color} size={focused ? size + 2 : size} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <User color={color} size={focused ? size + 2 : size} />
          ),
        }}
      />
    </Tabs>
  );
};

export default _Layout;
