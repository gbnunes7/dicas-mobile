import { useRouter } from "expo-router";
import { ChevronLeftIcon } from "lucide-react-native";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

type CustomDiscountCardProps = {
  benefit: string;
  discount: number;
  logo?: string;
  typeOfBenefit: string
  typeDiscount?: "Porcentagem" | "Valor Fixo" | null;
};

const CustomDiscountCard = ({
  benefit,
  discount,
  typeOfBenefit,
  logo,
  typeDiscount = "Porcentagem",
}: CustomDiscountCardProps) => {

  const router = useRouter();
  return (
    <View className="relative bg-orange-50 p-4 w-full shadow-md border border-orange-200 mb-4">
      <View className="absolute left-2 top-4">
        <TouchableOpacity className="w-8 h-8 rounded-full bg-white items-center justify-center" onPress={() => router.replace("/(main)/(coupons)")}>
          <ChevronLeftIcon size={20} color="#FF6B47" />
        </TouchableOpacity>
      </View>
      <View className="flex-row items-center ml-6">
        <View className="relative mr-4">
          <View className="w-20 h-20 rounded-full bg-[#FF6B47] items-center justify-center">
            {typeOfBenefit === "Brinde" ? (
              <Text className="text-white text-xl font-bold mb-2">GANHE!</Text>
            ) : (
              <Text className="text-white text-3xl font-bold">
                {typeDiscount === "Porcentagem"
                  ? `${discount}%`
                  : `R$${discount}`}
              </Text>
            )}
          </View>
          {logo && (
            <View className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-white border border-orange-200 items-center justify-center shadow-sm">
              <Image
                source={{ uri: logo }}
                style={{ width: 24, height: 24, borderRadius: 999 }}
                resizeMode="contain"
              />
            </View>
          )}
          <View className="absolute w-24 h-24 bg-orange-200 opacity-20 rounded-full z-[-1] left-[-8px] top-[-8px]" />
        </View>
        <View className="flex-1 bg-white border border-gray-200 rounded-lg p-3">
          <Text className="text-gray-700 text-sm font-medium leading-relaxed">
            {typeDiscount === "Porcentagem" ? `${benefit}` : `${benefit}`}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default CustomDiscountCard;
