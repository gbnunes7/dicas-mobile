import axiosInstance from "../axios";
import { Coupon } from "./get-recommended-coupons";

export interface FavoriteCouponRequest {
  couponId: number;
  userId: number;
}

export interface FavoriteCouponResponse {
  data: Coupon[];
}

const favoriteCoupon = async ({
  couponId,
  userId,
}: FavoriteCouponRequest): Promise<FavoriteCouponResponse> => {
  const response = await axiosInstance.post(
    `/coupons/${couponId}/favorite/${userId}`
  );
  return response.data;
};

export default favoriteCoupon;
