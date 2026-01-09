import AsyncStorage from "@react-native-async-storage/async-storage";
import { useMutation } from "@tanstack/react-query";
import { router } from "expo-router";
import { Alert } from "react-native";
import axiosInstance from "../axios";
import deleteAccountUser from "../services/delete-account";
import { projectConstants } from "../utils/constants";

const useUsers = () => {
  const useDeleteAccountUser = () =>
    useMutation({
      mutationFn: async (userId: number) => {
        const response = await deleteAccountUser(userId);
        return response;
      },
      onSuccess: async () => {
        // Remover token do axios
        delete axiosInstance.defaults.headers.common['Authorization'];
        // Remover do AsyncStorage
        await AsyncStorage.removeItem(projectConstants.user);
        await AsyncStorage.removeItem(projectConstants.accessToken);
        
        Alert.alert("Conta excluída com sucesso");
        router.push("/PreLogin");
      },
      onError: (error: any) => {
        Alert.alert(
          "Erro ao excluir conta",
          error?.response?.data?.error || "Ocorreu um erro. Tente novamente."
        );
      },
    });

  return { useDeleteAccountUser };
};

export default useUsers;
