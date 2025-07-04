import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import getFaq from "../services/get-faq";
import getWhatsappNumber from "../services/get-whatsapp-number";

const useFAQ = () => {
  const [whatsappNumber, setWhatsappNumber] = useState<string | null>(null);

  useEffect(() => {
    const fetchWhatsappNumber = async () => {
      await getWhatsappNumber().then((response) => {
        const data = response.whatsappNumber;

        setWhatsappNumber(data);
      });
    };

    fetchWhatsappNumber();
  }, []);


  const useFaqQuery = () => {
    return useQuery({
      queryKey: ['faq'],
      queryFn: () => getFaq(),
      staleTime: 1000 * 60 * 5,
    });
  };

  return {
    whatsappNumber,
    useFaqQuery
  };
};

export default useFAQ;