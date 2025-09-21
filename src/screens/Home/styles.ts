import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

export const Container = styled.View`
  flex: 1;`;


export const ScrollViewContainer = styled.ScrollView.attrs({
  contentContainerStyle: {
    padding: 20,
    flex: 1,
  },
})``;

export const TitleContainer = styled.View`
  margin-bottom: 24px;
  justify-content: center;
`;

export const Title = styled.Text`
  font-size: 26px;
  font-weight: bold;
  color: ${Colors.grey5};
`;

export const Subtitle = styled.Text`
  font-size: 16px;  
  color: ${Colors.grey4};
  margin-top: 4px;
`;

export const CardContent = styled.View`
  flex: 1;
  justify-content: center;
`;

export const Card = styled.TouchableOpacity`
  background-color: ${Colors.white};
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 16px;
  flex-direction: row;
  align-items: center;
  elevation: 3;
`;

export const CardIconContainer = styled.View`
  background-color: ${Colors.green4};
  padding: 12px;
  border-radius: 8px;
  margin-right: 16px;
`;

export const CardTextContainer = styled.View`
  flex: 1;
`;

export const CardTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: ${Colors.grey5};
`;

export const CardDescription = styled.Text`
  font-size: 14px;
  color: ${Colors.grey4};
  margin-top: 4px;
`;
