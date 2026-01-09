import { Bell } from "lucide-react-native";
import React from "react";
import { Linking, Text, View } from "react-native";

import MainContainer from "../components/global-components/MainContainer";
import Subscription from "../components/plans/Subscription";
import SubscriptionNotice from "../components/plans/SubscriptionNotice";
import BannerPerfil from "../components/profile/BannerPerfil";
import useAuth from "../hooks/useAuth";
import { subscriptionUrl } from "../utils/constants";

export default function PlansScreen() {
  const { user } = useAuth();
  const userName = user?.name ?? "usuário";

  const isPlanActive = user?.is_plan_active ?? false;

  const handleOpenSubscription = () => {
    if (subscriptionUrl) {
      Linking.openURL(subscriptionUrl);
    }
  };

  return (
    <MainContainer>
      <View className="flex-row items-center justify-between pb-3 w-full">
        <Text className="font-semibold text-base text-[#666]">
          Olá {userName}, tudo bem?
        </Text>
        <Bell size={28} color="#FF6B47" />
      </View>

      <BannerPerfil page="SUA ASSINATURA" userName={userName} />
      <View className="w-full my-3" />

      {isPlanActive ? (
        <Subscription user={user} />
      ) : (
        <SubscriptionNotice userName={userName} onPress={handleOpenSubscription} />
      )}
    </MainContainer>
  );
}
