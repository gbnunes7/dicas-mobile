import { AlertTriangle } from "lucide-react-native";
import { Text, View } from "react-native";
import ButtonAuth from "../auth/ButtonAuth";

type Props = {
  userName: string;
  onPress: () => void;
};
const SubscriptionNotice: React.FC<Props> = ({ userName, onPress }) => {
  return (
    <View className="w-full items-center px-6 mt-8 space-y-8 flex-1 gap-10">
      <View className="border border-gray-300 rounded-xl p-4 flex-row items-start bg-white w-full">
        <AlertTriangle color="#FF6B47" size={26} className="mt-1 mr-3" />
        <Text
          className="text-lg text-gray-700 leading-relaxed flex-1"
          style={{ lineHeight: 22 }}
        >
          <Text className="font-bold text-black text-xl">Atenção: </Text>
          essa tela não tem validade para apresentação nas empresas como
          liberação dos descontos! Entre nos cupons, clique em{" "}
          <Text className="font-semibold text-lg">“utilizar cupom”</Text> e
          valide através do QRCODE!
        </Text>
      </View>

      <View className="w-full border border-gray-300 rounded-xl py-6 px-4 items-center">
        <Text className="text-lg text-gray-500 font-semibold mb-2">
          {userName}
        </Text>
        <Text className="text-2xl text-[#FF6B47] font-semibold text-center leading-tight">
          Faça parte do{"\n"}Dicas Grande Tijuca!
        </Text>
      </View>

      {/* Botão CTA */}
      <ButtonAuth label="ASSINE AGORA" onPress={onPress} />
    </View>
  );
};

export default SubscriptionNotice;
