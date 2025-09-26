// src/screens/Login/index.tsx
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Platform, ToastAndroid } from "react-native";
import {
  getAuth,
  signInWithEmailAndPassword,
} from "@react-native-firebase/auth";

import * as S from "./styles";
import { Colors } from "../../shared/colors";

import Label from "../../components/Label";
import Button from "../../components/Button";
import InputText from "../../components/InputText";
import { showToast } from "../../shared/functions";
import { useRouter } from "expo-router";

const LoginScreen = () => {
  const router = useRouter();

  const auth = getAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = () => router.push("/register");
  const handleForgotPassword = () => router.push("/forgot-password");

  const handleAuthentication = async () => {
    if (!email || !password) {
      return showToast("Todos os campos são obrigatórios", ToastAndroid.SHORT);
    }
    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/home");
    } catch (error: any) {
      switch (error.code) {
        case "auth/invalid-email":
          showToast("O formato do email é inválido", ToastAndroid.SHORT);
          break;

        case "auth/invalid-credential":
          showToast("Usuário não encontrado", ToastAndroid.SHORT);
          break;

        case "auth/user-not-found":
        case "auth/wrong-password":
          showToast("Email ou senha inválidos", ToastAndroid.SHORT);
          break;
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <S.Container>
      <S.Content>
        {/* <S.Logo source={""} /> */}

        <S.InputContainer>
          <Label text="Email" />
          <InputText
            iconName="email-outline"
            iconSize={23}
            iconColor={Colors.grey4}
            placeholder="seuemail@exemplo.com"
            placeholderTextColor={Colors.grey3}
            autoCapitalize="none"
            keyboardType="email-address"
            returnKeyType="next"
            value={email}
            onChangeText={setEmail}
          />
        </S.InputContainer>

        <S.InputContainer>
          <Label text="Senha" />
          <InputText
            iconName="lock-outline"
            iconSize={23}
            iconColor={Colors.grey1}
            placeholder="Digite sua senha"
            placeholderTextColor={Colors.grey3}
            autoCapitalize="none"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </S.InputContainer>

        <S.ForgotPasswordButton onPress={handleForgotPassword}>
          <S.ForgotPasswordButtonText>
            Esqueceu a senha?
          </S.ForgotPasswordButtonText>
        </S.ForgotPasswordButton>

        <Button
          buttonText={
            loading ? (
              <ActivityIndicator size="small" color={Colors.white} />
            ) : (
              "Entrar"
            )
          }
          activeOpacity={0.7}
          onPress={handleAuthentication}
        />

        <S.RegisterButton onPress={handleRegister} activeOpacity={0.7}>
          <S.RegisterButtonText>
            Ainda não possui uma conta?
          </S.RegisterButtonText>
          <S.RegisterButtonTextBold>Registre-se</S.RegisterButtonTextBold>
        </S.RegisterButton>
      </S.Content>
    </S.Container>
  );
};

export default LoginScreen;
