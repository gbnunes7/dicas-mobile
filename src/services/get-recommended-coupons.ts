import axiosInstance from "../axios";
import { CouponResponse } from "./get-coupons";

export type DiscountType = "FIXED" | "PERCENTAGE";

export type getCouponsRecommendedResponse = {
  id: number;
  user_id: number;
  coupon_id: number;
  createdAt: string;
  updatedAt: string;
  coupon: CouponResponse;
}[];

const getCouponsRecommended = async (
  userId: number
): Promise<getCouponsRecommendedResponse> => {
  const response = await axiosInstance.get(`/coupons/recommended/${userId}`);

  return response.data;
};

export default getCouponsRecommended;
