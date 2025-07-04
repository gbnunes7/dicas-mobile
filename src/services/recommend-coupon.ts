import axiosInstance from "../axios";
import { Coupon } from "./get-favorited-coupons";

export interface RecommendCouponRequest {
  couponId: number;
  userId: number;
}

export interface RecommendCouponResponse {
  data: Coupon[];
}

const recommendCoupon = async ({
  couponId,
  userId,
}: RecommendCouponRequest): Promise<RecommendCouponResponse> => {
  const response = await axiosInstance.post(
    `/coupons/${couponId}/recommend/${userId}`
  );
  return response.data;
};

export default recommendCoupon;
