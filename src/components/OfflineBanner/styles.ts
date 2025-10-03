import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

export const BannerContainer = styled.View`
  background-color: ${Colors.grey5};
  flex-direction: row;
  align-items: center;
  z-index: 999;
  justify-content: center;
`;

export const BannerText = styled.Text`
  color: ${Colors.white};
  font-weight: bold;
  font-size: 14px;
  margin-left: 12px;
`;
