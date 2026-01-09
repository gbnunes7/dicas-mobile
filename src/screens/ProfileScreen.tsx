import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import axiosInstance from "../axios";
import {
  Heart,
  HelpCircle,
  Info,
  Lock,
  LogOut,
  MessageCircle,
  Star,
  Trash,
  User
} from "lucide-react-native";
import { Linking, Text, TouchableOpacity, View } from "react-native";
import MainContainer from "../components/global-components/MainContainer";
import ProfileMenuItem from "../components/profile/profile-menu-item";
import useAuth from "../hooks/useAuth";
import useFAQ from "../hooks/useFAQ";
import useUsers from "../hooks/useUsers";
import { projectConstants } from "../utils/constants";

const ProfileScreen = () => {
  const router = useRouter();
  const { setIsLogged } = useAuth();

  const { whatsappNumber } = useFAQ();

  const MENU_ITEMS = [
    {
      label: "Sobre Mim",
      icon: Info,
      onPress: () => {
        router.push("/(main)/(profile)/About");
      },
    },
    {
      label: "Sua assinatura",
      icon: Star,
      onPress: () => {
        router.push("/(main)/(profile)/Plans");
      },
    },
    {
      label: "O que economizei",
      icon: Heart,
      onPress: () => {
        router.push("/(main)/(profile)/Savings");
      },
    },
    {
      label: "Minhas recomendações",
      icon: Star,
      onPress: () => {
        router.push("/(main)/(profile)/Recommendations");
      },
    },
    {
      label: "Favoritos",
      icon: Heart,
      onPress: () => {
        router.push("/(main)/(profile)/Favorites");
      },
    },
    {
      label: "FAQs",
      icon: HelpCircle,
      onPress: () => {
        router.push("/(main)/(profile)/Faq");
      },
    },
    {
      label: "Fale conosco",
      icon: MessageCircle,
      onPress: () => {
        Linking.openURL(
          `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=Ol%C3%A1%2C%20equipe%20Dicas%20Grande%20Tijuca.%20Gostaria%20de%20tirar%20uma%20d%C3%BAvida.`
        );
      },
    },
    {
      label: "Alterar a senha",
      icon: Lock,
      onPress: () => {
        router.push("/(main)/(profile)/ChangePassword");
      },
    },
    {
      label: "Deslogar",
      icon: LogOut,
      onPress: async () => {
        // Remover token do axios
        delete axiosInstance.defaults.headers.common['Authorization'];
        // Remover do AsyncStorage
        await AsyncStorage.multiRemove([
          projectConstants.accessToken,
          projectConstants.user,
        ]);
        // Atualizar estado
        setIsLogged(false);
        // Redirecionar para a tela inicial (vai mostrar onboarding)
        router.replace("/");
      },
    },
  ];

  const { user } = useAuth();

  const userName = user?.name || "";

  const userEmail = user?.email || "";

  const { useDeleteAccountUser } = useUsers();

  const deleteAccountMutation = useDeleteAccountUser();

  return (
    <MainContainer scrollEnabled={true}>
      <View className="bg-[#FF6B47] rounded-b-3xl p-6 items-center w-full">
        <View className="w-24 h-24 rounded-full bg-white items-center justify-center mb-3 shadow-lg">
          <User size={48} color="#FF6B47" />
        </View>
        <Text className="text-white text-2xl font-bold">{userName}</Text>
        <Text className="text-white text-base opacity-90 mb-4">
          {userEmail}
        </Text>
      </View>

      <View className="w-full mt-4">
        <View className="bg-white rounded-2xl shadow-sm p-2 border border-gray-100">
          {MENU_ITEMS.map((item, idx) => (
            <ProfileMenuItem
              key={item.label}
              icon={<item.icon size={20} color="#FF6B47" />}
              label={item.label}
              onPress={item.onPress}
              isLast={idx === MENU_ITEMS.length - 1}
            />
          ))}
        </View>
      </View>

      <TouchableOpacity
        className="mt-8 mb-6 items-center p-4"
        activeOpacity={0.7}
        onPress={() => deleteAccountMutation.mutate(user?.id!)}
      >
        <View className="flex-row items-center gap-2">
          <Trash size={18} color="#EF4444" />
          <Text className="text-red-500 font-semibold text-base">
            Excluir minha conta
          </Text>
        </View>
      </TouchableOpacity>
    </MainContainer>
  );
};

export default ProfileScreen;
