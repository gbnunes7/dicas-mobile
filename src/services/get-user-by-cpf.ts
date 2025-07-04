import axiosInstance from "../axios";

interface getUserByCpfResponse {
  id: number;
  name: string;
  email: string;
  cpf: string;
  password_hash: string;
  phone_number?: string | null;
  birth_date?: Date | null;
  is_vip: boolean;
  reset_password_token?: string | null;
  reset_password_expires?: Date | null;
  is_accept_marketing_emails: boolean;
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

const getUserByCpf = async (cpf: string): Promise<getUserByCpfResponse> => {
  const response = await axiosInstance.post(`/auth/users/cpf`, {
    cpf,
  });

  return response.data;
};

export default getUserByCpf;
