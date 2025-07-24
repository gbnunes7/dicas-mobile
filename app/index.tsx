import LetsStartedScreen from "@/src/screens/LetsStartedScreen";
import { oneSignalAppId } from "@/src/utils/constants";
import { useEffect } from "react";
import { Platform } from "react-native";
import { LogLevel, OneSignal } from "react-native-onesignal";
import Purchases from "react-native-purchases";
import "../global.css";

export default function Index() {
  OneSignal.Debug.setLogLevel(LogLevel.Verbose);
  OneSignal.initialize(oneSignalAppId);

  useEffect(() => {
    OneSignal.Notifications.requestPermission(true);

    const handleNotificationClick = (event: any) => {
      console.log("Notificação clicada:", event);
    };

    OneSignal.Notifications.addEventListener("click", handleNotificationClick);

    return () => {
      OneSignal.Notifications.removeEventListener(
        "click",
        handleNotificationClick
      );
    };
  }, []);

  useEffect(() => {
    const setupRevenueCat = async () => {
      Purchases.configure({
        apiKey: Platform.select({
          ios: "appa9f132586e",
          android: "app5d0af04789",
        })!,
      });

      try {
        const customerInfo = await Purchases.getCustomerInfo();
        console.log("🧾 Customer Info:", customerInfo);
      } catch (error) {
        console.log("❌ Erro ao buscar CustomerInfo:", error);
      }
    };

    setupRevenueCat();
  }, []);

  return (
    <>
      <LetsStartedScreen />
    </>
  );
}
