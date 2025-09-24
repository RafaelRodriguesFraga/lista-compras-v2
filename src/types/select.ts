import { Dispatch, SetStateAction } from "react";
import { DefaultTheme } from "styled-components/native";

export type SelectOption = {
  label: string;
  value: string;
};



export type SelectProps = {
  options: SelectOption[];
  placeholder?: string;
  value: string | number | null;
  onValueChange: Dispatch<SetStateAction<string>>;
  disabled?: boolean;
  maxHeight?: number;
  variant?: "default" | "outlined" | "filled";
  size?: "small" | "medium" | "large";
  fullWidth?: boolean;
  className?: string;
  theme?: DefaultTheme;
};
