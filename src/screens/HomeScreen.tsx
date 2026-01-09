import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import HighlightCoupon from "../components/coupons/HighlightCoupon";
import MainContainer from "../components/global-components/MainContainer";
import RenderCoupons from "../components/Home/RenderCoupons";
import useAuth from "../hooks/useAuth";
import useCoupons from "../hooks/useCoupons";

const HomeScreen = () => {
  const { user } = useAuth();
  const { useActiveCouponsQuery } = useCoupons();
  const { data: coupons, isLoading } = useActiveCouponsQuery();
  const router = useRouter();
  
  // Verifica status do plano direto do backend (user.is_plan_active)
  const isPlanActive = user?.is_plan_active ?? false;

  const recommendationsCoupons = coupons
    ?.sort((a, b) => b.number_of_recommendations - a.number_of_recommendations)
    .slice(0, 5);

  const highlitedCoupon = coupons?.find((coupon) => coupon.is_highlighted);

  return (
    <MainContainer scrollEnabled={true}>
      <View className="items-center gap-8 py-8">
        <Image
          source={require("../../assets/images/logo.png")}
          className="w-[150px] h-[150px] mb-6 rounded"
          resizeMode="contain"
        />
        <Text className="text-2xl text-center text-[#666666]">
          Bem-vindo,{" "}
          <Text className="text-[#FF6B47] font-bold">{user?.name}!</Text>
        </Text>
        {!isPlanActive && (
          <>
            <Text className="text-xl text-center text-[#666666]">
              Assine para ser um membro e aproveite os benefícios exclusivos!
            </Text>
            <TouchableOpacity
              className="bg-[#FF6B47] rounded-full py-3 px-10 w-full mb-4 mt-4 shadow-lg"
              onPress={() => router.push("/(main)/(profile)/Plans")}
            >
              <Text className="text-white text-center text-xl font-bold">
                CLIQUE AQUI PARA ASSINAR
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {isLoading ? (
        <ActivityIndicator color={"#FF6B47"} />
      ) : !highlitedCoupon ? (
        <>
          <View className="flex-1 justify-center items-center">
            <Text className="text-xl text-center text-[#666666] mb-8">
              Nenhum cupom em destaque no momento.
            </Text>
          </View>
        </>
      ) : (
        <>
          <View className="mb-6 gap-4 justify-center items-center">
            <Text className="text-2xl text-center font-bold text-[#FF6B47] mb-1">
              CUPOM DESTAQUE
            </Text>
            <TouchableOpacity
              onPress={() => {
                if (!isPlanActive)
                  return Alert.alert(
                    "Atenção",
                    "Você precisa ser um membro ativo para acessar os cupons.",
                    [{ text: "OK" }]
                  );
                if (highlitedCoupon?.id) {
                  router.push({
                    pathname: "/CouponsDetail",
                    params: { id: highlitedCoupon.id.toString() },
                  });
                }
              }}
              className="w-full"
            >
              <HighlightCoupon
                image={highlitedCoupon?.enterprise.image_url || ""}
                subtitle={highlitedCoupon?.benefit || ""}
              />
            </TouchableOpacity>
          </View>
        </>
      )}
      <View className="mb-6">
        <Text className="text-2xl text-center font-bold text-[#FF6B47] mb-1">
          TOP 5 CUPONS
        </Text>
        <Text className="text-center text-[#999] mb-4">
          cupons mais recomendados.
        </Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          nestedScrollEnabled={true}
          scrollEnabled={true}
        >
          <View className="flex-row gap-4 px-1">
            {recommendationsCoupons?.map((item) => (
              <TouchableOpacity
                key={item.id}
                onPress={() => {
                  if (!isPlanActive)
                    return Alert.alert(
                      "Atenção",
                      "Você precisa ser um membro ativo para acessar os cupons.",
                      [{ text: "OK" }]
                    );
                  if (highlitedCoupon?.id) {
                    router.push({
                      pathname: "/CouponsDetail",
                      params: { id: highlitedCoupon.id.toString() },
                    });
                  }
                }}
              >
                <RenderCoupons
                  image={item.enterprise.image_url || ""}
                  name={item.enterprise.name}
                  onPress={() => {
                    if (!isPlanActive)
                      return Alert.alert(
                        "Atenção",
                        "Você precisa ser um membro ativo para acessar os cupons.",
                        [{ text: "OK" }]
                      );
                    router.push({
                      pathname: "/CouponsDetail",
                      params: { id: item.id.toString() },
                    });
                  }}
                  used={item.number_of_recommendations}
                />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    </MainContainer>
  );
};

export default HomeScreen;
