import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

type NoDataCardProps = {
  userName: string;
  onRecommend: () => void;
  isFavorite?: boolean;
};

const NoDataCard: React.FC<NoDataCardProps> = ({
  userName,
  onRecommend,
  isFavorite,
}) => {
  return (
    <View className="w-full items-center mt-24 px-4">
      <View className="border border-[#FF6B47] rounded-2xl bg-white px-10 py-10 w-full max-w-[500px] mb-8">
        <Text className="text-[#FF6B47] font-extrabold mb-3 text-lg tracking-wide">
          {userName.toUpperCase()}
        </Text>
        <Text className="text-[#666] mb-1 text-lg font-medium">
          Você ainda não {isFavorite ? "favoritou" : "recomendou"}
        </Text>
        <Text className="text-[#FF6B47] font-extrabold text-2xl mb-2 tracking-wider">
          nenhum cupom!
        </Text>
        <Text className="text-[#666] mb-1 text-lg font-medium">
          comece a {isFavorite ? "favoritar" : "recomendar"}!
        </Text>
      </View>
      <TouchableOpacity
        onPress={onRecommend}
        className="bg-[#FF6B47] px-12 py-5 rounded-full w-full max-w-[500px] items-center"
      >
        <Text className="text-white font-extrabold text-lg tracking-wider">
          COMECE A {isFavorite ? "FAVORITAR" : "RECOMENDAR"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default NoDataCard;
