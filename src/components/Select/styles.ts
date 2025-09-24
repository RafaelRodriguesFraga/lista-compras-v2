import { lightTheme } from './../../shared/theme';
import styled, { DefaultTheme } from "styled-components/native";
import { Theme } from "../../shared/theme";
import { SelectProps } from "../../types/select";
import { Animated } from 'react-native';

export const Container = styled.View<{ fullWidth: boolean }>`
  ${(props: SelectProps) => (props.fullWidth ? "width: 100%;" : "align-self: flex-start;")}
  position: relative;
`;

export const SelectButton = styled.TouchableOpacity<{
  isOpen: boolean;
  variant: "default" | "outlined" | "filled";
  size: "small" | "medium" | "large";
  disabled: boolean;
}>`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border-width: 1px;
  border-radius: ${(props: any) => props.theme.borderRadius.md}px;
  z-index: 10;
  height: 55px;

  /* Variantes usando tema */
  ${(props: any) => {
    const { colors } = props.theme;
    switch (props.variant) {
      case "outlined":
        return `
          border-color: ${props.isOpen ? colors.primary : colors.border};
          background-color: ${colors.background};
        `;
      case "filled":
        return `
          border-color: transparent;
          background-color: ${props.isOpen ? colors.primaryLight : colors.surface};
        `;
      default:
        return `
          border-color: ${props.isOpen ? colors.primary : colors.border};
          background-color: ${colors.background};
        `;
    }
  }}

  /* Tamanhos usando tema */
  ${(props: any) => {
    const { spacing } = props.theme;
    switch (props.size) {
      case "small":
        return `padding: ${spacing.xs}px ${spacing.sm}px;`;
      case "large":
        return `padding: ${spacing.lg}px ${spacing.sm}px;`;
      default:
        return `padding: ${spacing.md}px ${spacing.sm}px;`;
    }
  }}
  
  /* Estado aberto */
  ${(props: any) =>
    props.isOpen &&
    `
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  `}
  
  /* Estado desabilitado */
  ${(props: any) =>
    props.disabled &&
    `
    background-color: ${props.theme.colors.surface};
    opacity: 0.7;
  `}
`;

export const SelectedText = styled.Text<{
  size: "small" | "medium" | "large";
  variant: "default" | "outlined" | "filled";
}>`
  flex: 1;
  color: ${(props: any) => props.theme.colors.text};

  ${(props: any) => {
    const { typography } = props.theme;
    switch (props.size) {
      case "small":
        return `font-size: ${typography.fontSize.sm}px;`;
      case "large":
        return `font-size: ${typography.fontSize.lg}px;`;
      default:
        return `font-size: ${typography.fontSize.md}px;`;
    }
  }}

  ${(props: any) =>
    props.variant === "filled" &&
    `
    font-weight: ${props.theme.typography.fontWeight.medium};
  `}
`;

export const ArrowIcon = styled(Animated.Text)<{
  size: "small" | "medium" | "large";
  variant: "default" | "outlined" | "filled";
}>`
  margin-left: ${(props: any) => props.theme.spacing.sm}px;
  color: ${(props: any) => props.theme.colors.textSecondary};

  ${(props: any) => {
    const { typography } = props.theme;
    switch (props.size) {
      case "small":
        return `font-size: ${typography.fontSize.sm - 4}px;`;
      case "large":
        return `font-size: ${typography.fontSize.lg - 4}px;`;
      default:
        return `font-size: ${typography.fontSize.md - 4}px;`;
    }
  }}
`;

export const OverlayContainer = styled.View`
  position: relative;
`;

export const Overlay = styled.TouchableOpacity`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: transparent;
  z-index: 5;
`;

export const Dropdown = styled.View<{
  maxHeight: number;
  variant: "default" | "outlined" | "filled";
}>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  background-color: ${(props: any) => props.theme.colors.background};
  border-width: 1px;
  border-top-width: 0;
  border-bottom-left-radius: ${(props: any) => props.theme.borderRadius.md}px;
  border-bottom-right-radius: ${(props: any) => props.theme.borderRadius.md}px;
  z-index: 20;
  max-height: ${(props: any) => props.maxHeight}px;

  ${(props: any) => {
    const { colors } = props.theme;
    switch (props.variant) {
      case "outlined":
        return `border-color: ${colors.primary};`;
      case "filled":
        return `border-color: ${colors.border};`;
      default:
        return `border-color: ${colors.primary};`;
    }
  }}
`;

export const Option = styled.TouchableOpacity<{
  isSelected: boolean;
  variant: "default" | "outlined" | "filled";
}>`
  padding: ${(props: any) => props.theme.spacing.md}px;
  background-color: ${(props: any) => {
    const { colors } = props.theme;
    return props.isSelected ? (props.variant === "filled" ? colors.primary : colors.primaryLight) : "transparent";
  }};
`;

export const OptionText = styled.Text<{
  isSelected: boolean;
  variant: "default" | "outlined" | "filled";
  size: "small" | "medium" | "large";
}>`
  ${(props: any) => {
    const { typography } = props.theme;
    switch (props.size) {
      case "small":
        return `font-size: ${typography.fontSize.sm}px;`;
      case "large":
        return `font-size: ${typography.fontSize.lg}px;`;
      default:
        return `font-size: ${typography.fontSize.md}px;`;
    }
  }}
  color: ${(props: any) => {
    const { colors } = props.theme;
    return props.isSelected ? (props.variant === "filled" ? colors.background : colors.primary) : colors.text;
  }};
  font-weight: ${(props: any) => (props.isSelected ? props.theme.typography.fontWeight.bold : props.theme.typography.fontWeight.normal)};
`;

export const Separator = styled.View<{ variant: "default" | "outlined" | "filled" }>`
  height: 1px;
  margin-left: ${(props: any) => props.theme.spacing.sm}px;
  margin-right: ${(props: any) => props.theme.spacing.sm}px;

  background-color: ${(props: any) => (props.variant === "filled" ? props.theme.colors.border : props.theme.colors.surface)};
`;
