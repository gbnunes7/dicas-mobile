import axiosInstance from "../axios";

const activateAccount = async (token: string) => {
  const res = await axiosInstance.post("/auth/users/activate-account", {
    token,
  });
  return res.data;
};

export default activateAccount;
