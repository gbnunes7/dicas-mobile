import { Bell } from "lucide-react-native";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import MainContainer from "../components/global-components/MainContainer";
import FormSubscribePlan from "../components/plans/FormSubscribePlan";
import Plans from "../components/plans/Plans";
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

  const showSubscription = step === "subscribed";
  const showSubscriptionNotice = step === "none";
  const showPlans = step === "viewingPlans";
  const showForm = step === "fillingForm";

  const handleStartSubscription = () => {
    setStep("viewingPlans");
  };

  const handleSelectPlan = () => {
    setStep("fillingForm");
  };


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
      {showPlans && <Plans onSelect={handleSelectPlan} />}
      {showForm && <FormSubscribePlan />}
    </MainContainer>
  );
};

export default PlansScreen;
