import React from "react";
import { Image, Text, View } from "react-native";
import { Path, Svg } from "react-native-svg";

type DiscountCardProps = {
  title: string;
  benefit: string;
  discount: number;
  logo?: string;
  typeOfBenefit: string
  typeDiscount?: "Porcentagem" | "Valor Fixo" | null;
};

const DiscountCard = ({
  title,
  benefit,
  discount,
  typeOfBenefit,
  logo,
  typeDiscount = "Porcentagem",
}: DiscountCardProps) => {
  return (
    <View className="relative bg-orange-50 rounded-2xl p-4 w-full border border-orange-200 mb-4 mt-4">
      <View className="flex-row items-center mb-3">
        <View className="w-4 h-4 bg-green-500 rounded-full items-center justify-center mr-2">
          <Svg width={12} height={12} viewBox="0 0 20 20" fill="white">
            <Path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            />
          </Svg>
        </View>
        <Text className="font-bold text-base text-gray-800">{title}</Text>
      </View>
      <View className="flex-row items-center">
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

export default DiscountCard;
