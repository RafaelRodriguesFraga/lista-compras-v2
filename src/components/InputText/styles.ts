import { TextInput, TextInputProps } from "react-native";

import styled from "styled-components/native";
import { Colors } from "../../shared/colors";

export const InputContainer = styled.SafeAreaView`
  height: 55px;
  background-color: ${Colors.white};
  flex-direction: row;
  border-radius: 8px;
  border-width: 1px;
  border-color: ${Colors.grey2};
  padding-left: 10px;
  align-items: center;
`;

export const Input = styled.TextInput`
  color: ${Colors.grey5};
  padding-left: 10px;
  font-size: 16px;
  flex: 1;
`;

export const ShowHidePasswordButton = styled.TouchableOpacity`
  padding-right: 10px;
  position: absolute;
  right: 0;
`;
