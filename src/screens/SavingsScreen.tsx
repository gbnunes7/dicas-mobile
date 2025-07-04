import { Bell, ChevronDown } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import MainContainer from "../components/global-components/MainContainer";
import BannerPerfil from "../components/profile/BannerPerfil";

const fetchEconomyData = async () => {

  // Simula delay da API
  await new Promise((res) => setTimeout(res, 1000));
  return {
    userName: "Guilherme Sendim",
    total: 0,
    periodValue: 0,
    periodLabel: "Últimos 30 dias",
  };
};

const SavingsScreen = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<{
    userName: string;
    total: number;
    periodValue: number;
    periodLabel: string;
  } | null>(null);

  useEffect(() => {
    fetchEconomyData().then((result) => {
      setData(result);
      setLoading(false);
    });
  }, []);

  if (loading || !data) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#FF6B47" />
      </View>
    );
  }

  return (
    <MainContainer>
      <View className="flex-row items-center justify-between pb-3 w-full">
        <Text className="font-semibold text-base text-[#666]">
          Olá {data.userName}, tudo bem?
        </Text>
        <TouchableOpacity>
          <Bell size={28} color="#FF6B47" />
        </TouchableOpacity>
      </View>

      <BannerPerfil page="O QUE ECONOMIZEI" userName={data.userName} />

      <View className="w-full mt-8">
        <View className="bg-white rounded-2xl shadow p-6">
          <View className="flex-row items-end justify-between">
            <View>
              <Text className="text-base text-[#666] mb-1 tracking-wide">
                VALOR TOTAL
              </Text>
              <Text className="text-[#FF6B47] font-extrabold text-2xl mb-4">
                R$ {Number(data.total).toFixed(2)}
              </Text>
              <Text className="text-base text-[#999] mb-1">
                ECONOMIA NO PERÍODO
              </Text>
              <Text className="text-[#FF6B47] font-bold text-xl">
                R$ {Number(data.periodValue).toFixed(2)}
              </Text>
            </View>
            <View className="flex-row items-center">
              <TouchableOpacity
                onPress={() => alert("Selecionar período")}
                className="bg-[#FFE1D6] px-4 py-2 rounded-full flex-row items-center"
              >
                <Text className="text-[#FF6B47] font-semibold text-sm mr-1">
                  {data.periodLabel}
                </Text>
                <ChevronDown size={16} color="#FF6B47" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      <View className="w-full mt-14">
        <View className="border border-[#FF6B47] rounded-2xl bg-[#FFF5EF] items-center py-8">
          <Text className="text-[#FF6B47] font-extrabold text-lg mb-2">
            {data.userName}
          </Text>
          <Text className="text-[#FF6B47] text-base mb-6 text-center">
            Você ainda não utilizou{" "}
            <Text className="font-bold">nenhum cupom!</Text> comece a
            economizar!
          </Text>
          <TouchableOpacity
            className="bg-[#FF6B47] px-12 py-4 rounded-full"
            onPress={() => alert("Ir para cupons")}
          >
            <Text className="text-white font-bold text-lg tracking-wider">
              COMECE A ECONOMIZAR!
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <View className="h-16" />
    </MainContainer>
  );
};

export default SavingsScreen;
