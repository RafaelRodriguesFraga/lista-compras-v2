import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

export const ScreenContainer = styled.View.attrs(() => ({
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

export const ScanSection = styled.View`
  margin-bottom: 30px;
`;


// O label "Comece por aqui"
export const ScanLabel = styled.Text`
  font-size: 16px;
  color: ${Colors.grey4};
  margin-bottom: 8px;
`;

// O novo botão, com visual de "card de ação"
export const ScanButton = styled.TouchableOpacity`
  background-color: ${Colors.green1};
  border-radius: 12px;
  padding: 16px;
  flex-direction: row;
  align-items: center;
  border: 1px solid ${Colors.green1};
`;

export const ScanButtonText = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: ${Colors.white};
  margin-left: 12px;
`;

export const Divider = styled.View`
  height: 1px;
  background-color: ${Colors.grey2};
  width: 100%;
  margin-bottom: 20px;
`;

export const ImageContainer = styled.View`
  align-items: center;
  margin-bottom: 24px;
`;

export const ProductImage = styled.Image`
  width: 120px;
  height: 120px;
  border-radius: 12px;
  background-color: ${Colors.grey1};
  border: 1px solid ${Colors.grey2};
`;