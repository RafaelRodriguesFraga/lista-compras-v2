import { ThemeProvider, useTheme } from "styled-components";
import { SelectOption, SelectProps } from "../../types/select";
import * as S from "./styles";
import { useRef, useState } from "react";
import { Animated, Easing, FlatList } from "react-native";

const Select = ({
  options,
  placeholder = "Selecione uma opção",
  value,
  onValueChange,
  disabled = false,
  maxHeight = 200,
  variant = "default",
  size = "medium",
  fullWidth = true,
}: SelectProps) => {
  const theme = useTheme();

  const [isVisible, setIsVisible] = useState(false);
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const toggleDropdown = () => {
    if (disabled) {
      return;
    }

    Animated.timing(rotateAnim, {
      toValue: isVisible ? 0 : 1,
      duration: 200,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();

    setIsVisible(!isVisible);
  };

  const handleSelect = (item: SelectOption): void => {
    onValueChange(item.value);
    setIsVisible(false);
    Animated.timing(rotateAnim, {
      toValue: 0,
      duration: 200,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
  };

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });

  const selectedLabel =
    options.find((opt) => opt.value === value)?.label || placeholder;

  return (
    <ThemeProvider theme={theme}>
      <S.Container fullWidth={fullWidth} theme={theme}>
        <S.SelectButton
          disabled={disabled}
          isOpen={isVisible}
          onPress={toggleDropdown}
          variant={variant}
          size={size}
          theme={theme}
        >
          <S.SelectedText size={size} variant={variant} theme={theme}>
            {selectedLabel}
          </S.SelectedText>
          <S.ArrowIcon
            size={size}
            style={{ transform: [{ rotate }] }}
            variant={variant}
            theme={theme}
          >
            ▼
          </S.ArrowIcon>
        </S.SelectButton>

        {isVisible && (
          <S.OverlayContainer>
            <S.Overlay onPress={toggleDropdown} />
            <S.Dropdown maxHeight={maxHeight} variant={variant} theme={theme}>
              <FlatList
                data={options}
                showsVerticalScrollIndicator
                keyExtractor={(item: SelectOption) => item.value.toString()}
                renderItem={({ item }: { item: SelectOption }) => (
                  <S.Option
                    onPress={() => handleSelect(item)}
                    isSelected={value === item.value}
                    variant={variant}
                    size={size}
                    theme={theme}
                  >
                    <S.OptionText
                      isSelected={value === item.value}
                      variant={variant}
                      size={size}
                      theme={theme}
                    >
                      {item.label}
                    </S.OptionText>
                  </S.Option>
                )}
                ItemSeparatorComponent={() => (
                  <S.Separator variant={variant} theme={theme} />
                )}
              />
            </S.Dropdown>
          </S.OverlayContainer>
        )}
      </S.Container>
    </ThemeProvider>
  );
};

export default Select;
