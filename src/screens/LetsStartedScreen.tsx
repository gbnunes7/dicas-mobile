import { ScrollView, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import onboardingData from "../components/lets-started/onboardingData";
import RenderDots from "../components/lets-started/RenderDots";
import RenderOnboardingScreen from "../components/lets-started/RenderOnBoardingScreen";
import useOnboarding from "../hooks/useOnboarding";

const { width } = Dimensions.get('window');

const OnboardingScreens = () => {
  const { currentPage, handleScroll, scrollToPage, scrollViewRef } =
    useOnboarding();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        className="flex-1"
        decelerationRate="fast"
        snapToInterval={width}
        snapToAlignment="start"
      >
        {onboardingData.map((item) => (
          <RenderOnboardingScreen key={item.id} item={item} />
        ))}
      </ScrollView>

      <RenderDots
        onboardingData={onboardingData}
        currentPage={currentPage}
        scrollToPage={scrollToPage}
      />
    </SafeAreaView>
  );
};

export default OnboardingScreens;
