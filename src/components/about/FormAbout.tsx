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
  phone_number: z.string().optional(),
  birth_date: z.string().optional(),
  cep: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  neighborhood: z.string().optional(),
  complement: z.string().optional(),
  address_number: z.string().optional(),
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
        birth_date: user.birth_date ? new Date(user.birth_date).toLocaleDateString("pt-BR") : "",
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

    const dataToUpdate: any = {
      name,
      email,
    };

    // Só adicionar telefone se preenchido
    if (phone_number && phone_number.trim()) {
      dataToUpdate.phone_number = phone_number;
    }

    // Só adicionar data de nascimento se preenchida
    if (birth_date && birth_date.trim()) {
      const [day, month, year] = birth_date.split("/");
      const birthDateISO = new Date(`${year}-${month}-${day}`).toISOString();
      dataToUpdate.birth_date = birthDateISO;
    }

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

    const dataToUpdate: any = {};

    // Só adicionar campos preenchidos
    if (cep && cep.trim()) dataToUpdate.cep = cep;
    if (address && address.trim()) dataToUpdate.address = address;
    if (city && city.trim()) dataToUpdate.city = city;
    if (state && state.trim()) dataToUpdate.state = state;
    if (neighborhood && neighborhood.trim()) dataToUpdate.neighborhood = neighborhood;
    if (complement && complement.trim()) dataToUpdate.complement = complement;
    if (address_number && address_number.trim()) dataToUpdate.address_number = address_number;

    // Só enviar se houver pelo menos um campo preenchido
    if (Object.keys(dataToUpdate).length > 0) {
      await handleUpdateUser.mutateAsync(dataToUpdate);
    }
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
