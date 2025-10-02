import { Tabs } from "expo-router";
import TabBar from "../../src/components/TabBar";
import Header from "../../src/components/Header";

export default function AppLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{
        headerShown: true, // Vamos esconder o header padrão por enquanto
        header: (props) => (
          <Header headerText={props.options.title as string} />
        ),
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          header: () => <Header isHomeHeader />,
        }}
      />

      <Tabs.Screen
        name="lists"
        options={{
          title: "Suas Listas",
        }}
      />

      <Tabs.Screen
        name="products"
        options={{
          title: "Produtos",
        }}
      />

      <Tabs.Screen
        name="cart"
        options={{
          title: "Carrinho",
        }}
      />

      <Tabs.Screen
        name="reports"
        options={{
          title: "Relatório",
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: "Configurações",
        }}
      />
    </Tabs>
  );
}
