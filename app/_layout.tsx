import { SplashScreen, Stack, useRouter, useSegments } from "expo-router";
import { use, useEffect } from "react";
import { useAuthRedirect } from "../src/hooks/useAuthRedirect";
import Header from "../src/components/Header";
import { KeyboardProvider } from "react-native-keyboard-controller";

const RootLayout = () => {
  const { loading } = useAuthRedirect();

  useEffect(() => {
    if (!loading) {
      SplashScreen.hideAsync();
    }
  }, [loading]);

  return (
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="add-product" options={{ headerShown: true, header: () => <Header headerText="Adicionar Produto" /> }} />
      </Stack>
  );
};

export default RootLayout;
