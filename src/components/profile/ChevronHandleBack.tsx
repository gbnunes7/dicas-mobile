import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import { TouchableOpacity } from "react-native";

const ChevronHandleBack = () => {
  const router = useRouter();
  const handleBackPress = () => {
    router.back();
  };
  return (
    <TouchableOpacity onPress={handleBackPress}>
      <ChevronLeft size={24} color="#FF6B47" />
    </TouchableOpacity>
  );
};

export default ChevronHandleBack;
