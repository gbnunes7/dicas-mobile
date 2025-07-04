import { User } from "lucide-react-native";
import { Text, View } from "react-native";
import ChevronHandleBack from "./ChevronHandleBack";

type BannerPerfilProps = {
  userName: string;
  page: string;
};

const BannerPerfil: React.FC<BannerPerfilProps> = ({ userName, page }) => {
  return (
    <View className="w-full mt-2">
      <View className="bg-[#FF6B47] flex-row items-center p-6">
        <View className="w-24 h-24 rounded-full bg-white items-center justify-center mr-6 shadow-lg">
          <User size={56} color="#FF6B47" />
        </View>
        <View>
          <Text className="text-white text-lg font-bold tracking-wide mb-1">
            MEU PERFIL
          </Text>
          <Text className="text-white font-extrabold text-2xl">{userName}</Text>
        </View>
      </View>
      <View className="flex-row items-center justify-between border-b border-[#E0E0E0] p-6">
        <Text className="text-gray-700 font-extrabold text-lg tracking-wide">
          {page}
        </Text>
        <ChevronHandleBack />
      </View>
    </View>
  );
};

export default BannerPerfil;
