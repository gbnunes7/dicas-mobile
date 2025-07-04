import axiosInstance from "../axios";
import { CouponResponse } from "./get-coupons";

export type DiscountType = "FIXED" | "PERCENTAGE";


export type getCouponsFavoritedResponse = {
  id: number;
  user_id: number;
  coupon_id: number;
  createdAt: string;
  updatedAt: string;
  coupon: CouponResponse;
}[];

const getCouponsFavorited = async (
  userId: number
): Promise<getCouponsFavoritedResponse> => {
  const response = await axiosInstance.get(`/coupons/favorited/${userId}`);

  return response.data;
};

export default getCouponsFavorited;
