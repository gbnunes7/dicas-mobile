import axiosInstance from "../axios";

interface getWhatsappNumberResponse {
  whatsappNumber: string
}

const getWhatsappNumber = async (): Promise<getWhatsappNumberResponse> => {
  const response = await axiosInstance.get('/faq/whatsapp');

  return response.data;
};

export default getWhatsappNumber;
