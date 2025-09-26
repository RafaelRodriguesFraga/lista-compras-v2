import React, { useState } from "react";
import { View, ActivityIndicator, ToastAndroid } from "react-native";
import { useRouter } from "expo-router";

import {
  getAuth,
  createUserWithEmailAndPassword,
} from "@react-native-firebase/auth";

import * as S from "./styles";
import { Colors } from "../../shared/colors";
import { showToast } from "../../shared/functions";
import Button from "../../components/Button";
import Label from "../../components/Label";
import InputText from "../../components/InputText";

// Inicialização do Auth (fora do componente)
const auth = getAuth();

const RegisterScreen = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !password || !confirmPassword) {
      return showToast("Todos os campos são obrigatórios", ToastAndroid.SHORT);
    }
    if (password !== confirmPassword) {
      return showToast("As senhas não conferem", ToastAndroid.SHORT);
    }

    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);

      showToast(
        "Usuário cadastrado com sucesso! Faça o login.",
        ToastAndroid.SHORT
      );
      router.back();
    } catch (error: any) {
      let message = "Ocorreu um erro ao tentar o cadastro.";
      switch (error.code) {
        case "auth/email-already-in-use":
          message = "Este e-mail já está em uso.";
          break;
        case "auth/invalid-email":
          message = "O formato do e-mail é inválido.";
          break;
        case "auth/weak-password":
          message = "A senha deve ter no mínimo 6 caracteres.";
          break;
      }
      showToast(message, ToastAndroid.SHORT);
    } finally {
      setLoading(false);
    }
  };

  return (
    <S.ScreenContainer>
      <S.FormContainer>
        <S.FormSection>
          <Label text="Email" />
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

        <S.FormSection>
          <Label text="Senha" />
          <InputText
            iconName="lock-outline"
            placeholder="Senha (Mínimo 6 caracteres)"
            placeholderTextColor={Colors.grey3}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </S.FormSection>

        <S.FormSection>
          <Label text="Confirmar Senha" />
          <InputText
            iconName="lock-check-outline"
            placeholder="Repita a senha"
            placeholderTextColor={Colors.grey3}
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
        </S.FormSection>

        <Button
          buttonText={
            loading ? (
              <ActivityIndicator color={Colors.white} />
            ) : (
              "Finalizar Cadastro"
            )
          }
          onPress={handleRegister}
        />

        <S.LoginLinkContainer onPress={() => router.push("/login")}>
          <S.LoginLinkText>Já possui uma conta?</S.LoginLinkText>
          <S.LoginLinkTextBold>Faça o login</S.LoginLinkTextBold>
        </S.LoginLinkContainer>
      </S.FormContainer>
    </S.ScreenContainer>
  );
};

export default RegisterScreen;
