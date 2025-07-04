import axiosInstance from "../axios";

export interface UpdatePasswordRequest {
  email: string;
  passwordHash: string;
  newPassword: string;
}

interface UserResponse {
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

interface UpdatePasswordResponse {
  message: string;
  user: {
    value: UserResponse;
  };
}

const updatePassword = async (
  data: UpdatePasswordRequest
): Promise<UpdatePasswordResponse> => {
  const response = await axiosInstance.patch("/auth/users/password", data);
  return response.data;
};

export default updatePassword;
