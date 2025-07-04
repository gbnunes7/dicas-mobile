import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Alert } from "react-native";
import favoriteCoupon from "../services/favorite-coupon";
import getCategories from "../services/get-categories";
import getCoupons from "../services/get-coupons";
import getCouponsFavorited from "../services/get-favorited-coupons";
import getCouponsRecommended from "../services/get-recommended-coupons";
import recommendCoupon from "../services/recommend-coupon";
import redeemCoupon from "../services/redeem-coupon";
import unfavoriteCoupon from "../services/unfavorite-coupon";
import unrecommendCoupon from "../services/unrecommend-coupon";

const useCoupons = () => {
  const queryClient = useQueryClient();
  const useCouponsFavoritedQuery = (userId: number) => {
    return useQuery({
      queryKey: ["couponsFavorited", userId],
      queryFn: () => getCouponsFavorited(userId),
      staleTime: 1000 * 60 * 5,
      refetchOnMount: true,
    });
  };

  const useCouponsRecommendedQuery = (userId: number) => {
    return useQuery({
      queryKey: ["couponsRecommended", userId],
      queryFn: () => getCouponsRecommended(userId),
      staleTime: 1000 * 60 * 5,
      refetchOnMount: true,
    });
  };

  const useActiveCouponsQuery = () => {
    return useQuery({
      queryKey: ["coupons"],
      queryFn: () => getCoupons(true),
      staleTime: 1000 * 60 * 5,
      refetchOnMount: true,
    });
  };

  const useCategoriesQuery = () => {
    return useQuery({
      queryKey: ["categories"],
      queryFn: getCategories,
      staleTime: 1000 * 60 * 5,
      refetchOnMount: true,
    });
  };

  const useFavoriteCouponMutation = () =>
    useMutation({
      mutationFn: async ({
        couponId,
        userId,
      }: {
        couponId: number;
        userId: number;
      }) => {
        const response = await favoriteCoupon({ couponId, userId });
        return response;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["couponsFavorited"],
        });
        queryClient.invalidateQueries({
          queryKey: ["coupons"],
        });
      },
      onError: (error: any) => {
        Alert.alert(
          "Erro ao favoritar",
          error?.response?.data?.error || "Ocorreu um erro. Tente novamente."
        );
      },
    });

  const useUnfavoriteCouponMutation = () =>
    useMutation({
      mutationFn: async ({
        couponId,
        userId,
      }: {
        couponId: number;
        userId: number;
      }) => {
        const response = await unfavoriteCoupon({ couponId, userId });
        return response;
      },
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({
          queryKey: ["couponsFavorited", variables.userId],
        });
        queryClient.invalidateQueries({
          queryKey: ["coupons"],
        });
      },
      onError: (error: any) => {
        Alert.alert(
          "Erro ao desfavoritar",
          error?.response?.data?.error || "Ocorreu um erro. Tente novamente."
        );
      },
    });

  const useRecommendCouponMutation = () =>
    useMutation({
      mutationFn: async ({
        couponId,
        userId,
      }: {
        couponId: number;
        userId: number;
      }) => {
        const response = await recommendCoupon({ couponId, userId });
        return response;
      },
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({
          queryKey: ["couponsRecommended", variables.userId],
        });
        queryClient.invalidateQueries({
          queryKey: ["coupons"],
        });
      },
      onError: (error: any) => {
        Alert.alert(
          "Erro ao recomendar",
          error?.response?.data?.error || "Ocorreu um erro. Tente novamente."
        );
      },
    });

  const useUnrecommendCouponMutation = () =>
    useMutation({
      mutationFn: async ({
        couponId,
        userId,
      }: {
        couponId: number;
        userId: number;
      }) => {
        const response = await unrecommendCoupon({ couponId, userId });
        return response;
      },
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({
          queryKey: ["couponsRecommended", variables.userId],
        });
        queryClient.invalidateQueries({
          queryKey: ["coupons"],
        });
      },
      onError: (error: any) => {
        Alert.alert(
          "Erro ao remover recomendação",
          error?.response?.data?.error || "Ocorreu um erro. Tente novamente."
        );
      },
    });

  const useRedeemCoupon = () =>
    useMutation({
      mutationFn: async ({
        userId,
        couponCode,
      }: {
        userId: number;
        couponCode: string;
      }) => {
        const response = await redeemCoupon(couponCode, userId);
        return response;
      },
      onSuccess: () => {},
      onError: (error: any) => {
        Alert.alert(
          'Não resgatado', error?.response?.data?.error || "Erro ao resgatar cupom."
        );
      },
    });

  return {
    useCouponsRecommendedQuery,
    useCouponsFavoritedQuery,
    useCategoriesQuery,
    useActiveCouponsQuery,
    useRedeemCoupon,
    useFavoriteCouponMutation,
    useUnfavoriteCouponMutation,
    useRecommendCouponMutation,
    useUnrecommendCouponMutation,
  };
};

export default useCoupons;
