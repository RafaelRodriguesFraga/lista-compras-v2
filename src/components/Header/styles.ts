import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

export const HomeHeaderContainer = styled.View`
padding: 20px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const HomeTitleContaner = styled.View``;

export const HeaderTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: ${Colors.black};
`;

export const HeaderSubtitle = styled.Text`
  font-size: 25px;
  font-weight: bold;
  color: ${Colors.green5};
`;

export const LogoutIcon = styled(Icon)`
  margin-right: 5px;
  font-size: 28px;
  color: ${Colors.grey4};
`;

export const HeaderContainer = styled.View`
  padding: 20px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const TitleBackButtonContainer = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const BackButton = styled.TouchableOpacity``;

export const HeaderText = styled.Text`
  font-size: 23px;
  font-weight: bold;
  color: ${Colors.green5};
  margin-right: 20px;
  margin-left: 20px;
`;

export const BackIcon = styled(LogoutIcon)`
  margin-right: 5px;
  font-size: 28px;
  color: ${Colors.grey4};
`;

export const LogoutButton = styled.TouchableOpacity``;
