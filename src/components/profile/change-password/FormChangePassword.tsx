import useAuth from "@/src/hooks/useAuth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { View } from "react-native";
import { z } from "zod";
import ButtonAuth from "../../auth/ButtonAuth";
import PasswordInput from "../../auth/PasswordInput";

const schema = z
  .object({
    oldPassword: z
      .string()
      .min(6, "A senha antiga deve ter pelo menos 6 caracteres"),
    newPassword: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
    confirmNewPassword: z
      .string()
      .min(6, "A confirmação da senha deve ter pelo menos 6 caracteres"),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

type FormChangePasswordData = z.infer<typeof schema>;

const FormChangePassword = () => {
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<FormChangePasswordData>({
    resolver: zodResolver(schema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
    mode: "onChange",
  });

  const { user, isPasswordUpdate, handleUpdatePasswordByPasswordHash } =
    useAuth();

  const onSubmit = (data: FormChangePasswordData) => {
    handleUpdatePasswordByPasswordHash.mutateAsync({
      email: user?.email!,
      passwordHash: data.oldPassword,
      newPassword: data.newPassword,
    });
  };

  return (
    <View className="flex-1 items-center mt-10 px-4 w-full">
      <PasswordInput
        control={control}
        name="oldPassword"
        error={errors.oldPassword}
        placeholder="Senha antiga"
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
        error={errors.newPassword}
        placeholder="Confirmar a nova senha"
      />
      <ButtonAuth
        label={"ALTERAR A SENHA"}
        onPress={handleSubmit(onSubmit)}
        isLoading={isPasswordUpdate}
      />
    </View>
  );
};

export default FormChangePassword;
