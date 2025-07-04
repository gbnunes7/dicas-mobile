import { Ionicons } from "@expo/vector-icons";
import { Controller } from "react-hook-form";
import { Text, TouchableOpacity, View } from "react-native";

type InputCheckboxProps = {
  control: any;
  name: string;
  label: string;
  error?: { message?: string } | undefined;
};

const InputCheckbox = ({ control, name, label, error }: InputCheckboxProps) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { value, onChange } }) => (
        <TouchableOpacity
          className="flex-row items-center space-x-2 my-2"
          onPress={() => onChange(!value)}
        >
          <View
            className={`w-5 h-5 rounded border ${value ? "bg-[#FF6B47] border-[#FF6B47]" : "border-[#FF6B47]"} ${error ? "border-red-500" : ""}`}
          >
            {value && <Ionicons name="checkmark" size={16} color="white" />}
          </View>
          <Text className="text-base text-[#666] ml-2">{label}</Text>
          {error && (
            <Text className="text-red-500 text-xs ml-2">{error.message}</Text>
          )}
        </TouchableOpacity>
      )}
    />
  );
};

export default InputCheckbox;
