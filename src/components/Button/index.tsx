import React, { ReactNode } from "react";
import * as S from "./styles";

type ButtonProps = {
  buttonText: ReactNode;
  activeOpacity?: number;
  onPress?: () => void;
};

const Button = ({ buttonText, activeOpacity, onPress }: ButtonProps) => {
  return (
    <S.Button activeOpacity={activeOpacity} onPress={onPress}>
      <S.ButtonText>{buttonText}</S.ButtonText>
    </S.Button>
  );
};

export default Button;
