import React from "react";
import { Modal, Text, TouchableOpacity, View } from "react-native";

interface ModalUseCouponProps {
  visible: boolean;
  onClose: () => void;
  onContinue: () => void;
  benefit: string;
  companyName: string;
}

export default function ModalUseCoupon({
  visible,
  onClose,
  onContinue,
  benefit,
  companyName,
}: ModalUseCouponProps) {
  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-center items-center bg-black/40">
        <View className="bg-[#FF6B47] rounded-2xl px-6 py-8 w-11/12 max-w-md shadow-xl relative">
          <TouchableOpacity
            className="absolute top-3 right-4"
            onPress={onClose}
            accessibilityLabel="Fechar modal"
          >
            <Text className="text-white text-xl font-bold">✕</Text>
          </TouchableOpacity>

          <Text className="text-center text-white text-2xl font-extrabold mb-3">
            {companyName}
          </Text>

          <Text className="text-center text-white text-lg mb-6 px-2">
            {benefit}
          </Text>

          <TouchableOpacity
            className="bg-white py-3 rounded-full"
            onPress={onContinue}
          >
            <Text className="text-center text-[#FF6B47] font-bold text-lg">
              CONTINUAR
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
