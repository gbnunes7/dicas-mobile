import {
	Keyboard,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	TouchableWithoutFeedback,
	View,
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
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      {scrollEnabled ? (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ backgroundColor: "#fff" }}
            contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 48 }}
            nestedScrollEnabled={true}
            keyboardShouldPersistTaps="handled"
          >
            <SafeAreaView className="flex-1 p-8 bg-white">
              {children}
            </SafeAreaView>
          </ScrollView>
        </TouchableWithoutFeedback>
      ) : (
        <SafeAreaView className="flex-1 p-8 bg-white">
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View className="flex-1" pointerEvents="box-none">
              {children}
            </View>
          </TouchableWithoutFeedback>
        </SafeAreaView>
      )}
    </KeyboardAvoidingView>
  );
};

export default MainContainer;
