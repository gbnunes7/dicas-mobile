import useAuth from "@/src/hooks/useAuth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { View } from "react-native";
import { z } from "zod";
import ButtonAuth from "./ButtonAuth";
import InputAuth from "./InputAuth";
import InputCheckbox from "./InputCheckboxAuth";
import ModalConfirmAccount from "./ModalConfirmAccount";
import PasswordInput from "./PasswordInput";

const step1Schema = z
  .object({
    fullName: z.string().min(1, "Nome é obrigatório"),
    email: z.string().email("Email inválido"),
    phone: z.string().min(1, "Telefone é obrigatório"),
    cpf: z.string().min(14, "CPF inválido"),
    birthDate: z.string().min(1, "Data de nascimento obrigatória"),
    password: z.string().min(6, "Senha mínima 6 caracteres"),
    confirmPassword: z.string().min(6, "As senhas não coincidem"),
    acceptedTerms: z.boolean().refine((val) => val === true, {
      message: "Você deve aceitar os termos",
    }),
    acceptedEmailMarketing: z.boolean().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "As senhas não coincidem",
        path: ["confirmPassword"],
      });
    }
  });

const step2Schema = z.object({
  cep: z.string().min(1, "CEP obrigatório"),
  logradouro: z.string().min(1, "Logradouro obrigatório"),
  numero: z.string().min(1, "Número obrigatório"),
  complemento: z.string().optional(),
  bairro: z.string().min(1, "Bairro obrigatório"),
  cidade: z.string().min(1, "Cidade obrigatória"),
  estado: z.string().min(1, "Estado obrigatório"),
});

const RegisterForm = () => {
  const { cpf } = useLocalSearchParams<{ cpf?: string }>();
  const [step1Data, setStep1Data] = useState<Record<string, any>>({});
  const [step, setStep] = useState(1);

  const {
    control: control1,
    handleSubmit: handleSubmit1,
    formState: { errors: errors1 },
    reset: reset1,
  } = useForm({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      cpf: cpf ?? "",
      birthDate: "",
      password: "",
      confirmPassword: "",
      acceptedTerms: false,
      acceptedEmailMarketing: false,
    },
  });

  const {
    control: control2,
    handleSubmit: handleSubmit2,
    formState: { errors: errors2 },
    reset: reset2,
  } = useForm({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      cep: "",
      logradouro: "",
      numero: "",
      complemento: "",
      bairro: "",
      cidade: "",
      estado: "",
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (step === 2) {
      reset2({
        cep: "",
        logradouro: "",
        numero: "",
        complemento: "",
        bairro: "",
        cidade: "",
        estado: "",
      });
    }
  }, [step, reset2]);

  const { handleRegisterUser, isRegisteringUser } = useAuth();

  const onSubmitStep1 = (data: any) => {
    setStep1Data(data);
    setStep(2);
  };

  const onSubmitStep2 = (data: any) => {
    const finalData = { ...step1Data, ...data };

    const payload = {
      name: finalData.fullName,
      phoneNumber: finalData.phone,
      isAcceptMarketingEmails: finalData.acceptedEmailMarketing ?? false,
      address: finalData.logradouro,
      addressComplement: finalData.complemento ?? "",
      addressNumber: finalData.numero,
      cep: finalData.cep,
      city: finalData.cidade,
      neighborhood: finalData.bairro,
      state: finalData.estado,
      birthDate: finalData.birthDate,
      cpf: finalData.cpf,
      email: finalData.email,
      password: finalData.password,
    };
    handleRegisterUser.mutate(payload, {
      onSuccess: () => {
        setIsModalConfirmAccountVisible((prev) => !prev);
      },
    });
  };

  const goBackToStep1 = () => {
    setStep(1);
    reset2();
  };

  const [isModalConfirmAccountVisible, setIsModalConfirmAccountVisible] =
    useState(false);

  return (
    <>
      {isModalConfirmAccountVisible && (
        <ModalConfirmAccount
          modalVisible={isModalConfirmAccountVisible}
          setModalVisible={setIsModalConfirmAccountVisible}
        />
      )}
      <View className="flex-1 bg-white p-6 w-full">
        {step === 1 ? (
          <View className="space-y-4">
            <InputAuth
              control={control1}
              name="fullName"
              placeholder="Nome completo"
              error={errors1.fullName}
            />
            <InputAuth
              control={control1}
              name="email"
              placeholder="Email"
              error={errors1.email}
            />
            <InputAuth
              control={control1}
              name="phone"
              placeholder="Telefone"
              error={errors1.phone}
              mask="(99) 99999-9999"
            />
            <InputAuth
              control={control1}
              name="cpf"
              placeholder="CPF"
              error={errors1.cpf}
              mask="999.999.999-99"
            />
            <InputAuth
              control={control1}
              name="birthDate"
              placeholder="Data de nascimento"
              error={errors1.birthDate}
              mask="99/99/9999"
            />
            <PasswordInput
              control={control1}
              name="password"
              placeholder="Senha"
              error={errors1.password}
            />
            <PasswordInput
              control={control1}
              name="confirmPassword"
              placeholder="Repita a senha"
              error={errors1.confirmPassword}
            />
            <InputCheckbox
              control={control1}
              name="acceptedTerms"
              label="Concordo com os termos de uso"
              error={errors1.acceptedTerms}
            />
            <InputCheckbox
              control={control1}
              name="acceptedEmailMarketing"
              label="Aceito receber ofertas via whatsapp e email"
              error={errors1.acceptedEmailMarketing}
            />
            <View className="h-4" />
            <ButtonAuth
              onPress={handleSubmit1(onSubmitStep1)}
              label="CONTINUAR"
            />
          </View>
        ) : (
          <View key={`step-2-${step}`} className="space-y-4">
            <InputAuth
              control={control2}
              name="cep"
              placeholder="CEP"
              error={errors2.cep}
              mask="99999-999"
            />
            <InputAuth
              control={control2}
              name="logradouro"
              placeholder="Logradouro"
              error={errors2.logradouro}
            />
            <InputAuth
              control={control2}
              name="numero"
              placeholder="Número"
              error={errors2.numero}
            />
            <InputAuth
              control={control2}
              name="complemento"
              placeholder="Complemento"
              error={errors2.complemento}
            />
            <InputAuth
              control={control2}
              name="bairro"
              placeholder="Bairro"
              error={errors2.bairro}
            />
            <InputAuth
              control={control2}
              name="cidade"
              placeholder="Cidade"
              error={errors2.cidade}
            />
            <InputAuth
              control={control2}
              name="estado"
              placeholder="Estado"
              error={errors2.estado}
            />
            <View className="h-4 my-2" />

            <View className="flex-col space-y-2 gap-2">
              <View className="flex-1">
                <ButtonAuth
                  onPress={handleSubmit2(onSubmitStep2)}
                  isLoading={isRegisteringUser}
                  label="REGISTRAR"
                />
              </View>
              <View className="flex-1">
                <ButtonAuth onPress={goBackToStep1} label="VOLTAR" />
              </View>
            </View>
          </View>
        )}
      </View>
    </>
  );
};

export default RegisterForm;
