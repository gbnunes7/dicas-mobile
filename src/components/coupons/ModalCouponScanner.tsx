 
import useAuth from "@/src/hooks/useAuth";
import useCoupons from "@/src/hooks/useCoupons";
import {
  CameraView,
  PermissionStatus,
  useCameraPermissions,
} from "expo-camera";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface ModalScannerProps {
  visible: boolean;
  onClose: () => void;
}

export function ModalScanner({ visible, onClose }: ModalScannerProps) {
  const [scanned, setScanned] = useState(false);
  const [manualCode, setManualCode] = useState("");

  const [permission, requestPermission] = useCameraPermissions();

  const { useRedeemCoupon } = useCoupons();
  const { user } = useAuth();

  useEffect(() => {
    if (permission?.status !== PermissionStatus.GRANTED) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const redeemCoupon = useRedeemCoupon();

  const handleBarCodeScanned = async ({ data }: { data: string }) => {
    setScanned(true);
    await redeemCoupon.mutateAsync({
      couponCode: data,
      userId: user?.id!,
    })
    Alert.alert("Cupom resgatado", `Seu cupom foi resgatado:${data}`, [{ text: "OK", onPress: onClose }]);
  };

  const handleManualSubmit = async () => {
    if (!manualCode.trim()) {
      Alert.alert("Erro", "Digite um código válido.");
      return;
    }

    await redeemCoupon
      .mutateAsync({  couponCode: manualCode.trim(), userId: user?.id! })
      .then(() => {
        Alert.alert("Sucesso", "Cupom resgatado com sucesso!", [
          { text: "OK", onPress: onClose },
        ]);
      });

  };

  if (!permission) {
    return <ActivityIndicator size="large" color="#FF6B47" />;
  }

  if (permission.status !== PermissionStatus.GRANTED) {
    return (
      <Modal transparent visible={visible}>
        <View className="flex-1 justify-center items-center bg-black/40 px-4">
          <View className="bg-white rounded-2xl p-6 w-full">
            <Text className="text-center text-red-600 mb-4">
              Acesso à câmera negado.
            </Text>
            <TouchableOpacity
              className="bg-[#FF6B47] py-3 rounded-full"
              onPress={onClose}
            >
              <Text className="text-white text-center font-bold">Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  }

  return (
    <Modal
      animationType="slide"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/40 justify-center px-4">
        <View className="bg-white rounded-2xl overflow-hidden ">
          {/* Scanner */}
          <View className="h-96">
            <CameraView
              style={{ flex: 1 }}
              barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
              onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
            />
            {scanned && (
              <TouchableOpacity
                className="absolute bottom-2 right-2 bg-[#FF6B47] px-4 py-2 rounded-full"
                onPress={() => setScanned(false)}
              >
                <Text className="text-white font-bold">Escanear de novo</Text>
              </TouchableOpacity>
            )}
          </View>

          <View className="border-t border-gray-200" />
          <View className="p-4">
            <Text className="text-center mb-2 text-gray-700">
              Ou digite o código manualmente:
            </Text>
            <TextInput
              value={manualCode}
              onChangeText={setManualCode}
              placeholder="Código do cupom"
              className="border border-gray-300 rounded-full px-4 py-2 mb-4"
            />
            <TouchableOpacity
              className="bg-[#FF6B47] py-3 rounded-full"
              onPress={handleManualSubmit}
            >
              <Text className="text-white text-center font-bold">
                USAR CÓDIGO
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className="my-4 mt-6" onPress={onClose}>
              <Text className="text-center text-gray-500">Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
