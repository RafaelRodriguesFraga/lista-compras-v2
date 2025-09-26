import { Stack } from "expo-router";
import Header from "../../src/components/Header";

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen
        name="register"
        options={{
          headerShown: true,
          header: () => <Header headerText="Cadastrar" />,
        }}
      />
      <Stack.Screen
        name="forgot-password"
        options={{
          headerShown: true,
          header: () => <Header headerText="Esqueci Minha Senha" />,
        }}
      />
    </Stack>
  );
}
