import { Text, TouchableOpacity, View } from "react-native";

type Props = {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  isLast: boolean;
};

const ProfileMenuItem: React.FC<Props> = ({ icon, label, onPress, isLast }) => {
  return (
    <TouchableOpacity
      className={`flex-row items-center py-4 px-2 ${!isLast ? "border-b border-gray-100" : ""}`}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View className="mr-3">{icon}</View>
      <Text className="text-xl text-gray-700">{label}</Text>
    </TouchableOpacity>
  );
};

export default ProfileMenuItem;
