import useAuth from "@/src/hooks/useAuth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { MaskedTextInput } from "react-native-mask-text";
import { z } from "zod";
import ErrorMessage from "../global-components/ErrorMessage";

const preLoginSchema = z.object({
  cpf: z
    .string()
    .min(1, "CPF é obrigatório")
    .min(14, "CPF inválido")
    .max(14, "CPF inválido")
    // .refine((value) => cpfValidator(value), "CPF inválido"),
});

type PreLoginFormData = z.infer<typeof preLoginSchema>;

const PreLoginRegisterForm = () => {
  const {
    control,
    formState: { errors, isValid },
    handleSubmit,
  } = useForm<PreLoginFormData>({
    resolver: zodResolver(preLoginSchema),
    defaultValues: {
      cpf: "",
    },
    mode: "onChange",
  });

  const { handleFetchUserByCpf, isFetchingUserByCpf } = useAuth();

  const handleFetch = async (data: PreLoginFormData) => {
    await handleFetchUserByCpf.mutateAsync({cpf: data.cpf});
  };

  return (
    <View className="w-full">
      <Controller
        name="cpf"
        control={control}
        render={({ field: { onChange, onBlur, value } }) => (
          <MaskedTextInput
            placeholder="Digite seu CPF"
            mask={"999.999.999-99"}
            keyboardType="default"
            placeholderTextColor={"#000"}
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
              color: "#000"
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
        disabled={!isValid || isFetchingUserByCpf}
        onPress={handleSubmit(handleFetch)}
        activeOpacity={0.8}
        style={{ minHeight: 44 }}
      >
        <Text className="text-white text-center text-xl font-bold">
          {isFetchingUserByCpf ? <ActivityIndicator color={"#fff"}/> : "CONTINUAR"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default PreLoginRegisterForm;
