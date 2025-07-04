import { Controller } from "react-hook-form";
import { Text, TextInput } from "react-native";
import { MaskedTextInput } from "react-native-mask-text";

type InputAuthProps = {
  control: any;
  name: string;
  placeholder?: string;
  error?: { message?: string } | undefined;
  mask?: string;
  keyboardType?: "default" | "numeric" | "email-address" | "phone-pad";
  blocked?: boolean;
};

const InputAuth: React.FC<InputAuthProps> = ({
  control,
  name,
  placeholder,
  error,
  mask,
  keyboardType,
  blocked = false,
}) => (
  <Controller
    name={name}
    control={control}
    render={({ field: { onChange, onBlur, value } }) =>
      mask ? (
        <>
          <MaskedTextInput
            mask={mask}
            placeholder={placeholder}
            placeholderTextColor={"#000"}
            keyboardType={keyboardType}
            style={{
              width: "100%",
              borderColor: error ? "#ef4444" : "#CCCCCC",
              borderWidth: 1,
              borderRadius: 9999,
              paddingHorizontal: 16,
              paddingVertical: 12,
              textAlign: "center",
              marginBottom: 16,
              fontSize: 18,
              backgroundColor: blocked ? "#d3d3d3" : "#fff",
              color: "#000"
            }}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            editable={!blocked}
          />
          {error?.message && (
            <Text className="text-red-500 text-base ml-3 mb-2">{error.message}</Text>
          )}
        </>
      ) : (
        <>
          <TextInput
            placeholder={placeholder}
            keyboardType={keyboardType}
            className={`w-full border text-[18px] mb-4 rounded-full px-4 py-3 text-center text-black ${error ? "border-red-500" : "border-gray-300"}`}
            onBlur={onBlur}
            onChangeText={onChange}
            placeholderTextColor={"#000"}
            value={value}
            editable={!blocked}
          />
          {error?.message && (
            <Text className="text-red-500 text-base ml-3 mb-2">{error.message}</Text>
          )}
        </>
      )
    }
  />
);

export default InputAuth;
