import { Image, Text, View } from "react-native";
import PreLoginRegisterForm from "../components/auth/PreLoginRegisterForm";
import MainContainer from "../components/global-components/MainContainer";
import { termsUrl } from "../utils/constants";

const PreLoginScreen = () => {
  return (
    <MainContainer>
      <View className="flex-1 items-center bg-white px-6 w-full justify-center gap-8">
        <Image
          source={require("../../assets/images/logo.png")}
          className="w-[150px] h-[150px] mb-6"
          resizeMode="contain"
        />

        <Text className="text-2xl text-center text-[#666666] mb-3">
          Faça seu <Text className="text-[#FF6B47] font-bold">login</Text> ou
          {"\n"}
          <Text className="text-[#FF6B47] font-bold">cadastre-se</Text> abaixo.
        </Text>

        <PreLoginRegisterForm />

        <Text className="text-lg text-center text-[#666666]">
          Novos usuários ao se cadastrar estarão de acordo com os nossos{" "}
          <Text
            className="text-[#FF6B47] font-bold underline"
            onPress={() => {
              // @ts-ignore
              Linking.openURL(
                termsUrl as string,
                "_blank"
              );
            }}
          >
            termos de uso
          </Text>
          .
        </Text>
      </View>
    </MainContainer>
  );
};

export default PreLoginScreen;
