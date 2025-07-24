import axiosInstance from "../axios";

const deleteAccountUser = async (userId: number) => {
  const response = await axiosInstance.patch(`/users/${userId}/delete`);
  return response.data;
};

export default deleteAccountUser;
