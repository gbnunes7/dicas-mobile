import { Image, Text, View } from "react-native";
import LoginRegisterForm from "../components/auth/LoginForm";
import MainContainer from "../components/global-components/MainContainer";

const LoginScreen = () => {
  return (
    <MainContainer>
      <View className="flex-1 items-center bg-white px-6 w-full justify-center gap-8">
        <Image
          source={require("../../assets/images/logo.png")}
          className="w-[150px] h-[150px] mb-6"
          resizeMode="contain"
        />
        <Text className="text-2xl text-center text-[#666666] mb-3">
          Faça seu <Text className="text-[#FF6B47] font-bold">login</Text>
          {"\n"}
          abaixo.
        </Text>
        <LoginRegisterForm />
      </View>
    </MainContainer>
  );
};

export default LoginScreen;
