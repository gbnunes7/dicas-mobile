import React from "react";
import { Modal, Text, TouchableOpacity, View } from "react-native";

interface ModalChooseCouponMethodProps {
  visible: boolean;
  onClose: () => void;
  onChooseManual: () => void;
  onChooseScan: () => void;
  companyName: string;
  benefit: string;
}

export default function ModalChooseCouponMethod({
  visible,
  onClose,
  onChooseManual,
  onChooseScan,
  companyName,
  benefit,
}: ModalChooseCouponMethodProps) {
  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-center items-center bg-black/40 px-4">
        <View className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
          <TouchableOpacity
            className="absolute top-3 right-4 z-10"
            onPress={onClose}
            accessibilityLabel="Fechar modal"
          >
            <Text className="text-gray-500 text-xl font-bold">✕</Text>
          </TouchableOpacity>

          <View className="mb-6">
            <Text className="text-center text-[#FF6B47] text-2xl font-extrabold mb-2">
              {companyName}
            </Text>
            <Text className="text-center text-gray-600 text-base mb-4">
              {benefit}
            </Text>
            <Text className="text-center text-gray-700 text-lg font-semibold">
              Como deseja utilizar o cupom?
            </Text>
          </View>

          <View className="gap-3">
            <TouchableOpacity
              className="bg-[#FF6B47] py-4 rounded-full shadow-lg"
              onPress={onChooseManual}
              activeOpacity={0.8}
            >
              <Text className="text-white text-center font-bold text-lg">
                ESCREVER CÓDIGO
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="bg-white border-2 border-[#FF6B47] py-4 rounded-full"
              onPress={onChooseScan}
              activeOpacity={0.8}
            >
              <Text className="text-[#FF6B47] text-center font-bold text-lg">
                ESCANEAR QR CODE
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="mt-2"
              onPress={onClose}
            >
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

