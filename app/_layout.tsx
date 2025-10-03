import { SplashScreen, Stack, useRouter, useSegments } from "expo-router";
import { use, useEffect, useState } from "react";
import { useAuthRedirect } from "../src/hooks/useAuthRedirect";
import Header from "../src/components/Header";
import { ThemeProvider } from "styled-components";
import { darkTheme, lightTheme } from "../src/shared/theme";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ActiveListProvider } from "../src/contexts/ActiveListContext";
import * as NavigationBar from "expo-navigation-bar";
import { StatusBar } from "expo-status-bar";
import OfflineBanner from "../src/components/OfflineBanner";
import { useIsConnected } from "../src/hooks/useIsConnected";

const RootLayout = () => {
  const { loading } = useAuthRedirect();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const isConnected = useIsConnected();

  useEffect(() => {
    if (!loading) {
      SplashScreen.hideAsync();
    }
  }, [loading]);

  return (
    <ActiveListProvider>
      <SafeAreaProvider>
        <ThemeProvider theme={isDarkMode ? darkTheme : lightTheme}>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen
              name="add-product"
              options={{
                headerShown: true,
                header: () => <Header headerText="Adicionar Produto" />,
              }}
            />
          </Stack>
        </ThemeProvider>
      </SafeAreaProvider>
      {!isConnected && <OfflineBanner />}
    </ActiveListProvider>
  );
};

export default RootLayout;
