// src/components/Button/styles.ts
import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

// 1. Adicionamos a prop 'disabled' para que o styled-component possa usá-la
type ButtonStyleProps = {
  disabled?: boolean;
};

export const Button = styled.TouchableOpacity<ButtonStyleProps>`
  height: 50px;
  background-color: ${Colors.green1};

  border-radius: 8px;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 0 20px;
  margin-top: 20px;
`;

export const ButtonText = styled.Text`
  font-size: 20px;
  color: ${Colors.white};
  font-weight: bold;
`;
