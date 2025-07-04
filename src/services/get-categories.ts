import axiosInstance from "../axios";

interface categoryItem {
  id: number;
  name: string;
  icon: string;
    is_active: boolean;
    createdAt: string;
    updatedAt: string;
}

type getCategoriesResponse = {
    categories: categoryItem[];
}

const getCategories = async (): Promise<getCategoriesResponse> => {
  const response = await axiosInstance.get("/categories");

  return response.data;
};

export default getCategories;
