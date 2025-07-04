import useAuth from "@/src/hooks/useAuth";
import { useState } from "react";
import { ActivityIndicator, Text, TouchableOpacity } from "react-native";
import ModalComponent from "../global-components/ModalComponent";
import OTPInput from "./OTPInput";

type ModalConfirmAccountProps = {
  modalVisible: boolean;
  setModalVisible: (visible: boolean) => void;
};

const ModalConfirmAccount = ({
  modalVisible,
  setModalVisible,
}: ModalConfirmAccountProps) => {
  const { isActivatingAccount, handleActivateAccount, router } = useAuth();
  const [token, setToken] = useState("");

  const onActivateAccount = async () => {
    await handleActivateAccount.mutateAsync(token).then(() => {
      setModalVisible(false);
      router.push("/Login");
      alert("Conta ativada com sucesso!");
    });
  };

  return (
    <ModalComponent
      modalVisible={modalVisible}
      setModalVisible={setModalVisible}
    >
      <Text className="text-center text-2xl font-bold text-[#FF6B47]">
        Sua conta foi criada com sucesso!
      </Text>
      <Text className="text-center text-xl text-gray-600 mt-2">
        Verifique seu e-mail ou WhatsApp para confirmar o cadastro, e insira o
        código abaixo para ativar sua conta.
      </Text>
      <OTPInput length={6} onChange={(value) => setToken(value)} />
      <TouchableOpacity
        className="bg-[#FF6B47] rounded-full py-3 px-10 w-full mb-4 mt-4 shadow-lg"
        onPress={() => onActivateAccount()}
        disabled={isActivatingAccount || token.length < 6}
      >
        <Text className="text-white text-center text-xl font-bold">
          {isActivatingAccount ? (
            <ActivityIndicator color={"#fff"} />
          ) : (
            "ATIVAR CONTA"
          )}
        </Text>
      </TouchableOpacity>
    </ModalComponent>
  );
};

export default ModalConfirmAccount;
