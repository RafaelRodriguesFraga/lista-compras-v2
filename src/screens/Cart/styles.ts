import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

export const ScreenContainer = styled.View`
  flex: 1;
  background-color: #f5f5f5;
`;

export const SummaryContainer = styled.View`
  background-color: ${Colors.white};
  padding: 16px;
  border-bottom-width: 1px;
  border-bottom-color: ${Colors.grey1};
`;

export const SummaryRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const SummaryLabel = styled.Text`
  font-size: 18px;
  color: ${Colors.grey4};
  font-weight: bold;
`;

export const SummaryValue = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: ${Colors.grey5};
`;

export const TotalValue = styled(SummaryValue)`
  font-size: 16px;
  color: ${Colors.green1};
  margin-top: 8px;
`;

export const ProductItemContainer = styled.View`
  background-color: ${Colors.white};
  padding: 16px;
  flex-direction: row;
  align-items: center;
  border-bottom-width: 1px;
  border-bottom-color: ${Colors.grey1};
`;

export const ProductImage = styled.Image`
  width: 50px;
  height: 50px;
  border-radius: 8px;
  margin-right: 12px;
`;

export const ProductInfo = styled.View`
  flex: 1;
`;

export const ProductName = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: ${Colors.grey5};
`;

export const ProductDetails = styled.Text`
  font-size: 14px;
  color: ${Colors.grey4};
  margin-top: 4px;
`;

export const ActionButtons = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const IconButton = styled.TouchableOpacity`
  padding: 8px;
  margin-left: 8px;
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

export const BudgetContainer = styled.View`
  margin-top: 16px;
`;

export const BudgetLabelRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

export const BudgetLabel = styled.Text`
  font-size: 18px;
  color: ${Colors.grey4};
  font-weight: bold;
`;

export const BudgetProgressText = styled.Text`
  font-size: 14px;
  font-weight: bold;
  color: ${Colors.grey5};
  margin-left: 12px; /* Espaço entre a barra e o texto */
  min-width: 10px; /* Garante espaço para "100%" */
  text-align: right;
`;

export const BudgetRemaining = styled.Text`
  font-size: 14px;
  font-weight: bold;
  color: ${Colors.grey5};
`;

export const ProgressBarRow = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const ProgressBarBackground = styled.View`
  height: 10px;
  width: 100%;
  border-radius: 5px;
  overflow: hidden;
`;

export const ProgressBarFill = styled.View<{ width: number; color: string }>`
  height: 100%;
  width: ${({ width }) => width}%;
  background-color: ${({ color }) => color};
  border-radius: 5px;
`;
