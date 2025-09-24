import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

export const ScreenContainer = styled.View`
  flex: 1;
  background-color: #f5f5f5;
`;
export const SearchContainer = styled.View`
  flex-direction: row;
  height: 50px;
  border-radius: 10px;
  background-color: ${Colors.grey2};
  align-items: center;
  margin-left: 20px;
  margin-right: 20px;
`;

export const SearchIcon = styled(Icon)`
  font-size: 25px;
  color: ${Colors.grey4};
  margin-left: 20px;
`;

export const SearchText = styled.TextInput`
  flex: 1;
  font-size: 18px;
  color: ${Colors.black};
`;

export const ListCard = styled.TouchableOpacity`
  background-color: ${Colors.white};
  margin: 8px 16px;
  border-radius: 12px;
  padding: 16px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  border-left-width: 5px;
  border-left-color: ${({ isActive }) => (isActive ? Colors.green1 : "transparent")};
`;

export const CardHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const NameContainer = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  flex: 1;
  margin-right: 10px;
`;

export const ListName = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: ${Colors.grey5};
  flex: 1;
`;

export const ActionButtons = styled.View`
  flex-direction: row;
`;

export const IconButton = styled.TouchableOpacity`
  padding: 8px;
  margin-left: 8px;
`;

export const ActiveBadge = styled.View`
  background-color: ${Colors.green4};
  padding: 8px;
  border-radius: 12px;
  margin-left: 8px;
  align-self: flex-start;
`;

export const ActiveBadgeText = styled.Text`
  color: ${Colors.green7};
  font-size: 12px;
  font-weight: bold;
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

export const Fab = styled.TouchableOpacity`
  position: absolute;
  bottom: 20px;
  right: 20px;
  width: 60px;
  height: 60px;
  border-radius: 30px;
  background-color: ${Colors.green1};
  justify-content: center;
  align-items: center;
`;
