export interface User {
  id: number;
  name: string;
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
  // Campos de plano (integração CAKTO)
  is_plan_active: boolean;
  plan_period?: 'MONTHLY' | 'YEARLY' | null;
  plan_expires_at?: string | null;
  cakto_subscription_id?: string | null;
}