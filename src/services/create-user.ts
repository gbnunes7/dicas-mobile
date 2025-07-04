import axiosInstance from "../axios";

export interface CreateUserRequest {
  email: string;
  name: string;
  password: string;
  birthDate: string;
  phoneNumber: string;
  isAcceptMarketingEmails: boolean;
  cpf: string;
  address: string;
  addressComplement: string;
  addressNumber: string;
  cep: string;
  city: string;
  neighborhood: string;
  state: string;
}

interface UserResponse {
  message: string;
  user: {
    value: {
      id: number;
      name: string;
      email: string;
      cpf: string;
      password_hash: string;
      phone_number: string;
      birth_date: string;
      is_vip: boolean;
      reset_password_token: string | null;
      reset_password_expires: string | null;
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
    };
  };
}

const createUser = async (data: CreateUserRequest): Promise<UserResponse> => {
  const response = await axiosInstance.post(`/auth/users`, data);

  return response.data;
};

export default createUser;
