 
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
  Linking,
  Modal,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface ModalScannerProps {
  visible: boolean;
  onClose: () => void;
  mode?: "scan" | "manual";
}

export function ModalScanner({ visible, onClose, mode = "scan" }: ModalScannerProps) {
  const [scanned, setScanned] = useState(false);
  const [manualCode, setManualCode] = useState("");

  const [permission, requestPermission] = useCameraPermissions();

  const { useRedeemCoupon } = useCoupons();
  const { user } = useAuth();

  useEffect(() => {
    if (visible && mode === "scan" && permission?.status !== PermissionStatus.GRANTED) {
      requestPermission();
    }
  }, [visible, mode, permission, requestPermission]);

  const handleRequestPermission = async () => {
    const result = await requestPermission();
    if (!result.granted) {
      // Se ainda não foi concedido, oferece abrir configurações
      Alert.alert(
        "Permissão necessária",
        "Para escanear códigos QR, precisamos da permissão da câmera. Deseja abrir as configurações do app para habilitar?",
        [
          {
            text: "Cancelar",
            style: "cancel",
          },
          {
            text: "Abrir Configurações",
            onPress: () => {
              if (Platform.OS === "ios") {
                Linking.openURL("app-settings:");
              } else {
                Linking.openSettings();
              }
            },
          },
        ]
      );
    }
  };

  const handleOpenSettings = () => {
    if (Platform.OS === "ios") {
      Linking.openURL("app-settings:");
    } else {
      Linking.openSettings();
    }
  };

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

  // Modo manual - mostra apenas o input, sem precisar de câmera
  if (mode === "manual") {
    return (
      <Modal
        animationType="slide"
        transparent
        visible={visible}
        onRequestClose={onClose}
      >
        <View className="flex-1 bg-black/40 justify-center px-4">
          <View className="bg-white rounded-2xl overflow-hidden">
            <View className="p-6">
              <Text className="text-center mb-4 text-gray-700 text-lg font-semibold">
                Digite o código do cupom
              </Text>
              <TextInput
                value={manualCode}
                onChangeText={setManualCode}
                placeholder="Código do cupom"
                className="border border-gray-300 rounded-full px-4 py-3 mb-4 text-center"
                autoFocus
              />
              <TouchableOpacity
                className="bg-[#FF6B47] py-3 rounded-full mb-3"
                onPress={handleManualSubmit}
              >
                <Text className="text-white text-center font-bold text-lg">
                  USAR CÓDIGO
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={onClose}>
                <Text className="text-center text-gray-500 font-medium">
                  Cancelar
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  }

  // Modo scan - precisa verificar permissão de câmera
  if (!permission) {
    return (
      <Modal transparent visible={visible}>
        <View className="flex-1 justify-center items-center bg-black/40 px-4">
          <View className="bg-white rounded-2xl p-6 w-full">
            <ActivityIndicator size="large" color="#FF6B47" />
            <Text className="text-center text-gray-600 mt-4">
              Verificando permissões...
            </Text>
          </View>
        </View>
      </Modal>
    );
  }

  if (permission.status !== PermissionStatus.GRANTED) {
    const canAskAgain = permission.canAskAgain;

    return (
      <Modal transparent visible={visible}>
        <View className="flex-1 justify-center items-center bg-black/40 px-4">
          <View className="bg-white rounded-2xl p-6 w-full">
            <Text className="text-center text-red-600 mb-2 text-lg font-bold">
              Acesso à câmera negado
            </Text>
            <Text className="text-center text-gray-600 mb-6 text-sm">
              {canAskAgain
                ? "Precisamos da permissão da câmera para escanear códigos QR."
                : "A permissão da câmera foi negada. Por favor, habilite nas configurações do app."}
            </Text>
            
            <View className="gap-3">
              {canAskAgain ? (
                <TouchableOpacity
                  className="bg-[#FF6B47] py-3 rounded-full"
                  onPress={handleRequestPermission}
                >
                  <Text className="text-white text-center font-bold">
                    Permitir Acesso à Câmera
                  </Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  className="bg-[#FF6B47] py-3 rounded-full"
                  onPress={handleOpenSettings}
                >
                  <Text className="text-white text-center font-bold">
                    Abrir Configurações
                  </Text>
                </TouchableOpacity>
              )}
              
              <TouchableOpacity
                className="bg-gray-200 py-3 rounded-full"
                onPress={onClose}
              >
                <Text className="text-gray-700 text-center font-bold">
                  Fechar
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  }

  // Modo scan - mostra apenas a câmera
  return (
    <Modal
      animationType="slide"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/40 justify-center px-4">
        <View className="bg-white rounded-2xl overflow-hidden">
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

          <View className="p-4">
            <TouchableOpacity className="mt-4" onPress={onClose}>
              <Text className="text-center text-gray-500 font-medium">
                Cancelar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
