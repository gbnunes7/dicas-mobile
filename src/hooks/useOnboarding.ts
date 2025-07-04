import { useRef, useState } from "react";
import { Dimensions, ScrollView } from "react-native";

const { width } = Dimensions.get("window");

const useOnboarding = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleScroll = (event: {
    nativeEvent: { contentOffset: { x: number } };
  }) => {
    const pageIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentPage(pageIndex);
  };

  const scrollToPage = (pageIndex: number) => {
    const pageNumber = typeof pageIndex === "number" ? pageIndex : 0;
    scrollViewRef.current?.scrollTo({
      x: pageNumber * width,
      animated: true,
    });
    setCurrentPage(pageIndex);
  };

  return {
    handleScroll,
    scrollToPage,
    scrollViewRef,
    currentPage
  };
};

export default useOnboarding;