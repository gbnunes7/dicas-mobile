import LetsStartedScreen from "@/src/screens/LetsStartedScreen";
import { useEffect } from "react";
import { LogLevel, OneSignal } from "react-native-onesignal";
import "../global.css";

export default function Index() {
  OneSignal.Debug.setLogLevel(LogLevel.Verbose);
  OneSignal.initialize("a2c332b9-f814-4d24-933a-1d11870d5933");

  useEffect(() => {
    OneSignal.Notifications.requestPermission(true);

    const handleNotificationClick = (event: any) => {
      console.log("Notificação clicada:", event);
    };

    OneSignal.Notifications.addEventListener("click", handleNotificationClick);

    return () => {
      OneSignal.Notifications.removeEventListener("click", handleNotificationClick);
    };
  }, []);

  return (
    <>
      <LetsStartedScreen />
    </>
  );
}
