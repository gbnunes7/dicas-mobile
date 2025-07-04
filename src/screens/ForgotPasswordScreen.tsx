import { Image, Text, View } from "react-native";
import ForgotPasswordForm from "../components/auth/ForgotPasswordForm";
import MainContainer from "../components/global-components/MainContainer";

const ForgotPasswordScreen = () => {
  return (
    <MainContainer>
      <View className="flex-1 items-center bg-white px-6 w-full justify-center gap-8">
        <Image
          source={require("../../assets/images/logo.png")}
          className="w-[150px] h-[150px] mb-6"
          resizeMode="contain"
        />
        <Text className="text-2xl text-center text-[#666666] mb-3">
          Insira seu <Text className="text-[#FF6B47] font-bold">CPF</Text>{" "}
          abaixo.
        </Text>
        <ForgotPasswordForm />
        <Text className="text-lg text-center text-[#666666]">
          Enviaremos um código de recuperação de senha para o e-mail cadastrado.
        </Text>
      </View>
    </MainContainer>
  );
};

export default ForgotPasswordScreen;
