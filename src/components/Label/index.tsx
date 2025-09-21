import * as S from "./styles";

import { Text, TextProps, View } from "react-native";

import React from "react";

type LabelProps = {
  text: string;
};

const Label = ({ text }: LabelProps) => {
  return <S.LabelText>{text}</S.LabelText>;
};

export default Label;
