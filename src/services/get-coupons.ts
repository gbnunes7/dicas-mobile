import axiosInstance from "../axios";

export interface CouponResponse {
  id: number;
  code: string;
  benefit: string;
  discount: number | null;
  type_benefit: "Desconto" | "Brinde";
  type_discount: "Porcentagem" | "Valor Fixo" | null;
  type_of_coupon: "Cupom Online" | "Cupom Físico";
  is_active: boolean;
  expires_at: string | null;
  number_of_recommendations: number;
  is_highlighted: boolean;
  rules: string;
  usageHours: {
    day: string;
    from: string;
    to: string;
  }[];
  enterprise: {
    id: number;
    name: string;
    phone: string;
    description: string | null;
    address: string;
    image_url: string | null;
  };
  categories: {
    id: number;
    name: string;
  };
  favorites: {
    userId: number;
  }[];
  recommendations: {
    userId: number;
  }[];
}

export type CouponListResponse = CouponResponse[];

const getCoupons = async (is_active?: boolean): Promise<CouponListResponse> => {
  const res = await axiosInstance.get("/coupons", {
    params: {
      is_active,
    },
  });

  return res.data;
};

export default getCoupons;
