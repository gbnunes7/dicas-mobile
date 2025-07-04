import AsyncStorage from "@react-native-async-storage/async-storage";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useContext, useState } from "react";
import { Alert } from "react-native";
import { AuthContext } from "../context";
import activateAccount from "../services/activate-account";
import createSession from "../services/create-session";
import createUser, { CreateUserRequest } from "../services/create-user";
import forgotPassword from "../services/forgot-password";
import getUserByCpf from "../services/get-user-by-cpf";
import resetPassword from "../services/reset-password-by-token";
import updatePassword, {
  UpdatePasswordRequest,
} from "../services/update-password";
import updateUser, { UpdateUserRequest } from "../services/update-user";
import { projectConstants } from "../utils/constants";

const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }

  const { user, isLogged, setIsLogged, setUser } = context;
  const router = useRouter();
  const [isFetchingUserByCpf, setIsFetchingUserByCpf] = useState(false);
  const [isRegisteringUser, setIsRegisteringUser] = useState(false);
  const [isActivatingAccount, setIsActivatingAccount] = useState(false);
  const [isCreatingSession, setIsCreatingSession] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [isResetPassword, setIsResetPassword] = useState(false);
  const [isPasswordUpdate, setIsPasswordUpdate] = useState(false);
  const [isUserUpdated, setIsUserUpdated] = useState(false);

  const handleFetchUserByCpf = useMutation({
    mutationFn: async ({ cpf }: { cpf: string }) => {
      setIsFetchingUserByCpf(true);
      const response = await getUserByCpf(cpf);
      return response;
    },
    onSuccess: (_data, variables) => {
      router.push({ pathname: "/Login", params: { cpf: variables.cpf } });
    },
    onError: (_data, variables) => {
      router.push({ pathname: "/Register", params: { cpf: variables.cpf } });
    },
    onSettled: () => {
      setIsFetchingUserByCpf(false);
    },
  });

  const handleRegisterUser = useMutation({
    mutationFn: async (data: CreateUserRequest) => {
      setIsRegisteringUser(true);
      const response = await createUser(data);
      return response;
    },
    onSuccess: () => {},
    onError: (error: any) => {
      Alert.alert(
        "Erro ao cadastrar usuário",
        error?.response?.data?.message ||
          "Ocorreu um erro ao cadastrar o usuário. Tente novamente mais tarde."
      );
      console.error("Error registering user:", error);
    },
    onSettled: () => {
      setIsRegisteringUser(false);
    },
  });

  const handleActivateAccount = useMutation({
    mutationFn: async (token: string) => {
      setIsActivatingAccount(true);
      const response = await activateAccount(token);
      return response;
    },
    onSuccess: () => {
      return true;
    },
    onError: (error: any) => {
      console.log(error.response?.data);
      Alert.alert(
        "Erro ao ativar usuário",
        error?.response?.data?.message ||
          "Ocorreu um erro ao ativar o usuário. Tente novamente mais tarde."
      );
      console.error("Error registering user:", error);
    },
    onSettled: () => {
      setIsActivatingAccount(false);
    },
  });

  const handleCreateSession = useMutation({
    mutationFn: async (data: { cpf: string; password: string }) => {
      setIsCreatingSession(true);
      const response = await createSession(data);
      return response;
    },
    onSuccess: async (data) => {
      const { accessToken, user } = data;

      setUser(user);
      setIsLogged(true);

      await AsyncStorage.multiSet([
        [projectConstants.user, JSON.stringify(user)],
        [projectConstants.accessToken, accessToken],
      ]);

      router.push("/(main)/Home");
    },
    onError: (error: any) => {
      Alert.alert(
        "Erro ao fazer login",
        error?.response?.data?.message ||
          "Ocorreu um erro ao fazer login. Verifique suas credenciais e tente novamente."
      );
    },
    onSettled: () => {
      setIsCreatingSession(false);
    },
  });

  const handleForgotPassword = useMutation({
    mutationFn: async (cpf: string) => {
      setIsForgotPassword(true);
      const response = await forgotPassword(cpf);
      return response;
    },
    onSuccess: async (data) => {},
    onError: (error: any) => {
      Alert.alert(
        "Erro ao enviar código de recuperação",
        error?.response?.data?.message ||
          "Ocorreu um erro ao enviar código de recuperação. Tente novamente mais tarde."
      );
    },
    onSettled: () => {
      setIsForgotPassword(false);
    },
  });

  const handleResetPasswordByToken = useMutation({
    mutationFn: async ({
      token,
      newPassword,
    }: {
      token: string;
      newPassword: string;
    }) => {
      setIsResetPassword(true);
      const response = await resetPassword({ token, newPassword });
      return response;
    },
    onSuccess: async () => {
      Alert.alert("Sucesso", "Senha redefinida com sucesso!");
      router.push("/Login");
    },
    onError: (error: any) => {
      Alert.alert(
        "Erro ao redefinir senha",
        error?.response?.data?.message ||
          "Ocorreu um erro ao redefinir a senha. Tente novamente mais tarde."
      );
    },
    onSettled: () => {
      setIsResetPassword(false);
    },
  });

  const handleUpdatePasswordByPasswordHash = useMutation({
    mutationFn: async ({
      email,
      passwordHash,
      newPassword,
    }: UpdatePasswordRequest) => {
      setIsPasswordUpdate(true);
      const response = await updatePassword({
        email,
        passwordHash,
        newPassword,
      });
      return response;
    },
    onSuccess: async () => {
      Alert.alert("Sucesso", "Senha redefinida com sucesso!");
      router.push("/(main)/(profile)");
    },
    onError: (error: any) => {
      Alert.alert(
        error?.response?.data?.message ||
          "Ocorreu um erro ao redefinir a senha. Tente novamente mais tarde."
      );
    },
    onSettled: () => {
      setIsPasswordUpdate(false);
    },
  });

  const handleUpdateUser = useMutation({
    mutationFn: async (data: UpdateUserRequest) => {
      setIsUserUpdated(true);
      const response = await updateUser(user?.id!, data);
      return response;
    },
    onSuccess: async (data) => {
      Alert.alert("Sucesso", "Dados do usuário atualizados com sucesso!");
      setUser((prevUser) => ({
        ...prevUser!,
        ...data.user,
      }));
      await AsyncStorage.setItem(
        projectConstants.user,
        JSON.stringify({
          ...user,
          ...data.user,
        })
      );
    },
    onError: (error: any) => {
      Alert.alert(
        error?.response?.data?.message ||
          "Ocorreu um erro ao atualizar o usuário. Tente novamente mais tarde."
      );
    },
    onSettled: () => {
      setIsUserUpdated(false);
    },
  });

  return {
    isFetchingUserByCpf,
    handleFetchUserByCpf,
    handleRegisterUser,
    isRegisteringUser,
    handleActivateAccount,
    isActivatingAccount,
    router,
    handleCreateSession,
    isCreatingSession,
    user,
    isLogged,
    handleForgotPassword,
    isForgotPassword,
    handleResetPasswordByToken,
    isResetPassword,
    handleUpdatePasswordByPasswordHash,
    isPasswordUpdate,
    handleUpdateUser,
    isUserUpdated,
  };
};

export default useAuth;
