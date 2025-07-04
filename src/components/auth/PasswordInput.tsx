import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Controller } from "react-hook-form";
import { TextInput, TouchableOpacity, View } from "react-native";
import ErrorMessage from "../global-components/ErrorMessage";

type PasswordInputProps = {
  control: any;
  name: string;
  placeholder?: string;
  error?: { message?: string } | undefined;
};

const PasswordInput: React.FC<PasswordInputProps> = ({
  control,
  name,
  placeholder,
  error,
}) => {
  const [isSecure, setIsSecure] = useState(true);
  return (
    <View className="relative w-full">
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder={placeholder}
            secureTextEntry={isSecure}
            placeholderTextColor={"#000"}
            className={`w-full border rounded-full px-4 mb-4 py-3 text-center text-xl ${error ? "border-red-500" : "border-gray-300"}`}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      <TouchableOpacity
        onPress={() => setIsSecure(!isSecure)}
        className="absolute right-4 top-3.5"
      >
        <Ionicons
          name={isSecure ? "eye-off-outline" : "eye-outline"}
          size={24}
          color="#999999"
        />
      </TouchableOpacity>
      {error && <ErrorMessage>{error.message}</ErrorMessage>}
    </View>
  );
};

export default PasswordInput;