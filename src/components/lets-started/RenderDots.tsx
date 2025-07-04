/* eslint-disable react-hooks/rules-of-hooks */
import { useEffect } from "react";
import { TouchableOpacity, View } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from "react-native-reanimated";

type renderDotsProps = {
  onboardingData: { id: number; type: string }[];
  currentPage: number;
  scrollToPage: (pageIndex: number) => void;
};

const RenderDots: React.FC<renderDotsProps> = ({
  onboardingData,
  currentPage,
  scrollToPage,
}) => {
  return (
    <View className="flex-row justify-center items-center pb-10">
      {onboardingData.map((_, index) => {
        const isActive = currentPage === index;
        const width = useSharedValue(isActive ? 20 : 10);

        useEffect(() => {
          width.value = withTiming(currentPage === index ? 20 : 10, {
            duration: 300,
          });
        }, [currentPage]);

        const animatedStyle = useAnimatedStyle(() => ({
          width: width.value,
        }));

        return (
          <TouchableOpacity key={index} onPress={() => scrollToPage(index)}>
            <Animated.View
              style={[
                {
                  height: 10,
                  borderRadius: 5,
                  marginHorizontal: 5,
                  backgroundColor: isActive ? "#FF6B47" : "#E0E0E0",
                },
                animatedStyle,
              ]}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default RenderDots;
