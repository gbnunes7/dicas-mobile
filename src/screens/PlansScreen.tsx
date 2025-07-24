import { Bell } from "lucide-react-native";
import { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import Purchases from "react-native-purchases";

import MainContainer from "../components/global-components/MainContainer";
import FormSubscribePlan from "../components/plans/FormSubscribePlan";
import PlanCardRevenueCat from "../components/plans/Plans";
import Subscription from "../components/plans/Subscription";
import SubscriptionNotice from "../components/plans/SubscriptionNotice";
import BannerPerfil from "../components/profile/BannerPerfil";
import useAuth from "../hooks/useAuth";


const PlansScreen = () => {
  const { user } = useAuth();
  const userName = user?.name;

  const [step, setStep] = useState<
    "none" | "viewingPlans" | "fillingForm" | "subscribed"
  >("none");

  const [packages, setPackages] = useState<any[]>([]);

  const showSubscription = step === "subscribed";
  const showSubscriptionNotice = step === "none";
  const showPlans = step === "viewingPlans";
  const showForm = step === "fillingForm";

  const handleStartSubscription = () => {
    setStep("viewingPlans");
  };

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const offerings = await Purchases.getOfferings();
        if (offerings.current && offerings.current.availablePackages.length > 0) {
          setPackages(offerings.current.availablePackages);
        }
      } catch (error) {
        console.log("Erro ao buscar planos:", error);
      }
    };

    if (step === "viewingPlans") {
      fetchPlans();
    }
  }, [step]);

  return (
    <MainContainer>
      <View className="flex-row items-center justify-between pb-3 w-full">
        <Text className="font-semibold text-base text-[#666]">
          Olá {userName}, tudo bem?
        </Text>
        <TouchableOpacity>
          <Bell size={28} color="#FF6B47" />
        </TouchableOpacity>
      </View>

      <BannerPerfil page="SUA ASSINATURA" userName={userName!} />
      <View className="w-full my-3" />

      {showSubscription && <Subscription />}

      {showSubscriptionNotice && (
        <SubscriptionNotice userName={userName!} onPress={handleStartSubscription} />
      )}

      {showPlans && (
        <ScrollView showsVerticalScrollIndicator={false}>
          {packages.length > 0 ? (
            packages.map((pkg, index) => (
              <View key={pkg.identifier} className="mb-6">
                <PlanCardRevenueCat pkg={pkg} />
              </View>
            ))
          ) : (
            <Text className="text-sm text-gray-500">Carregando planos...</Text>
          )}
        </ScrollView>
      )}

      {showForm && <FormSubscribePlan />}
    </MainContainer>
  );
};

export default PlansScreen;
