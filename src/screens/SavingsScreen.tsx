import { router } from "expo-router";
import { Bell } from "lucide-react-native";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import MainContainer from "../components/global-components/MainContainer";
import BannerPerfil from "../components/profile/BannerPerfil";
import useAuth from "../hooks/useAuth";

const SavingsScreen = () => {
  const { user } = useAuth();

  return (
    <MainContainer>
      <View className="flex-row items-center justify-between pb-3 w-full">
        <Text className="font-semibold text-base text-[#666]">
          Olá {user?.name}, tudo bem?
        </Text>
        <TouchableOpacity>
          <Bell size={28} color="#FF6B47" />
        </TouchableOpacity>
      </View>

      <BannerPerfil page="O QUE ECONOMIZEI" userName={user?.name as string} />

      <View className="w-full mt-8">
        <View className="bg-white rounded-2xl shadow p-6">
          <View className="flex-row items-end justify-between">
            <View>
              <Text className="text-base text-[#666] mb-1 tracking-wide">
                VALOR TOTAL
              </Text>
              <Text className="text-[#FF6B47] font-extrabold text-2xl mb-4">
                R$ {Number(user?.savings_balance).toFixed(2)}
              </Text>
            </View>
          </View>
        </View>
      </View>
      {user?.savings_balance === 0 && (
        <View className="w-full mt-14">
          <View className="border border-[#FF6B47] rounded-2xl bg-[#FFF5EF] items-center py-8">
            <Text className="text-[#FF6B47] font-extrabold text-lg mb-2">
              {user?.name}
            </Text>
            <Text className="text-[#FF6B47] text-base mb-6 text-center">
              Você ainda não utilizou{" "}
              <Text className="font-bold">nenhum cupom!</Text> comece a
              economizar!
            </Text>
            <TouchableOpacity
              className="bg-[#FF6B47] px-12 py-4 rounded-full"
              onPress={() => router.push("/(main)/(coupons)")}
            >
              <Text className="text-white font-bold text-lg tracking-wider">
                COMECE A ECONOMIZAR!
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <View className="h-16" />
    </MainContainer>
  );
};

export default SavingsScreen;
