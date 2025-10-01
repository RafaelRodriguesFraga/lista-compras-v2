import React, { useEffect, useState } from "react";
import { Keyboard, View } from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import Icon from "@expo/vector-icons/FontAwesome";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Colors } from "../../shared/colors";
import * as S from "./styles";
import { useRouter, useSegments } from "expo-router";

const TabBar = ({ state, navigation }: BottomTabBarProps) => {
  const [visible, setVisible] = useState(true);
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const segments = useSegments();
  const activeTabName = segments[segments.length - 1] || "home";

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () =>
      setVisible(false)
    );
    const hideSubscription = Keyboard.addListener("keyboardDidHide", () =>
      setVisible(true)
    );

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  if (!visible) {
    return <View />;
  }

  const tabs = [
    { name: "home", text: "Home", icon: "home" },
    { name: "lists", text: "Listas", icon: "list" },
    { name: "products", text: "Produtos", icon: "shopping-bag" },
    { name: "cart", text: "Carrinho", icon: "shopping-cart" },
    { name: "reports", text: "Relatório", icon: "line-chart" },
    { name: "settings", text: "Configs", icon: "cog" },
  ];

  return (
    <S.TabContainer insetBottom={insets.bottom}>
      {tabs.map((tab, index) => {
        const isActive = activeTabName === tab.name;
        return (
          <S.TabItem key={tab.name} onPress={() => router.navigate(tab.name)}>
            <Icon
              name={tab.icon}
              size={20}
              color={Colors.white}
              style={{ opacity: isActive ? 1 : 0.5 }}
            />
            <S.TabText style={{ opacity: isActive ? 1 : 0.5 }}>
              {tab.text}
            </S.TabText>
          </S.TabItem>
        );
      })}
    </S.TabContainer>
  );
};

export default TabBar;
