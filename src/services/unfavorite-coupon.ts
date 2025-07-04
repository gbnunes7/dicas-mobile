import axiosInstance from "../axios";
import { Coupon } from "./get-favorited-coupons";

export interface UnfavoriteCouponRequest {
  couponId: number;
  userId: number;
}

export interface UnfavoriteCouponResponse {
  data: Coupon[];
}

const unfavoriteCoupon = async ({
  couponId,
  userId,
}: UnfavoriteCouponRequest): Promise<UnfavoriteCouponResponse> => {
  const response = await axiosInstance.delete(
    `/coupons/${couponId}/favorite/${userId}`
  );
  return response.data;
};

export default unfavoriteCoupon;
