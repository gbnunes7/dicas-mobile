import axiosInstance from "../axios";

interface FaqItem {
  id: number;
  question: string;
  answer: string;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
}

type getFaqResponse = FaqItem[];

const getFaq = async (): Promise<getFaqResponse> => {
  const response = await axiosInstance.get("/faq");

  return response.data;
};

export default getFaq;
