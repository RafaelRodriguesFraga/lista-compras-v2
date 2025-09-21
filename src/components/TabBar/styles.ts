import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

type TabBarProps = {
  insetBottom: number;
};

export const TabContainer = styled.View<TabBarProps>`
  height: ${({ insetBottom }: TabBarProps) => 65 + insetBottom}px;
  padding-bottom: ${({ insetBottom }: TabBarProps) => insetBottom}px;
  background-color: ${Colors.green1};
  flex-direction: row;
`;

export const TabItem = styled.TouchableOpacity`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

export const TabText = styled.Text`
  font-size: 12px;
  margin-top: 4px;
  color: ${Colors.white};
`;
