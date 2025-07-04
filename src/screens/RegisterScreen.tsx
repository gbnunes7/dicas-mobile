import { Image, KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import RegisterForm from "../components/auth/RegisterForm";
import MainContainer from "../components/global-components/MainContainer";

const RegisterScreen = () => {
  return (
    <MainContainer>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0} 
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-1 items-center px-6 w-full justify-center gap-8">
            <Image
              source={require("../../assets/images/logo.png")}
              className="w-[150px] h-[150px] mb-6"
              resizeMode="contain"
            />
            <Text className="text-2xl text-center text-[#FF6B47] mb-3 font-bold">
              INFORME SEUS DADOS PESSOAIS
            </Text>
            <RegisterForm />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </MainContainer>
  );
};

export default RegisterScreen;
