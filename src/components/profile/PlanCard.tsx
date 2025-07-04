import { Text, TouchableOpacity, View } from "react-native";

type Props = {
  backgroundColor?: string;
  textColor?: string;
  plan: string;
  upgradeLabel?: string;
  description?: string;
  used: number;
  total: number;
  restanteLabel?: string;
  onUpgrade?: () => void;
  icon?: React.ComponentType<{ size: number; color: string }>;
  iconColor?: string;
  progressBarBg?: string;
  progressBarFill?: string;
};

const PlanCard: React.FC<Props> = ({
  backgroundColor = "#FFFFFF", 
  textColor = "#1F2937", 
  plan,
  upgradeLabel,
  description,
  used,
  total,
  restanteLabel = "Restante",
  onUpgrade,
  icon: Icon,
  iconColor = "#FF6B47",
  progressBarBg = "#F3F4F6", 
  progressBarFill = "#FF6B47", 
}) => {
  const percent = total > 0 ? used / total : 0;
  
  return (
    <View
      style={{ 
        backgroundColor,
        shadowColor: "#FF6B47",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 8,
      }}
      className="rounded-2xl p-6 mb-4 border border-gray-100"
    >
      <View className="mb-4">
        <View 
          className="absolute -top-6 -left-6 -right-6 h-1 rounded-t-2xl"
          style={{ backgroundColor: "#FF6B47" }}
        />
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            {Icon && (
              <View 
                className="w-10 h-10 rounded-full items-center justify-center"
                style={{ backgroundColor: "#FFF2EF" }}
              >
                <Icon size={20} color={iconColor} />
              </View>
            )}
            <Text style={{ color: textColor }} className="font-bold text-xl">
              {plan}
            </Text>
          </View>
          {upgradeLabel && (
            <TouchableOpacity
              className="px-4 py-2 rounded-full"
              style={{ 
                backgroundColor: "#FF6B47",
                shadowColor: "#FF6B47",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.3,
                shadowRadius: 4,
                elevation: 4,
              }}
              onPress={onUpgrade}
              activeOpacity={0.8}
            >
              <Text className="font-semibold text-sm text-white">
                {upgradeLabel}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      {description && (
        <Text 
          style={{ color: "#6B7280" }}
          className="text-base mb-4 leading-5"
        >
          {description}
        </Text>
      )}

      <View className="mb-3">
        <View
          className="w-full h-3 rounded-full overflow-hidden"
          style={{ backgroundColor: progressBarBg }}
        >
          <View
            className="h-3 rounded-full"
            style={{
              width: `${percent * 100}%`,
              backgroundColor: progressBarFill,
              shadowColor: "#FF6B47",
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.3,
              shadowRadius: 2,
            }}
          />
        </View>
      </View>

      <View className="flex-row justify-between items-center">
        <Text style={{ color: "#9CA3AF" }} className="text-sm">
          {Math.round(percent * 100)}% usado
        </Text>
        <Text 
          style={{ color: "#374151" }}
          className="text-sm font-medium"
        >
          {restanteLabel}: {total - used}/{total} cupons
        </Text>
      </View>
    </View>
  );
};

export default PlanCard;