import { AlertTriangle } from "lucide-react-native";
import { Text, View } from "react-native";

const Subscription = () => {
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
      <View className="w-full flex-row justify-between">
        <Text className="text-gray-700 font-extrabold text-2xl tracking-wide">
          Assinatura Dicas{"\n"}Grande Tijuca
        </Text>
        <Text className="text-2xl text-[#FF6B47] font-semibold text-center leading-tight">
            R$ 19,90
        </Text>
      </View>
    </View>
  );
};

export default Subscription;
