import React, { useState, useMemo } from "react";
import { View, Alert, ActivityIndicator, ToastAndroid } from "react-native";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import auth from "@react-native-firebase/auth";

import * as S from "./styles";
import { Colors } from "../../shared/colors";
import { useAuth } from "../../hooks/useAuth";
import Modal from "../../components/Modal";
import { showToast } from "../../shared/functions";

const SettingsScreen = () => {
  const { user } = useAuth(); // Usando nosso hook para pegar o usuário
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogout = () => {
    Alert.alert("Sair", "Tem certeza que deseja fazer logout?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Sair", style: "destructive", onPress: () => auth().signOut() },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "Excluir Conta",
      "Esta ação é irreversível. Todos os seus dados, incluindo listas e produtos, serão perdidos. Deseja continuar?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir Minha Conta",
          style: "destructive",
          onPress: async () => {
            setLoading(true);
            try {
              await user?.delete();
              showToast("Conta excluída com sucesso.", ToastAndroid.LONG);
            } catch (error: any) {
              if (error.code === "auth/requires-recent-login") {
                Alert.alert(
                  "Ação Requer Segurança",
                  "Para excluir sua conta, você precisa fazer login novamente. Por favor, saia e entre no app mais uma vez antes de tentar."
                );
              } else {
                showToast("Erro ao excluir a conta.", ToastAndroid.LONG);
                console.error(error);
              }
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  // Usamos useMemo para não recriar a lista em toda renderização
  const settingsOptions = useMemo(
    () => [
      {
        key: "about",
        title: "Sobre o App",
        subtitle: "Versão e informações",
        icon: "information-outline",
        onPress: () => setShowAboutModal(true),
      },
      {
        key: "logout",
        title: "Sair",
        subtitle: "Fazer logout do aplicativo",
        icon: "logout",
        onPress: handleLogout,
      },
      {
        key: "delete",
        title: "Excluir Conta",
        subtitle: "Esta ação é permanente",
        icon: "trash-can-outline",
        onPress: handleDeleteAccount,
        isDanger: true,
      },
    ],
    []
  );

  if (loading) {
    return (
      <ActivityIndicator
        style={{ flex: 1 }}
        size="large"
        color={Colors.green1}
      />
    );
  }

  return (
    <S.ScreenContainer>
      <Modal
        visible={showAboutModal}
        showModal={setShowAboutModal}
        headerTitle="Sobre o App"
      >
        <S.SettingsTitle style={{ lineHeight: 22 }}>
          Este App foi desenvolvido em React Native com o intuito de aprender
          mais sobre programação e ajudar algumas pessoas próximas.
        </S.SettingsTitle>
        <S.SettingsTitle style={{ fontWeight: "bold", marginTop: 10 }}>
          Feito por Rafael Fraga
        </S.SettingsTitle>
      </Modal>

      <S.UserInfoCard>
        <S.UserAvatar>
          <S.UserInitial>{user?.email?.[0].toUpperCase()}</S.UserInitial>
        </S.UserAvatar>
        <S.UserEmail>{user?.email}</S.UserEmail>
      </S.UserInfoCard>

      <S.SettingsGroup>
        {settingsOptions.map((item) => (
          <S.SettingsItem key={item.key} onPress={item.onPress}>
            <S.SettingsItemContent>
              <Icon
                name={item.icon}
                size={24}
                color={item.isDanger ? Colors.red1 : Colors.green1}
              />

              <S.SettingsItemTextContainer>
                {item.isDanger ? (
                  <S.DangerText>{item.title}</S.DangerText>
                ) : (
                  <S.SettingsTitle>{item.title}</S.SettingsTitle>
                )}
                <S.SettingsSubtitle>{item.subtitle}</S.SettingsSubtitle>
              </S.SettingsItemTextContainer>
            </S.SettingsItemContent>

            <Icon name="chevron-right" size={24} color={Colors.grey2} />
          </S.SettingsItem>
        ))}
      </S.SettingsGroup>
    </S.ScreenContainer>
  );
};

export default SettingsScreen;
