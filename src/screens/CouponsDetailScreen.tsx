import { Clock, Heart, MapPin, Share2, Smartphone } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CustomDiscountCard from "../components/coupons/CustomDiscountCard";
import ModalChooseCouponMethod from "../components/coupons/ModalChooseCouponMethod";
import { ModalScanner } from "../components/coupons/ModalCouponScanner";
import ModalUseCouponOnline from "../components/coupons/ModalUseCouponOnline";
import MainContainer from "../components/global-components/MainContainer";
import useAuth from "../hooks/useAuth";
import useCoupons from "../hooks/useCoupons";
import { CouponResponse } from "../services/get-coupons";
import { splitByDotWithBreak } from "../utils/splitWithBreakdown";

type CouponDetailsScreenProps = { id: number };

const CouponDetailsScreen: React.FC<CouponDetailsScreenProps> = ({ id }) => {
  const [coupon, setCoupon] = useState<CouponResponse | null | undefined>(null);
  const [isModalScannerVisible, setIsModalScannerVisible] = useState(false);
  const [isModalChooseMethodVisible, setIsModalChooseMethodVisible] = useState(false);
  const [scannerMode, setScannerMode] = useState<"scan" | "manual">("scan");

  const {
    useActiveCouponsQuery,
    useFavoriteCouponMutation,
    useRecommendCouponMutation,
    useUnfavoriteCouponMutation,
    useUnrecommendCouponMutation,
  } = useCoupons();

  const favoriteMutation = useFavoriteCouponMutation();
  const unfavoriteMutation = useUnfavoriteCouponMutation();
  const recommendMutation = useRecommendCouponMutation();
  const unrecommendMutation = useUnrecommendCouponMutation();

  const { data: couponsData, isLoading: isCouponsLoading } =
    useActiveCouponsQuery();

  const { user } = useAuth();

  const [isFavorited, setIsFavorited] = useState(false);
  const [isRecommended, setIsRecommended] = useState(false);
  const [isModalOnlineVisible, setIsModalOnlineVisible] = useState(false);

  const { useRedeemCoupon } = useCoupons();
  const redeemCoupon = useRedeemCoupon();

  const handleToggleModal = () => {
    if (!coupon) return;
    if (coupon.type_of_coupon === "Cupom Online") {
      setIsModalOnlineVisible((prev) => !prev);
    } else {
      // Para cupom físico, mostra primeiro a tela de escolha
      setIsModalChooseMethodVisible(true);
    }
  };

  const handleChooseManual = () => {
    setIsModalChooseMethodVisible(false);
    setScannerMode("manual");
    setIsModalScannerVisible(true);
  };

  const handleChooseScan = () => {
    setIsModalChooseMethodVisible(false);
    setScannerMode("scan");
    setIsModalScannerVisible(true);
  };

  const handleToggleFavorite = () => {
    if (!coupon || !user?.id) return;

    if (isFavorited) {
      unfavoriteMutation.mutate({ couponId: coupon.id, userId: user.id });
      setIsFavorited(false);
    } else {
      favoriteMutation.mutate({ couponId: coupon.id, userId: user.id });
      setIsFavorited(true);
    }
  };

  const handleToggleRecommend = () => {
    if (!coupon || !user?.id) return;

    if (isRecommended) {
      unrecommendMutation.mutate({ couponId: coupon.id, userId: user.id });
      setIsRecommended(false);
    } else {
      recommendMutation.mutate({ couponId: coupon.id, userId: user.id });
      setIsRecommended(true);
    }
  };

  useEffect(() => {
    if (!isCouponsLoading && id) {
      const found = couponsData?.find((c) => c.id === Number(id));
      setCoupon(found);
    }
  }, [isCouponsLoading, id, couponsData]);

  const handleContinueUseOnlineCoupon = () => {
    if (!coupon) return;

    Alert.alert(
      "Atenção",
      "Esse cupom é válido apenas para compras online. Ao clicar para continuar, seu cupom sera contabilizado e você será direcionado ao site da empresa.",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Continuar",
          onPress: () => {
            setIsModalOnlineVisible(false);
            redeemCoupon.mutateAsync({
              couponCode: coupon.code,
              userId: user?.id!,
            }).then(() => {
              Alert.alert("Sucesso", "Cupom resgatado com sucesso!", [
                { text: "OK", onPress: () => setIsModalOnlineVisible(false) },
              ]);
            })
          },
        },
      ]
    );
  };

  if (isCouponsLoading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator color={"#FF6B47"} />
      </View>
    );
  }

  if (!coupon) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-[#FF6B47] font-bold text-2xl">
          Cupom não encontrado
        </Text>
      </View>
    );
  }

  return (
    <>
      <ModalChooseCouponMethod
        visible={isModalChooseMethodVisible}
        onClose={() => setIsModalChooseMethodVisible(false)}
        onChooseManual={handleChooseManual}
        onChooseScan={handleChooseScan}
        companyName={coupon.enterprise.name || "Sem nome"}
        benefit={coupon.benefit || "Sem benefício"}
      />
      <ModalScanner
        onClose={() => setIsModalScannerVisible(false)}
        visible={isModalScannerVisible}
        mode={scannerMode}
      />
      <ModalUseCouponOnline
        onContinue={handleContinueUseOnlineCoupon}
        visible={isModalOnlineVisible}
        onClose={() => setIsModalOnlineVisible((prev) => !prev)}
        companyName={coupon.enterprise.name || "Sem nome"}
        benefit={coupon.benefit || "Sem benefício"}
        code={coupon.code || "Sem código"}
      />
      <MainContainer scrollEnabled>
        <CustomDiscountCard
          benefit={coupon?.benefit}
          discount={coupon?.discount!}
          typeOfBenefit={coupon?.type_benefit}
          typeDiscount={coupon?.type_discount}
          logo={coupon.enterprise.image_url || ""}
        />
        <TouchableOpacity
          onPress={handleToggleModal}
          className="bg-[#FF6B47] p-4 rounded-full mb-6 items-center"
        >
          <Text className="text-white font-bold text-lg">UTILIZAR CUPOM</Text>
        </TouchableOpacity>
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-[#222] font-bold text-xl">
              {coupon?.enterprise.name}
            </Text>
            <Text className="text-[#888] text-lg">
              {coupon?.categories.name}
            </Text>
          </View>
          <TouchableOpacity onPress={handleToggleFavorite}>
            <Heart
              size={22}
              color={isFavorited ? "#FF6B47" : "#CCC"}
              fill={isFavorited ? "#FF6B47" : "none"}
            />
          </TouchableOpacity>
        </View>
        <View className="mb-6">
          {splitByDotWithBreak(coupon?.enterprise.description || "").map(
            (sentence, idx) => (
              <Text
                key={idx}
                className="text-[#444] leading-relaxed text-lg mb-2"
              >
                {sentence}
              </Text>
            )
          )}
        </View>
        <Text className="text-[#FF6B47] font-bold text-2xl mb-2">
          Horário de utilização do cupom:
        </Text>
        {coupon?.usageHours?.map((usage, index) => (
          <View key={index} className="flex-row items-center mb-2 gap-2">
            <Clock size={16} color="#FF6B47" className="mr-2" />
            <Text className="text-[#444] text-lg">
              <Text className="font-bold text-lg">{usage.day}:</Text>{" "}
              {usage.from} às {usage.to}
            </Text>
          </View>
        ))}
        <View className="mt-6 mb-2">
          <Text className="text-[#FF6B47] font-bold text-2xl mb-2">
            Contato:
          </Text>
          <View className="flex-row items-center gap-2 mb-1">
            <Smartphone size={18} color="#FF6B47" />
            <Text className="text-[#444] text-lg">
              {coupon?.enterprise.phone}
            </Text>
          </View>
          <View className="flex-row items-center gap-2">
            <MapPin size={18} color="#FF6B47" />
            <Text className="text-[#444] text-lg">
              {coupon?.enterprise.address}
            </Text>
          </View>
        </View>
        <View className="mt-6 mb-8 bg-gray-200 p-4 rounded-lg">
          <Text className="text-[#FF6B47] font-bold text-2xl mb-2">
            Regras de utilização:
          </Text>
          <View className="mb-6">
            {splitByDotWithBreak(coupon?.rules || "").map((sentence, idx) => (
              <Text
                key={idx}
                className="text-[#444] leading-relaxed text-lg mb-2"
              >
                • {sentence}
              </Text>
            ))}
          </View>
        </View>
        <TouchableOpacity
          onPress={handleToggleRecommend}
          className={`bg-white border py-4 rounded-full items-center mb-10 ${
            isRecommended ? "border-[#FF6B47]" : "border-[#FF6B47]"
          }`}
        >
          <View className="flex-row items-center gap-2">
            <Share2 size={18} color={isRecommended ? "#FF6B47" : "#FF6B47"} />
            <Text
              className={`font-bold text-xl ${
                isRecommended ? "text-[#FF6B47]" : "text-[#FF6B47]"
              }`}
            >
              {isRecommended ? "RECOMENDADO" : "EU RECOMENDO"}
            </Text>
          </View>
        </TouchableOpacity>
      </MainContainer>
    </>
  );
};

export default CouponDetailsScreen;
