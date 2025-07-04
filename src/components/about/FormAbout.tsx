import useAuth from "@/src/hooks/useAuth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { ScrollView, Text, View } from "react-native";
import { z } from "zod";
import ButtonAuth from "../auth/ButtonAuth";
import InputAuth from "../auth/InputAuth";

const schema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  email: z.string().email("Email inválido").min(1, "Email é obrigatório"),
  cpf: z.string().min(1, "CPF é obrigatório"),
  phone_number: z.string().min(1, "Telefone é obrigatório"),
  birth_date: z.string().min(1, "Data de nascimento é obrigatória"),
  cep: z.string().min(1, "CEP é obrigatório"),
  address: z.string().min(1, "Endereço é obrigatório"),
  city: z.string().min(1, "Cidade é obrigatória"),
  state: z.string().min(1, "Estado é obrigatório"),
  neighborhood: z.string().min(1, "Bairro é obrigatório"),
  complement: z.string().optional(),
  address_number: z.string().min(1, "Número é obrigatório"),
});

type FormData = z.infer<typeof schema>;

const FormAbout = () => {
  const { user } = useAuth();

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      cpf: "",
      phone_number: "",
      birth_date: "",
      cep: "",
      address: "",
      city: "",
      state: "",
      neighborhood: "",
      complement: "",
      address_number: "",
    },
  });

  useEffect(() => {
    if (user) {
      form.reset({
        name: user.name || "",
        email: user.email || "",
        cpf: user.cpf || "",
        phone_number: user.phone_number || "",
        birth_date: new Date(user.birth_date).toLocaleDateString("pt-BR") || "",
        cep: user.cep || "",
        address: user.address || "",
        city: user.city || "",
        state: user.state || "",
        neighborhood: user.neighborhood || "",
        complement: user.address_complement || "",
        address_number: user.address_number || "",
      });
    }
  }, [user, form]);

  const { isUserUpdated, handleUpdateUser } = useAuth();

  const onSubmitPersonal = async (data: FormData) => {
    const { name, email, phone_number, birth_date } = data;

    const [day, month, year] = birth_date.split("/");
    const birthDateISO = new Date(`${year}-${month}-${day}`).toISOString();

    const dataToUpdate = {
      name,
      email,
      phone_number,
      birth_date: birthDateISO,
    };

     await handleUpdateUser.mutateAsync(dataToUpdate);
  };

  const onSubmitAddress = async (data: FormData) => {
    const {
      cep,
      address,
      city,
      state,
      neighborhood,
      complement,
      address_number,
    } = data;

    const dataToUpdate = {
      cep,
      address,
      city,
      state,
      neighborhood,
      complement,
      address_number,
    };

    await handleUpdateUser.mutateAsync(dataToUpdate);
  };

  return (
    <ScrollView
      className="flex-1 px-4"
      contentContainerStyle={{ paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Text className="text-gray-700 text-start mb-6 text-xl">
        Dados Cadastrais
      </Text>

      <InputAuth
        control={form.control}
        name="name"
        error={form.formState.errors.name}
      />
      <InputAuth
        control={form.control}
        name="email"
        error={form.formState.errors.email}
      />
      <InputAuth
        control={form.control}
        name="cpf"
        error={form.formState.errors.cpf}
        mask={"999.999.999-99"}
        blocked
      />
      <InputAuth
        control={form.control}
        name="phone_number"
        error={form.formState.errors.phone_number}
        mask={"(99) 99999-9999"}
      />
      <InputAuth
        control={form.control}
        name="birth_date"
        error={form.formState.errors.birth_date}
      />

      <ButtonAuth
        label="SALVAR NOVOS DADOS PESSOAIS"
        onPress={form.handleSubmit(onSubmitPersonal)}
        isLoading={isUserUpdated}
      />

      <View className="w-full my-10 border-[1px] border-dotted border-gray-300" />

      <Text className="text-gray-700 text-start mb-6 mt-4 text-xl">
        Dados de Endereço
      </Text>

      <InputAuth
        control={form.control}
        name="cep"
        error={form.formState.errors.cep}
        mask={"99999-999"}
      />
      <InputAuth
        control={form.control}
        name="address"
        error={form.formState.errors.address}
      />
      <InputAuth
        control={form.control}
        name="city"
        error={form.formState.errors.city}
      />
      <InputAuth
        control={form.control}
        name="state"
        error={form.formState.errors.state}
      />
      <InputAuth
        control={form.control}
        name="neighborhood"
        error={form.formState.errors.neighborhood}
      />
      <InputAuth
        control={form.control}
        name="complement"
        error={form.formState.errors.complement}
      />
      <InputAuth
        control={form.control}
        name="address_number"
        error={form.formState.errors.address_number}
      />
      <ButtonAuth
        label="SALVAR NOVOS DADOS DE ENDEREÇO"
        onPress={form.handleSubmit(onSubmitAddress)}
        isLoading={isUserUpdated}
      />
    </ScrollView>
  );
};

export default FormAbout;
