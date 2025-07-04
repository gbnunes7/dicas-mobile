import CouponDetailsScreen from "@/src/screens/CouponsDetailScreen";
import { useLocalSearchParams } from "expo-router";

const CouponsDetail = () => {
  const { id } = useLocalSearchParams();
  return <CouponDetailsScreen id={Number(id)} />;
};

export default CouponsDetail;
