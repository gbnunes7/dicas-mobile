import { Check } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";
import Purchases, { PurchasesPackage } from "react-native-purchases";

interface PlanCardProps {
  pkg: PurchasesPackage;
}

const PlanCardRevenueCat = ({ pkg }: PlanCardProps) => {
  const benefits = [
    "Cupons ilimitados",
    "Economia até 50%",
    "Cupons VIP exclusivos",
    "Acesso antecipado a promoções",
    "Atendimento prioritário",
  ];

  const handleSelect = async () => {
    try {
      const purchaseInfo = await Purchases.purchasePackage(pkg);
      console.log("✅ Compra realizada:", purchaseInfo);
    } catch (e: any) {
      if (!e.userCancelled) {
        console.log("❌ Erro ao comprar:", e);
      } else {
        console.log("🟡 Compra cancelada pelo usuário.");
      }
    }
  };

  return (
    <View className="w-full rounded-2xl bg-white border border-gray-200 overflow-hidden">
      <View className="bg-[#FF6B47] px-4 py-4 flex-row justify-between items-center">
        <View>
          <Text className="text-white text-2xl font-semibold">
            {pkg.product.title || "Plano Premium"}
          </Text>
          <Text className="text-white text-base opacity-90">
            {pkg.product.description || "Para os maiores descontos"}
          </Text>
        </View>
        <View className="items-end">
          <Text className="text-white text-xl font-bold">
            {pkg.product.priceString}
          </Text>
          <Text className="text-white text-xs opacity-90">
            {pkg.product.subscriptionPeriod?.includes("month") || pkg.product.subscriptionPeriod?.includes("MONTH") ? "/mês" : "/ano"}
          </Text>
        </View>
      </View>

      <View className="px-4 py-5 space-y-3">
        {benefits.map((item, index) => (
          <View key={index} className="flex-row items-start space-x-2">
            <Check size={16} color="#FF6B47" className="mt-2" />
            <Text className="text-gray-700 text-lg ml-2">{item}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        onPress={handleSelect}
        activeOpacity={0.9}
        className="bg-[#FF6B47] mx-4 my-4 rounded-md py-3"
      >
        <Text className="text-white text-center font-semibold text-xl">
          Selecionar plano
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default PlanCardRevenueCat;
