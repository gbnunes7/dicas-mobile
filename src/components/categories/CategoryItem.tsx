import type { LucideIcon } from "lucide-react-native";
import * as LucideIcons from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";

type CategoryItemProps = {
  iconName: string;
  name: string;
  onPress: () => void;
  isActive?: boolean;
};

const CategoryItem = ({ iconName, name, onPress, isActive }: CategoryItemProps) => {
  const Icon =
    // eslint-disable-next-line import/namespace
    (LucideIcons[iconName as keyof typeof LucideIcons] as LucideIcon) ??
    LucideIcons.Circle;

  return (
    <View style={{ alignItems: "center", margin: 10 }}>
      <TouchableOpacity onPress={onPress} className={`items-center justify-center ${isActive && "bg-orange-50"} p-2 rounded-md`}>
        <Icon size={32} color={`${isActive ? "#ff0000" : "#FF6B47"}`} />
        <Text style={{ marginTop: 4 }}>{name}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CategoryItem;
