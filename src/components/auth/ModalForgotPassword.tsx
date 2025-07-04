import useAuth from "@/src/hooks/useAuth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { z } from "zod";
import ModalComponent from "../global-components/ModalComponent";
import InputAuth from "./InputAuth";
import PasswordInput from "./PasswordInput";

type ModalResetPasswordProps = {
  modalVisible: boolean;
  setModalVisible: (visible: boolean) => void;
};

const schema = z
  .object({
    token: z.string().min(1, "Token é obrigatório"),
    newPassword: z
      .string()
      .min(6, "A nova senha deve ter pelo menos 6 caracteres"),
    confirmNewPassword: z
      .string()
      .min(6, "A confirmação da nova senha deve ter pelo menos 6 caracteres"),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "As senhas não coincidem",
    path: ["confirmNewPassword"],
  });

type FormData = z.infer<typeof schema>;

const ModalResetPassword = ({
  modalVisible,
  setModalVisible,
}: ModalResetPasswordProps) => {
  const { handleResetPasswordByToken, isResetPassword } = useAuth();

  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      token: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const onResetPassword = async (data: FormData) => {
    await handleResetPasswordByToken.mutateAsync({
      token: data.token,
      newPassword: data.newPassword,
    });
  };

  return (
    <ModalComponent
      modalVisible={modalVisible}
      setModalVisible={setModalVisible}
    >
      <Text className="text-center text-2xl font-bold text-[#FF6B47]">
        Recuperação de senha!
      </Text>
      <Text className="text-center text-xl text-gray-600 mt-2">
        Insira abaixo o código de recuperação enviado para o seu e-mail ou
        WhatsApp. Também insira sua nova senha.
      </Text>
      <View>
        <InputAuth
          control={control}
          name="token"
          error={errors.token}
          placeholder="Insira o código de recuperação"
        />
        <PasswordInput
          control={control}
          name="newPassword"
          error={errors.newPassword}
          placeholder="Nova senha"
        />
        <PasswordInput
          control={control}
          name="confirmNewPassword"
          error={errors.confirmNewPassword}
          placeholder="Confirme a nova senha"
        />
      </View>

      <TouchableOpacity
        className="bg-[#FF6B47] rounded-full py-3 px-10 w-full mb-4 mt-4 shadow-lg"
        onPress={handleSubmit(onResetPassword)}
        disabled={isResetPassword}
      >
        <Text className="text-white text-center text-xl font-bold">
          {isResetPassword ? (
            <ActivityIndicator color={"#fff"} />
          ) : (
            "RESETAR A SENHA"
          )}
        </Text>
      </TouchableOpacity>
    </ModalComponent>
  );
};

export default ModalResetPassword;
