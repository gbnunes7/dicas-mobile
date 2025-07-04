import axiosInstance from "../axios";

export interface UpdateUserRequest {
  name?: string;
  email?: string;
  cpf?: string;
  password_hash?: string;
  phone_number?: string;
  birth_date?: string;
  is_vip?: boolean;
  is_accept_marketing_emails?: boolean;
  is_active?: boolean;
  cep?: string;
  address?: string;
  address_number?: string;
  address_complement?: string;
  neighborhood?: string;
  city?: string;
  state?: string;
  reset_password_token?: string;
  reset_password_expires?: string;
  token_for_activate_account?: string;
}

export interface UserResponse {
  id: number;
  name: string;
  email: string;
  cpf: string;
  password_hash: string;
  phone_number?: string | null;
  birth_date?: string | null;
  is_vip: boolean;
  is_accept_marketing_emails: boolean;
  reset_password_token?: string | null;
  reset_password_expires?: string | null;
  is_active: boolean;
  token_for_activate_account?: string | null;
  cep: string;
  address: string;
  address_number: string;
  address_complement: string;
  neighborhood: string;
  city: string;
  state: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateUserResponse {
  message: string;
  user: {
    value: UserResponse;
  };
}

const updateUser = async (
  userId: number,
  data: UpdateUserRequest
): Promise<UpdateUserResponse> => {
  const response = await axiosInstance.patch(`/auth/users/${userId}`, data);
  return response.data;
};

export default updateUser;
