import useAuth from "@/src/hooks/useAuth";
import { registerUrl } from "@/src/utils/constants";
import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import * as WebBrowser from 'expo-web-browser';
import { MaskedTextInput } from "react-native-mask-text";
import { z } from "zod";
import ErrorMessage from "../global-components/ErrorMessage";

const loginSchema = z.object({
  cpf: z
    .string()
    .min(1, "CPF é obrigatório")
    .min(14, "CPF inválido")
    .max(20, "CPF inválido"),
    // .refine((value) => cpfValidator(value), "CPF inválido"),
  password: z.string().min(1, "Senha é obrigatória"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const LoginRegisterForm = () => {
  const { cpf } = useLocalSearchParams<{ cpf?: string }>();
  const isCpfExists = cpf ?? false;
  const [isSecure, setIsSecure] = useState(true);

  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      cpf: isCpfExists || "",
      password: "",
    },
    mode: "onChange",
  });

  const { isCreatingSession, handleCreateSession } = useAuth();

  const onCreateSession = async (data: LoginFormData) => {
    await handleCreateSession.mutateAsync(data);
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
                color: "#000",
              }}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
        {errors.cpf && <ErrorMessage>{errors.cpf.message}</ErrorMessage>}

        <Controller
          name="password"
          control={control}
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={{ position: "relative", width: "100%" }}>
              <TextInput
                placeholder="Senha"
                secureTextEntry={isSecure}
                onBlur={onBlur}
                placeholderTextColor={"#000"}
                onChangeText={onChange}
                value={value}
                style={{
                  width: "100%",
                  borderColor: errors.password ? "#ef4444" : "#CCCCCC",
                  borderWidth: 1,
                  borderRadius: 9999,
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  textAlign: "center",
                  marginBottom: 4,
                  fontSize: 18,
                  color: "#000"
                }}
              />
              <TouchableOpacity
                onPress={() => setIsSecure((v) => !v)}
                style={{ position: "absolute", right: 16, top: 14 }}
              >
                <Ionicons
                  name={isSecure ? "eye-off-outline" : "eye-outline"}
                  size={24}
                  color="#999999"
                />
              </TouchableOpacity>
            </View>
          )}
        />
        {errors.password && (
          <ErrorMessage>{errors.password.message}</ErrorMessage>
        )}

        <TouchableOpacity
          className={`bg-[#FF6B47] rounded-full py-3 px-10 w-full mb-4 mt-4 shadow-lg ${isCreatingSession ? "opacity-50" : ""}`}
          onPress={handleSubmit(onCreateSession)}
          disabled={isCreatingSession}
          activeOpacity={0.8}
          style={{ minHeight: 44 }}
        >
          <Text className="text-white text-center text-xl font-bold">
            {isCreatingSession ? (
              <ActivityIndicator color={"#fff"} size={"small"} />
            ) : (
              "ENTRAR"
            )}
          </Text>
        </TouchableOpacity>
        <View className="flex-row items-center justify-between w-full mt-4 px-6">
          <TouchableOpacity>
            <Link href="/ForgotPassword" asChild>
              <Text className="text-[#FF6B47] font-bold">ESQUECI A SENHA</Text>
            </Link>
          </TouchableOpacity>
         
            <TouchableOpacity
              onPress={async () => {
                await WebBrowser.openBrowserAsync(registerUrl, {
                  presentationStyle: WebBrowser.WebBrowserPresentationStyle.FORM_SHEET,
                });
              }}
            >
              <Text className="text-[#FF6B47] font-bold">CADASTRE-SE AQUI</Text>
            </TouchableOpacity>
          
        </View>
      </View>
  );
};

export default LoginRegisterForm;
