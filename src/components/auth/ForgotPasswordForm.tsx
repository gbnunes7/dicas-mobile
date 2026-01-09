import useAuth from "@/src/hooks/useAuth";
import cpfValidator from "@/src/utils/cpf-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { MaskedTextInput } from "react-native-mask-text";
import { z } from "zod";
import ErrorMessage from "../global-components/ErrorMessage";
import ModalForgotPassword from "./ModalForgotPassword";

const schema = z.object({
  cpf: z
    .string()
    .min(1, "CPF é obrigatório")
    .min(14, "CPF inválido")
    .max(14, "CPF inválido")
    // .refine((value) => cpfValidator(value), "CPF inválido"),
});

type ForgotPasswordFormData = z.infer<typeof schema>;

const ForgotPasswordForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: { cpf: "" },
  });
  const [isModalVisible, setIsModalVisible] = useState(false);
  const { isForgotPassword, handleForgotPassword } = useAuth();

  const onForgotPassword = async ({ cpf }: ForgotPasswordFormData) => {
    await handleForgotPassword.mutateAsync(cpf).then(() => {
      setIsModalVisible(true);
    });
  };

  return (
    <>
      {isModalVisible && (
        <ModalForgotPassword
          modalVisible={isModalVisible}
          setModalVisible={setIsModalVisible}
        />
      )}
      <View className="w-full">
        <Controller
          name="cpf"
          control={control}
          render={({ field: { onChange, onBlur, value } }) => (
            <MaskedTextInput
              placeholder="Digite seu CPF"
              mask={"999.999.999-99"}
              placeholderTextColor={"#000"}
              keyboardType="default"
              style={{
                width: "100%",
                borderColor: errors.cpf ? "#ef4444" : "#CCCCCC",
                borderWidth: 1,
                borderRadius: 9999,
                paddingHorizontal: 16,
                paddingVertical: 12,
                textAlign: "center",
                marginBottom: 16,
                fontSize: 18,
              }}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
        {errors.cpf && <ErrorMessage>{errors.cpf.message}</ErrorMessage>}

        <TouchableOpacity
          className={`bg-[#FF6B47] rounded-full py-3 px-10 w-full mb-4 mt-4 shadow-lg ${
            isValid ? "opacity-100" : "opacity-50"
          }`}
          disabled={!isValid}
          onPress={handleSubmit(onForgotPassword)}
        >
          <Text className="text-white text-center text-xl font-bold">
            {isForgotPassword ? (
              <ActivityIndicator color={"#fff"} />
            ) : (
              "ENVIAR CÓDIGO"
            )}
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default ForgotPasswordForm;
