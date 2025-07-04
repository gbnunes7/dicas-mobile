import { ReactNode } from "react";
import { Text } from "react-native";

const ErrorMessage = ({ children }: { children: ReactNode }) => {
	return <Text className="text-red-500 text-xl ml-2">{children}</Text>;
};

export default ErrorMessage;