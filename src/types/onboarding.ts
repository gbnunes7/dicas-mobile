import { ImageSourcePropType } from "react-native";

export type OnboardingItem = {
    id: number;
    title: string;
    description: string;
    image: ImageSourcePropType;
    type: 'onboarding' | 'welcome';
  };