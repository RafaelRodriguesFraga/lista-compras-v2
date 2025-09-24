import React, { useState, useEffect, useRef } from "react";
import { Button, Linking, Animated, Easing } from "react-native";
import { CameraView, BarcodeScanningResult, Camera } from "expo-camera";
import * as S from "./styles";

interface ScannedData {
  type: string;
  data: string;
}

interface BarcodeScannerProps {
  onClose: () => void;
  onScanSuccess: (data: ScannedData) => void;
}
const BarcodeScanner = ({ onClose, onScanSuccess }: BarcodeScannerProps) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  const animatedValue = useRef(new Animated.Value(0)).current;

  // Efeito para a animação da linha
  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: S.SCAN_WINDOW_DIMENSION,
          duration: 3000,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [animatedValue]);

  // Efeito para pedir permissão da câmera
  useEffect(() => {
    const getCameraPermissions = async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    };
    getCameraPermissions();
  }, []);

  const handleBarcodeScanned = (scanningResult: BarcodeScanningResult) => {
    const { type, data } = scanningResult;
    console.log(`Barcode with type ${type} has been scanned!`);
    const scannedData: ScannedData = { type, data };
    if (data) {
      onScanSuccess(scannedData);
    }
  };

  if (hasPermission === null) {
    return (
      <S.Container>
        <S.PermissionMessage>Solicitando permissão da câmera...</S.PermissionMessage>
      </S.Container>
    );
  }
  if (hasPermission === false) {
    return (
      <S.Container>
        <S.PermissionMessage>Sem acesso à câmera.</S.PermissionMessage>
        <Button title={"Permitir Câmera nas Configurações"} onPress={() => Linking.openSettings()} />
      </S.Container>
    );
  }

  return (
    <S.Container>
      <S.ScannerContainer>
        <S.CameraViewContainer
          onBarcodeScanned={handleBarcodeScanned}
          barcodeScannerSettings={{ barcodeTypes: ["ean13", "ean8"] }}
        />
        <Animated.View
          style={[
            { height: 2, width: "100%", backgroundColor: "red", position: "absolute", top: 0, left: 0 },
            { transform: [{ translateY: animatedValue }] },
          ]}
        />
      </S.ScannerContainer>

      <S.StatusText>Posicione o código de barras dentro da área</S.StatusText>

      <S.CloseButtonContainer>
        <Button title="Cancelar" onPress={onClose} color="#d9534f" />
      </S.CloseButtonContainer>
    </S.Container>
  );
};

export default BarcodeScanner;
