import { router } from "expo-router";
import { Bell, Search } from "lucide-react-native";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import CategoryItem from "../components/categories/CategoryItem";
import FilterChip from "../components/categories/FilterChip";
import DiscountCard from "../components/coupons/DiscountCard";
import MainContainer from "../components/global-components/MainContainer";
import useAuth from "../hooks/useAuth";
import useCoupons from "../hooks/useCoupons";
import { CouponListResponse } from "../services/get-coupons";

const CouponsScreen = () => {
  const [search, setSearch] = useState<string>("");
  const { user } = useAuth();
  
  // Verifica status do plano direto do backend (user.is_plan_active)
  const isPlanActive = user?.is_plan_active ?? false;
  const { useCategoriesQuery } = useCoupons();
  const { data, isLoading } = useCategoriesQuery();
  const categories = data?.categories;
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const [selectedKeyword, setSelectedKeyword] = useState<string | null>(null);

  const keyWords = [
    { id: 2, label: "50% de desconto" },
    { id: 3, label: "Compre 1, ganhe outro" },
    { id: 4, label: "Meus Favoritos" },
    { id: 5, label: "Meus Recomendados" },
    { id: 6, label: "Maiores Descontos" },
  ];

  const { useActiveCouponsQuery } = useCoupons();

  const { data: couponsData, isLoading: isCouponsLoading } =
    useActiveCouponsQuery();

  const toggleCategory = (category: string) => {
    setSelectedCategory((prev) => (prev === category ? null : category));
  };

  const toggleKeyword = (keyword: string) => {
    setSelectedKeyword((prev) => (prev === keyword ? null : keyword));
  };

  const sortByDiscount = (coupons: any[]) => {
    return coupons.sort((a, b) => {
      if (a.discount && b.discount) {
        return b.discount - a.discount;
      }
      return 0;
    });
  };

  const filterByFavorites = (coupons: CouponListResponse) => {
    return coupons.filter((coupon) =>
      coupon.favorites.some((f) => f.userId === user?.id)
    );
  };

  const filterByRecommendations = (coupons: CouponListResponse) => {
    return coupons.filter((coupon) =>
      coupon.recommendations.some((r) => r.userId === user?.id)
    );
  };

  const filteredCoupons = couponsData?.filter((coupon) => {
    const matchesCategory =
      !selectedCategory || coupon.categories.name === selectedCategory;

    const matchesKeyword =
      !selectedKeyword ||
      (selectedKeyword === "50% de desconto" &&
        coupon.discount === 50 &&
        coupon.type_discount === "Porcentagem") ||
      (selectedKeyword === "Compre 1, ganhe outro" &&
        coupon.type_benefit === "Brinde") ||
      (selectedKeyword === "Meus Favoritos" &&
        filterByFavorites(couponsData).includes(coupon)) ||
      (selectedKeyword === "Meus Recomendados" &&
        filterByRecommendations(couponsData).includes(coupon)) ||
      (selectedKeyword === "Maiores Descontos" &&
        sortByDiscount(couponsData).includes(coupon));

    return matchesCategory && matchesKeyword;
  });

  return (
    <MainContainer>
      <View className="flex-row items-center pb-2 bg-white">
        <Image
          source={require("../../assets/images/logo.png")}
          className="w-12 h-12 rounded-full"
        />
        <View className="flex-1 flex-row items-center bg-[#FFE1D6] rounded-lg px-3 py-1 ml-3">
          <Search size={18} color="#FF6B47" />
          <TextInput
            className="flex-1 ml-2 text-[#FF6B47]"
            placeholder={`${user?.name}, qual é sua dúvida?`}
            placeholderTextColor="#000"
            value={search}
            onChangeText={setSearch}
          />
        </View>
        <TouchableOpacity className="ml-4">
          <Bell size={22} color="#FF6B47" />
        </TouchableOpacity>
      </View>
      <View className="mt-3 px-4">
        {isLoading ? (
          <View className="items-center justify-center h-20">
            <ActivityIndicator size="large" color="#FF6B47" />
          </View>
        ) : (
          <FlatList
            data={categories}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            scrollEnabled={true}
            nestedScrollEnabled={true}
            renderItem={({ item }) => (
              <CategoryItem
                iconName={item.icon}
                name={item.name}
                onPress={() => toggleCategory(item.name)}
                isActive={selectedCategory === item.name}
              />
            )}
            ListEmptyComponent={() => (
              <View className="items-center justify-center h-20">
                <Text className="text-gray-500">
                  Nenhuma categoria encontrada
                </Text>
              </View>
            )}
          />
        )}
        <View className="border-[0.5px] mt-2 mb-5 border-gray-300" />
        <FlatList
          data={keyWords}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          scrollEnabled={true}
          nestedScrollEnabled={true}
          renderItem={({ item }) => (
            <FilterChip
              label={item.label}
              onPress={() => toggleKeyword(item.label)}
              isSelected={selectedKeyword?.includes(item.label) || false}
            />
          )}
          ListEmptyComponent={() => (
            <View className="items-center justify-center h-20">
              <Text className="text-gray-500">
                Nenhuma categoria encontrada
              </Text>
            </View>
          )}
        />
      </View>
      {isCouponsLoading ? (
        <View className="items-center justify-center h-20">
          <ActivityIndicator size="large" color="#FF6B47" />
        </View>
      ) : (
        <View className="flex-1">
          <FlatList
            showsVerticalScrollIndicator={false}
            data={filteredCoupons}
            keyboardShouldPersistTaps="handled"
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={true}
            nestedScrollEnabled={true}
            contentContainerStyle={{ paddingBottom: 20 }}
            renderItem={({ item }) => (
              <TouchableOpacity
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
              >
                <DiscountCard
                  benefit={item.benefit}
                  discount={item.discount!}
                  title={item.enterprise.name}
                  typeDiscount={item.type_discount}
                  logo={item.enterprise.image_url || ""}
                  typeOfBenefit={item.type_benefit}
                />
              </TouchableOpacity>
            )}
            ListEmptyComponent={() => (
              <View className="items-center justify-center h-20">
                <Text className="text-gray-500">Nenhum cupom encontrado</Text>
              </View>
            )}
          />
        </View>
      )}
    </MainContainer>
  );
};

export default CouponsScreen;
