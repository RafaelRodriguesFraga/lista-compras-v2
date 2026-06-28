import React, { ReactNode } from "react";
import * as S from "./styles";
import { StyleProp, TextStyle, ViewStyle } from "react-native";

type ButtonProps = {
  buttonText: ReactNode;
  activeOpacity?: number;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

const Button = ({
  buttonText,
  activeOpacity,
  onPress,
  style,
  textStyle,
}: ButtonProps) => {
  return (
    <S.Button activeOpacity={activeOpacity} onPress={onPress} style={style}>
      <S.ButtonText style={textStyle}>{buttonText}</S.ButtonText>
    </S.Button>
  );
};

export default Button;
