import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

export const ScreenContainer = styled.View`
  flex: 1;
  background-color: #f5f5f5;
  padding: 24px;
`;

export const InfoText = styled.Text`
  font-size: 16px;
  color: ${Colors.grey4};
  line-height: 24px;
  margin-bottom: 24px;
`;

export const FormSection = styled.View`
  margin-bottom: 16px;
`;
