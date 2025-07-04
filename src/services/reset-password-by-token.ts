import axiosInstance from "../axios";

interface resetPasswordRequest {
  token: string;
  newPassword: string;
}

interface ResetPasswordResponse {
  message: string;
}

const resetPassword = async ({
  token,
  newPassword,
}: resetPasswordRequest): Promise<ResetPasswordResponse> => {
  const res = await axiosInstance.patch<ResetPasswordResponse>(
    "/auth/users/reset-password",
    {
      token,
      newPassword,
    }
  );
  return res.data;
};

export default resetPassword;
