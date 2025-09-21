import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { useAuthRedirect } from "../src/hooks/useAuthRedirect";
import { useRouter } from "expo-router";

export default function InitialScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" />
    </View>
  );
}
