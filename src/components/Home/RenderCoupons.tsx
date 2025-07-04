import { Image, Text, TouchableOpacity, View } from "react-native";

type RenderCouponsProps = {
  image: string;
  name: string;
  used: number;
  onPress: () => void;
};

const RenderCoupons = ({ image, name, used,onPress }: RenderCouponsProps) => {
  return (
    <View className="bg-white rounded-2xl p-6 items-center shadow-md min-w-[180px] min-h-[200px] mr-4 my-4 shadow-gray-300">
      <Text className="text-center text-2xl font-semibold mb-1">{name}</Text>
      <Image source={{ uri: image }} className="w-24 h-24 my-3" resizeMode="contain" />
      <Text className="text-base text-[#666666] mb-2">{used} recomendações</Text>
      <TouchableOpacity className="bg-[#FF6B47] px-4 py-1 rounded-full" onPress={onPress}>
        <Text className="text-white text-sm font-bold">VER CUPOM</Text>
      </TouchableOpacity>
    </View>
  );
};

export default RenderCoupons;
