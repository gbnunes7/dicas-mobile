import { Bell } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";
import MainContainer from "../components/global-components/MainContainer";
import BannerPerfil from "../components/profile/BannerPerfil";
import FormChangePassword from "../components/profile/change-password/FormChangePassword";
import useAuth from "../hooks/useAuth";

const ChangePasswordScreen = () => {
  const { user } = useAuth();
  
  const userName = user?.name
  return (
    <MainContainer>
      <View className="flex-row items-center justify-between pb-3 w-full">
        <Text className="font-semibold text-base text-[#666]">
          Olá {userName}, tudo bem?
        </Text>
        <TouchableOpacity>
          <Bell size={28} color="#FF6B47" />
        </TouchableOpacity>
      </View>

      <BannerPerfil page="ALTERAR A SENHA" userName={userName!} />
      <FormChangePassword />
    </MainContainer>
  );
};

export default ChangePasswordScreen;
