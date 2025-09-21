// src/components/InputText/index.tsx
import React, { useState, ComponentProps } from "react";
import { TextInputProps } from "react-native";

// 1. Import consistente do Icon e do seu objeto Colors
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import { Colors } from "../../shared/colors";

import * as S from "./styles";

type IconName = ComponentProps<typeof Icon>["name"];

type InputTextProps = {
  iconName?: IconName;
  iconSize?: number;
  iconColor?: string;
} & TextInputProps;

const InputText = ({
  iconName,
  iconSize = 23,
  iconColor = Colors.grey4,
  secureTextEntry,
  ...rest
}: InputTextProps) => {
  const [isSecure, setIsSecure] = useState(secureTextEntry);

  const toggleSecureEntry = () => {
    setIsSecure((previousState) => !previousState);
  };

  return (
    <S.InputContainer>
      {iconName && <Icon name={iconName} size={iconSize} color={iconColor} />}

      <S.Input
        {...rest}
        secureTextEntry={isSecure}
      />

      {secureTextEntry && (
        <S.ShowHidePasswordButton onPress={toggleSecureEntry}>
          <Icon name={isSecure ? "eye-off" : "eye"} size={23} color={Colors.grey4} />
        </S.ShowHidePasswordButton>
      )}
    </S.InputContainer>
  );
};

export default InputText;
