import { Text, View } from "react-native";

export type FaqItem = {
  question: string;
  answer: string;
};

export type Section = FaqItem;

export const renderHeader = (
  section: Section,
  _: number,
  isActive: boolean
) => (
  <View className="py-3 border-b border-gray-200 flex-row items-center justify-between">
    <Text className="font-semibold text-lg text-[#222] flex-1">
      {section.question}
    </Text>
    <Text className="text-[#FF6B47] text-xl">{isActive ? "–" : "+"}</Text>
  </View>
);

export const renderContent = (section: Section) => (
  <View className="bg-[#FFF5EF] p-3 rounded mb-2">
    <Text className="text-[#444] text-lg">{section.answer}</Text>
  </View>
);
