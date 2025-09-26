import styled from "styled-components/native";
import { Dimensions } from "react-native";
import { Colors } from "../../shared/colors";

const cardWidth = Dimensions.get("window").width / 2 - 24;

export const CardContainer = styled.View`
  width: ${cardWidth}px;
  background-color: ${Colors.grey1};
  padding: 15px;
  border-radius: 10px;
  margin: 8px;
  justify-content: space-between;
`;

export const TopSection = styled.View`
  align-items: center;
  margin-bottom: 12px;
`;

export const ImageContainer = styled.View`
  width: 80px;
  height: 80px;
  margin-bottom: 8px;
  justify-content: center;
  align-items: center;
`;

export const ProductImage = styled.Image`
  width: 100%;
  height: 100%;
`;

export const ProductText = styled.Text.attrs({ numberOfLines: 2 })`
  font-weight: bold;
  font-size: 15px;
  color: ${Colors.grey5};
  text-align: center;
  min-height: 36px; /* Garante que o nome do produto tenha espaço */
`;

export const ProductName = styled.Text.attrs({ numberOfLines: 2 })`
  font-weight: bold;
  font-size: 15px;
  color: ${Colors.black}; /* Cor do seu original */
  text-align: center;
  min-height: 36px;
`;

export const InputAndCounterContainer = styled.View`
  width: 100%;
  align-items: center;
  margin-top: 15px;
`;

export const CounterContainer = styled.View`
  flex-direction: row;
  width: 100%;
  height: 35px; /* Altura do seu original */
  border-radius: 7px;
  overflow: hidden;
  background-color: ${Colors.white}; /* Fundo branco para o container */
`;

export const CounterButton = styled.TouchableOpacity`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

export const CounterButtonText = styled.Text`
  font-size: 16px;
  color: ${Colors.black};
  font-weight: bold;
`;

export const QuantityDisplay = styled.View`
  width: 46px;
  justify-content: center;
  align-items: center;
  background-color: ${Colors.green7};
`;

export const QuantityText = styled.Text`
  font-size: 16px;
  color: ${Colors.white};
`;

export const InputPrice = styled.TextInput`
  border: 1px solid ${Colors.grey2};
  font-size: 16px;
  color: ${Colors.black};
  border-radius: 5px;
  background-color: ${Colors.white};
  padding: 10px;
  text-align: center;
  width: 100%;
  margin-top: 15px;
  height: 40px;
  
`;

export const ActionButtonsContainer = styled.View`
  flex-direction: row;
  justify-content: space-around; /* Como no seu original */
  align-items: center;
  margin-top: 20px;
`;

export const AddButton = styled.TouchableOpacity`
  width: 40px; /* Tamanho ajustado para ícone */
  height: 40px;
  border-radius: 20px;
  align-items: center;
  justify-content: center;
  background-color: ${Colors.green6};
`;

export const EditButton = styled.TouchableOpacity`
  width: 40px;
  height: 40px;
  border-radius: 20px;
  align-items: center;
  justify-content: center;
  background-color: ${Colors.yellow1};
`;
