import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Text, TouchableOpacity, View } from "react-native";
import { z } from "zod";
import InputAuth from "../auth/InputAuth";

const schema = z.object({
  cardNumber: z.string().min(16, "Número do cartão inválido"),
  expiryDate: z.string().min(5, "Data de validade inválida"),
  cvv: z.string().min(3, "CVV inválido"),
  cardHolderName: z.string().min(3, "Nome do titular inválido"),
});

type FormData = z.infer<typeof schema>;

const FormSubscribePlan = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      cardNumber: "",
      expiryDate: "",
      cvv: "",
      cardHolderName: "",
    },
    mode: "onChange",
  });

  return (
    <View className="w-full px-6 py-8 gap-1">
      <Text className="text-[#FF6B47] font-semibold text-lg uppercase mb-4 ">
        Insira os dados do seu cartão
      </Text>

      <InputAuth
        control={form.control}
        name="cardNumber"
        placeholder="Número do cartão"
        mask="9999.9999.9999.9999"
      />
      <InputAuth
        placeholder="Validade"
        control={form.control}
        name="expiryDate"
        mask="99/99"
        error={form.formState.errors.expiryDate}
      />
      <InputAuth
        placeholder="CVV"
        control={form.control}
        name="cvv"
        mask="999"
        error={form.formState.errors.cvv}
      />

      <InputAuth
        control={form.control}
        name="cardHolderName"
        placeholder="Titular do cartão"
        error={form.formState.errors.cardHolderName}
      />

      <TouchableOpacity
        activeOpacity={0.9}
        className="bg-[#FF6B47] rounded-full py-3 mt-4"
        onPress={() => console.log("Assinar")}
      >
        <Text className="text-white text-lg font-semibold text-center">
          ASSINAR CLUBE MÃES AMIGAS
        </Text>
      </TouchableOpacity>
      <Text className="text-gray-500 text-xs text-center mt-2">
        Seus dados estão seguros e não serão compartilhados com terceiros. De
        acordo, com a Lei Geral de Proteção de Dados (LGPD), garantimos a
        privacidade e segurança das suas informações.
      </Text>
    </View>
  );
};

export default FormSubscribePlan;
