import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

export const Container = styled.View`
  flex: 1;
`;

export const CategoryHeader = styled.View`
  background: ${Colors.grey2};
  padding: 10px 16px;
`;

export const CategoryTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: ${Colors.grey5};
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
  flex-direction: column;
  align-items: flex-start;
`;

export const ProductName = styled.Text`
  flex: 1;
  font-size: 16px;
  font-weight: bold;
  color: ${Colors.grey5};
`;

export const ProductDetails = styled.Text`
  font-size: 14px;
  color: ${Colors.grey4};
  margin-top: 4px;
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
export const RowTop = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const ControlsRow = styled.View`
  flex-direction: row;

  align-items: center;
  margin-top: 18px;
`;
export const ControlsGroup = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-evenly;
`;

export const QuantityControls = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const QuantityText = styled.Text`
  font-size: 16px;
  font-weight: bold;
  margin-horizontal: 8px;
  color: ${Colors.grey5};
`;

export const IconButton = styled.TouchableOpacity``;
