// app/index.tsx
import { View, ActivityIndicator } from "react-native";
import { useAuthRedirect } from "../src/hooks/useAuthRedirect";

export default function InitialScreen() {
  const { loading } = useAuthRedirect();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }
  return null;
}
