import { AlertTriangle, CheckCircle } from "lucide-react-native";
import { Text, View } from "react-native";
import { User } from "../../types/user";

type Props = {
  user: User | null;
};

const Subscription = ({ user }: Props) => {
  const formatDate = (dateString?: string | null) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const getPlanPeriodLabel = (period?: 'MONTHLY' | 'YEARLY' | null) => {
    if (!period) return '-';
    return period === 'MONTHLY' ? 'Mensal' : 'Anual';
  };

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

      {/* Status do Plano */}
      <View className="w-full border border-green-300 rounded-xl p-4 bg-green-50">
        <View className="flex-row items-center mb-3">
          <CheckCircle color="#22c55e" size={24} />
          <Text className="text-xl font-bold text-green-700 ml-2">
            Plano Ativo
          </Text>
        </View>
        
        <View className="space-y-2">
          <View className="flex-row justify-between">
            <Text className="text-gray-600">Período:</Text>
            <Text className="font-semibold text-gray-800">
              {getPlanPeriodLabel(user?.plan_period)}
            </Text>
          </View>
          
          <View className="flex-row justify-between">
            <Text className="text-gray-600">Expira em:</Text>
            <Text className="font-semibold text-gray-800">
              {formatDate(user?.plan_expires_at)}
            </Text>
          </View>
        </View>
      </View>

      <View className="w-full flex-row justify-between items-center">
        <Text className="text-gray-700 font-extrabold text-2xl tracking-wide">
          Assinatura Dicas{"\n"}Grande Tijuca
        </Text>
        <View className="bg-green-100 px-3 py-1 rounded-full">
          <Text className="text-green-700 font-semibold">
            ✓ Ativa
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Subscription;
