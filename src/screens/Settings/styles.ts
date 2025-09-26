import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

export const ScreenContainer = styled.ScrollView`
  flex: 1;
  background-color: #f5f5f5;
`;

export const UserInfoCard = styled.View`
  background-color: ${Colors.white};
  padding: 24px;
  align-items: center;
  border-bottom-width: 1px;
  border-bottom-color: ${Colors.grey1};
`;

export const UserAvatar = styled.View`
  width: 80px;
  height: 80px;
  border-radius: 40px;
  background-color: ${Colors.green1};
  justify-content: center;
  align-items: center;
  margin-bottom: 12px;
`;

export const UserInitial = styled.Text`
  color: ${Colors.white};
  font-size: 32px;
  font-weight: bold;
`;

export const UserEmail = styled.Text`
  font-size: 16px;
  color: ${Colors.grey5};
  font-weight: bold;
`;

export const SettingsGroup = styled.View`
  margin-top: 24px;
`;

export const SettingsItem = styled.TouchableOpacity`
  background-color: ${Colors.white};
  padding: 16px 20px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border-bottom-width: 1px;
  border-bottom-color: ${Colors.grey1};
`;

export const SettingsItemContent = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const SettingsItemTextContainer = styled.View`
  margin-left: 16px;
`;

export const SettingsTitle = styled.Text`
  font-size: 16px;
  color: ${Colors.grey5};
`;

export const SettingsSubtitle = styled.Text`
  font-size: 12px;
  color: ${Colors.grey4};
  margin-top: 2px;
`;

export const DangerText = styled(SettingsTitle)`
  color: ${Colors.red1};
`;
