import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

type PartnerCardProps = {
  imageUrl: string;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  onPress?: () => void;
};

const PartnerCard: React.FC<PartnerCardProps> = ({
  imageUrl,
  title,
  subtitle,
  icon,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      className="w-full bg-white rounded-2xl flex-row items-center px-4 py-4 mb-4 shadow-sm border-[1px] border-[#eee]"
      style={{ elevation: 2 }}
    >
      <Image
        source={{ uri: imageUrl }}
        className="w-12 h-12 rounded-full mr-4"
        resizeMode="cover"
      />
      <View className="flex-1">
        <Text className="font-semibold text-lg text-[#222]">{title}</Text>
        <Text className="text-sm text-[#999]">{subtitle}</Text>
      </View>
      <View className="ml-2">{icon}</View>
    </TouchableOpacity>
  );
};

export default PartnerCard;
