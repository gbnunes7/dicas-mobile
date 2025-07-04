import axiosInstance from "../axios";
import { Coupon } from "./get-favorited-coupons";

export interface UnrecommendCouponRequest {
  couponId: number;
  userId: number;
}

export interface UnrecommendCouponResponse {
  data: Coupon[];
}

const unrecommendCoupon = async ({
  couponId,
  userId,
}: UnrecommendCouponRequest): Promise<UnrecommendCouponResponse> => {
  const response = await axiosInstance.delete(
    `/coupons/${couponId}/recommend/${userId}`
  );
  return response.data;
};

export default unrecommendCoupon;
