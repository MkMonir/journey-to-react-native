import { Link } from "expo-router";
import { Text, View } from "react-native";
import "./globals.css";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-5xl font-semibold text-accent">Hello world!</Text>
    </View>
  );
}
