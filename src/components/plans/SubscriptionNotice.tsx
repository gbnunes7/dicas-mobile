import { AlertTriangle, ExternalLink } from "lucide-react-native";
import { Text, View, Linking } from "react-native";
import ButtonAuth from "../auth/ButtonAuth";
import Constants from 'expo-constants';

type Props = {
  userName: string;
  onPress: () => void;
};

const SubscriptionNotice: React.FC<Props> = ({ userName, onPress }) => {
  const termsUrl = Constants.expoConfig?.extra?.urlUseTerms;
  const privacyPolicyUrl = Constants.expoConfig?.extra?.privacyPolicyUrl;

  return (
    <View className="w-full items-center px-6 mt-8 space-y-8 flex-1 gap-6">
      <View className="border border-gray-300 rounded-xl p-4 flex-row items-start bg-white w-full">
        <AlertTriangle color="#FF6B47" size={26} className="mt-1 mr-3" />
        <Text
          className="text-lg text-gray-700 leading-relaxed flex-1"
          style={{ lineHeight: 22 }}
        >
          <Text className="font-bold text-black text-xl">Atenção: </Text>
          essa tela não tem validade para apresentação nas empresas como
          liberação dos descontos! Entre nos cupons, clique em{" "}
          <Text className="font-semibold text-lg">"utilizar cupom"</Text> e
          valide através do QRCODE!
        </Text>
      </View>

      <View className="w-full border border-yellow-300 rounded-xl py-6 px-4 items-center bg-yellow-50">
        <Text className="text-lg text-gray-600 font-semibold mb-2">
          {userName}
        </Text>
        <Text className="text-2xl text-[#FF6B47] font-semibold text-center leading-tight mb-3">
          Faça parte do{"\n"}Dicas Grande Tijuca!
        </Text>
        <Text className="text-sm text-gray-500 text-center">
          Acesse nosso site para assinar e aproveitar todos os benefícios exclusivos.
        </Text>
      </View>

      {/* Botão CTA */}
      <View className="w-full flex-row items-center justify-center">
        <ButtonAuth label="ASSINAR PELO SITE" onPress={onPress} />
      </View>
      
      <View className="flex-row items-center justify-center">
        <ExternalLink size={16} color="#666" />
        <Text className="text-sm text-gray-500 ml-1">
          Você será redirecionado para o site
        </Text>
      </View>

      {/* Links para Termos de Uso e Política de Privacidade */}
      {(termsUrl || privacyPolicyUrl) && (
        <Text className="text-xs text-gray-500 text-center px-4 leading-4">
          Ao assinar, você concorda com nossos{" "}
          {termsUrl && (
            <Text
              className="text-[#FF6B47] underline"
              onPress={() => Linking.openURL(termsUrl)}
            >
              Termos de Uso
            </Text>
          )}
          {termsUrl && privacyPolicyUrl && " e "}
          {privacyPolicyUrl && (
            <Text
              className="text-[#FF6B47] underline"
              onPress={() => Linking.openURL(privacyPolicyUrl)}
            >
              Política de Privacidade
            </Text>
          )}
          .
        </Text>
      )}
    </View>
  );
};

export default SubscriptionNotice;
