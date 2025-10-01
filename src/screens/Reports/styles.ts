import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

export const ScreenContainer = styled.ScrollView``;

export const Title = styled.Text``;

export const ChartContainer = styled.View``;

export const ChartTitle = styled.Text``;

export const EmptyListContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 20px;
  margin-top: 50px;
`;

export const EmptyListText = styled.Text`
  font-size: 16px;
  color: ${Colors.grey4};
  text-align: center;
  margin-top: 16px;
`;
