import { OnboardingItem } from "@/src/types/onboarding";
import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

const RenderOnboardingScreen = ({ item }: { item: OnboardingItem }) => {

  const navigate = useRouter();

  const handleInitPreLogin = () => {
    navigate.push("/PreLogin");
  };

  return (
    <View key={item.id} className="w-screen flex-1 items-center px-5">
      <View className="w-[100vw] h-[30vh] relative shadow-lg">
        <Image
          source={item.image}
          className="w-full h-full"
          resizeMode="cover"
        />
      </View>
      <View className="justify-center items-center my-8">
        <Image
          source={require("../../../assets/images/logo.png")}
          className="w-[100px] h-[100px] absolute rounded-full border-2 border-[#FF6B47]"
          resizeMode="contain"
        />
      </View>

      <View className="flex-1 pt-10 items-center w-full px-6">
        <Text className="text-[32px] font-bold text-[#FF6B47] text-center mb-5">
          {item.title}
        </Text>
        <Text className="text-xl text-[#666666] text-center leading-6 px-2.5">
          {item.description}
        </Text>

        {item.type === "onboarding" ? null : (
          <TouchableOpacity className="bg-[#FF6B47] px-10 py-[15px] w-full rounded-[25px] mb-[30px] shadow-lg" onPress={handleInitPreLogin}>
            <Text className="text-white text-xl font-bold text-center">
              FAÇA O SEU CADASTRO
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default RenderOnboardingScreen;
