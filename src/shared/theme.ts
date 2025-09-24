import { DefaultTheme } from "styled-components";

// theme.ts
export interface Theme {
  colors: {
    primary: string;
    primaryLight: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
    warning: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
  };
  typography: {
    fontSize: {
      sm: number;
      md: number;
      lg: number;
      xl: number;
    };
    fontWeight: {
      light: string;
      normal: string;
      medium: string;
      bold: string;
    };
  };
}

export const lightTheme: Theme = {
  colors: {
    primary: "#1976d2",
    primaryLight: "#e3f2fd",
    secondary: "#dc004e",
    background: "#ffffff",
    surface: "#f5f5f5",
    text: "#333333",
    textSecondary: "#666666",
    border: "#cccccc",
    error: "#d32f2f",
    success: "#388e3c",
    warning: "#f57c00",
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
  },
  typography: {
    fontSize: {
      sm: 14,
      md: 16,
      lg: 18,
      xl: 20,
    },
    fontWeight: {
      light: "300",
      normal: "400",
      medium: "500",
      bold: "700",
    },
  },
};

export const darkTheme: Theme = {
  colors: {
    primary: "#90caf9",
    primaryLight: "#1e3a5f",
    secondary: "#f48fb1",
    background: "#121212",
    surface: "#1e1e1e",
    text: "#ffffff",
    textSecondary: "#b0b0b0",
    border: "#333333",
    error: "#f44336",
    success: "#4caf50",
    warning: "#ff9800",
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
  },
  typography: {
    fontSize: {
      sm: 14,
      md: 16,
      lg: 18,
      xl: 20,
    },
    fontWeight: {
      light: "300",
      normal: "400",
      medium: "500",
      bold: "700",
    },
  },
};
