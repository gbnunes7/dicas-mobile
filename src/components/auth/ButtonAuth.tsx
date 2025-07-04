import { ActivityIndicator, Text, TouchableOpacity } from "react-native";

type ButtonAuthProps = {
  onPress: () => void;
  label: string;
  isLoading?: boolean;
};

const ButtonAuth: React.FC<ButtonAuthProps> = ({
  onPress,
  label,
  isLoading = false,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`bg-[#FF6B47] rounded-full py-3 w-full shadow-lg `}
    >
      <Text className="text-white text-center text-base font-bold">
        {isLoading ? <ActivityIndicator color={"#fff"} /> : label}
      </Text>
    </TouchableOpacity>
  );
};

export default ButtonAuth;
