import styled from "styled-components/native";
import { Colors } from "../../shared/colors";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";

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

export const SearchInput = styled.TextInput`
  flex: 1;
  font-size: 18px;
  color: ${Colors.black};
`;

export const CategoryListContainer = styled.View`
  padding-left: 20px;
  margin-top: 16px;
  margin-bottom: 10px;
`;

export const CategoryButton = styled.TouchableOpacity<{ isActive: boolean }>`
  margin-right: 15px;
  padding-bottom: 5px;
  border-bottom-width: ${({ isActive }) => (isActive ? "2px" : "0px")};
  border-bottom-color: ${Colors.green1};
`;

export const CategoryText = styled.Text<{ isActive: boolean }>`
  font-size: 16px;
  font-weight: ${({ isActive }) => (isActive ? "bold" : "normal")};
  color: ${({ isActive }) => (isActive ? Colors.green1 : Colors.grey4)};
`;

export const ProductList = styled.FlatList`
  flex: 1;
  margin-top: 15px;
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
