import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

export const ScreenContainer = styled.ScrollView.attrs({
  contentContainerStyle: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
})`
  background-color: "#f5f5f5";
`;

export const Title = styled.Text`
  font-size: 26px;
  font-weight: bold;
  color: ${Colors.grey5};
  margin-bottom: 24px;
`;

export const ChartContainer = styled.View`
  background-color: ${Colors.white};
  border-radius: 16px;
  padding: 16px;
  align-items: center;
  elevation: 3;
`;

export const ChartTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: ${Colors.grey5};
  margin-bottom: 16px;
`;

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
