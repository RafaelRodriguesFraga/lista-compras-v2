import styled from "styled-components/native";
import { Animated } from "react-native";
import { CameraView } from "expo-camera";
import { Colors } from "../../shared/colors";

// A constante de dimensão agora vive aqui, junto com os estilos.
export const SCAN_WINDOW_DIMENSION = 250;

// Exportamos cada componente estilizado para que possam ser importados
export const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: #000;
`;

export const PermissionMessage = styled.Text`
  font-size: 18px;
  text-align: center;
  padding: 20px;
  color: white;
`;

export const ScannerContainer = styled.View`
  width: ${SCAN_WINDOW_DIMENSION}px;
  height: ${SCAN_WINDOW_DIMENSION}px;
  border-width: 2px;
  border-color: ${Colors.white};
  border-radius: 10px;
  overflow: hidden;
`;

export const CameraViewContainer = styled(CameraView)`
  width: 100%;
  height: 100%;
`;

export const AnimatedLine = styled(Animated.View)``;

export const StatusText = styled.Text`
  color: ${Colors.white};
  font-size: 16px;
  margin-top: 20px;
  background-color: rgba(0, 0, 0, 0.5);
  padding: 10px;
  border-radius: 5px;
`;

export const CloseButtonContainer = styled.View`
  position: absolute;
  bottom: 60px;
  width: ${SCAN_WINDOW_DIMENSION}px;
`;