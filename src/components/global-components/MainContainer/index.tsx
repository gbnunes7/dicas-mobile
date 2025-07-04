import {
	Keyboard,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	TouchableWithoutFeedback,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type MainContainerProps = {
  children: React.ReactNode;
  scrollEnabled?: boolean;
};

const MainContainer: React.FC<MainContainerProps> = ({
  children,
  scrollEnabled,
}) => {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        {scrollEnabled ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ backgroundColor: "#fff" }}
            contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 48 }}
          >
            <SafeAreaView className="flex-1 p-8 bg-white">
              {children}
            </SafeAreaView>
          </ScrollView>
        ) : (
          <SafeAreaView className="flex-1 p-8 bg-white">
            {children}
          </SafeAreaView>
        )}
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
};

export default MainContainer;
