import axiosInstance from "../axios";

export interface RedeemCouponResponse {
  id: number;
  user_id: number;
  coupon_id: number;
  redeemed_at: string;
}

const redeemCoupon = async (
  couponCode: string,
  userId: number
): Promise<RedeemCouponResponse> => {
  const res = await axiosInstance.post<RedeemCouponResponse>(
    `/coupons/${couponCode}/redeem/${userId}`
  );

  return res.data;
};

export default redeemCoupon;
