import React, { useState } from "react";
import { View, ActivityIndicator, Alert, ToastAndroid } from "react-native";
import { useRouter } from "expo-router";

import { getAuth, sendPasswordResetEmail } from "@react-native-firebase/auth";

import * as S from "./styles";
import { Colors } from "../../shared/colors";
import { showToast } from "../../shared/functions";
import Button from "../../components/Button";
import Label from "../../components/Label";
import InputText from "../../components/InputText";

const auth = getAuth();

const ForgotPasswordScreen = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendEmail = async () => {
    if (!email.trim()) {
      return showToast("Por favor, insira seu e-mail", ToastAndroid.SHORT);
    }

    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);

      Alert.alert(
        "E-mail Enviado",
        `Um link para redefinir sua senha foi enviado para ${email}. Verifique sua caixa de entrada e spam.`,
        [{ text: "OK", onPress: () => router.back() }]
      );
    } catch (error: any) {
      let message = "Ocorreu um erro. Tente novamente.";

      if (error.code === "auth/user-not-found") {
        message = "Nenhum usuário encontrado com este e-mail.";
      } else if (error.code === "auth/invalid-email") {
        message = "O formato do e-mail é inválido.";
      }
      showToast(message, ToastAndroid.SHORT);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <S.ScreenContainer>
      <S.InfoText>
        Digite seu e-mail abaixo para receber um link de redefinição de senha.
      </S.InfoText>

      <S.FormSection>
        <Label text="E-mail de cadastro" />
        <InputText
          iconName="email-outline"
          placeholder="Digite seu e-mail"
          placeholderTextColor={Colors.grey3}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
      </S.FormSection>

      <View style={{ marginTop: 16 }} />

      <Button
        buttonText={
          loading ? <ActivityIndicator color={Colors.white} /> : "Enviar E-mail"
        }
        onPress={handleSendEmail}
      />
    </S.ScreenContainer>
  );
};

export default ForgotPasswordScreen;
