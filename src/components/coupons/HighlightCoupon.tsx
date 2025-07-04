import { Image, Text, View } from "react-native";

type HighlightCouponProps = {
  image: string;
  subtitle: string;
};

const HighlightCoupon = ({ image, subtitle }: HighlightCouponProps) => {
  return (
    <View className="bg-white rounded-2xl shadow-md w-full mb-4 justify-center">
      <Image
        source={{ uri: image }}
        className="w-full h-[140px]"
        resizeMode="cover"
      />
      <View className="p-4">
        <Text className="text-lg font-bold text-[#333] mb-1">Cupom Destaque</Text>
        <Text className="text-[#999999] text-sm">{subtitle}</Text>
      </View>
    </View>
  );
};

export default HighlightCoupon;
