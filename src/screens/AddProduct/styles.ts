import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

export const ScreenContainer = styled.ScrollView.attrs(() => ({
  contentContainerStyle: {
    paddingBottom: 40,
  },
}))`
  flex: 1;
  background-color: #f5f5f5;
  padding: 20px;
`;

export const FormSection = styled.View`
  margin-bottom: 24px;
`;

export const PickerContainer = styled.View`
  background-color: ${Colors.white};
  border-radius: 8px;
  border-width: 1px;
  border-color: ${Colors.grey2};
  margin-top: 8px; /* Espaço depois do Label */
`;

export const ScanButton = styled.TouchableOpacity`
  background-color: ${Colors.grey1};
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  border: 2px dashed ${Colors.grey2};
`;

export const ScanButtonText = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: ${Colors.grey5};
  margin-left: 12px;
`;
