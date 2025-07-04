import axiosInstance from "../axios";

interface ForgotPasswordResponse {
  message: string;
}

const forgotPassword = async (
  cpf: string
): Promise<ForgotPasswordResponse> => {
  const res = await axiosInstance.post<ForgotPasswordResponse>(
    "/auth/users/forgot-password",
    { cpf }
  );
  return res.data;
};

export default forgotPassword;
