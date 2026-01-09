import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Bell } from "lucide-react-native";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MainContainer from "../components/global-components/MainContainer";
import BannerPerfil from "../components/profile/BannerPerfil";
import NoDataCard from "../components/profile/favorites/NoDataCard";
import PartnerCard from "../components/profile/favorites/PartnerCard";
import useAuth from "../hooks/useAuth";
import useCoupons from "../hooks/useCoupons";

const RecommendationsScreen = () => {
  const { user } = useAuth();
  const userName = user?.name;
  const { useCouponsRecommendedQuery } = useCoupons();

  const { data: recommendedCoupons, isLoading, isError } = useCouponsRecommendedQuery(
    user?.id!
  );

  const router = useRouter()

  if (isError) {
    return (
      <MainContainer>
        <Text className="text-red-500 text-center mt-4">
          Ocorreu um erro ao carregar os cupons favoritos.
        </Text>
      </MainContainer>
    );
  }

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
      <BannerPerfil page="CUPONS RECOMENDADOS" userName={userName!} />

      <View className="flex-1 w-full gap-10 mt-4">
        {isLoading ? (
          <ActivityIndicator
            size="large"
            color="#FF6B47"
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          />
        ) : (
          <FlatList
            data={recommendedCoupons}
            keyExtractor={(item) => item.coupon.id.toString()}
            renderItem={({ item }) => (
              <PartnerCard
                imageUrl={item.coupon.enterprise.image_url || ""}
                title={item.coupon.enterprise.name}
                subtitle={item.coupon.benefit}
                icon={
                  <MaterialCommunityIcons
                    name="thumb-up-outline"
                    size={24}
                    color="#FF6B47"
                  />
                }
                onPress={() =>
                  router.push({
                    pathname: "/CouponsDetail",
                    params: { id: item.coupon.id.toString() }
                  })
                }
              />
            )}
            contentContainerStyle={{ paddingBottom: 20 }}
            showsVerticalScrollIndicator={false}
            scrollEnabled={true}
            nestedScrollEnabled={true}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={
              <NoDataCard
                userName={userName!}
                onRecommend={() => router.push("/(main)/(coupons)")}
                isFavorite={false}
              />
            }
          />
        )}
      </View>
    </MainContainer>
  );
};

export default RecommendationsScreen;
