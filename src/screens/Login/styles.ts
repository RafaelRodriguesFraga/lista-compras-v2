// src/screens/Login/styles.ts
import styled from "styled-components/native";
import { Colors } from "../../shared/colors"; // 1. Importando suas cores diretamente

type SocialButtonProps = {
  backgroundColor?: string;
};

export const Container = styled.View`
  flex: 1;
  background-color: ${Colors.white};
`;

export const Content = styled.ScrollView.attrs({
  contentContainerStyle: {
    flexGrow: 1,
    justifyContent: "center",
  },
  keyboardShouldPersistTaps: "handled",
})`
  padding: 0 24px;
`;

// 2. Componente para a Logo que você pediu
export const Logo = styled.Image.attrs({
  resizeMode: "contain",
})`
  width: 150px;
  height: 150px;
  align-self: center;
  margin-bottom: 24px;
`;

export const InputContainer = styled.View`
  margin-bottom: 16px;
`;

export const ForgotPasswordButton = styled.TouchableOpacity`
  align-self: flex-start;
  margin-bottom: 24px;
`;

export const ForgotPasswordButtonText = styled.Text`
  font-size: 14px;
  color: ${Colors.grey4};
  font-weight: bold;
`;

export const RegisterButton = styled.TouchableOpacity`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-top: 24px;
`;

export const RegisterButtonText = styled.Text`
  font-size: 16px;
  color: ${Colors.grey4};
`;

export const RegisterButtonTextBold = styled(RegisterButtonText)`
  font-weight: bold;
  margin-left: 5px;
`;

export const DividerContainer = styled.View`
  flex-direction: row;
  align-items: center;
  margin: 24px 0;
`;

export const Line = styled.View`
  flex: 1;
  height: 1px;
  background-color: ${Colors.grey2};
`;

export const DividerText = styled.Text`
  color: ${Colors.grey4};
  font-weight: bold;
  font-size: 14px;
  margin: 0 16px;
`;

export const SocialLoginContainer = styled.View`
  flex-direction: row;
  justify-content: center;
  gap: 24px;
`;

export const SocialButton = styled.TouchableOpacity`
  width: 56px;
  height: 56px;
  border-radius: 28px;
  justify-content: center;
  align-items: center;
  background-color: ${({ backgroundColor }: SocialButtonProps) => backgroundColor || "#ccc"};
`;
