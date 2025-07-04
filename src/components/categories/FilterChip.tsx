import React from "react";
import { Text, TouchableOpacity } from "react-native";

type FilterChipProps = {
  label: string;
  isSelected: boolean;
  onPress: () => void;
};

const FilterChip = ({ label, isSelected, onPress }: FilterChipProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`px-4 py-1 rounded-full border mr-2 ${
        isSelected
          ? "bg-[#FFE1D6] border-[#FF6B47]"
          : "bg-white border-gray-300"
      }`}
    >
      <Text
        className={`text-sm ${
          isSelected ? "text-[#FF6B47] font-medium" : "text-gray-800"
        }`}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export default FilterChip;
