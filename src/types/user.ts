export interface User {
  id: number;
  name: string;
  is_plan_active: boolean;
  email: string;
  cpf: string;
  password_hash: string;
  phone_number: string;
  birth_date: string;
  is_vip: boolean;
  is_accept_marketing_emails: boolean;
  reset_password_token: string | null;
  reset_password_expires: string | null;
  is_active: boolean;
  token_for_activate_account: string | null;
  cep: string;
  address: string;
  address_number: string;
  address_complement: string;
  neighborhood: string;
  city: string;
  state: string;
  savings_balance: number;
  createdAt: string;
  updatedAt: string;
}