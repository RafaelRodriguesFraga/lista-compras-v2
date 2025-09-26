import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

export const ScreenContainer = styled.View`
  flex: 1;
  background-color: #f5f5f5;
`;

export const FormContainer = styled.View`
  padding: 16px;
`;

export const FormSection = styled.View`
  margin-bottom: 16px;
`;

export const LoginLinkContainer = styled.TouchableOpacity`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-top: 24px;
`;

export const LoginLinkText = styled.Text`
  font-size: 16px;
  color: ${Colors.grey4};
`;

export const LoginLinkTextBold = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: ${Colors.green1};
  margin-left: 5px;
`;
