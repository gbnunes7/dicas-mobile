import LetsStartedScreen from "@/src/screens/LetsStartedScreen";
import useAuth from "@/src/hooks/useAuth";
import { useEffect } from "react";
import { Platform, View, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { LogLevel, OneSignal } from "react-native-onesignal";
import * as SplashScreen from "expo-splash-screen";
import { oneSignalAppId } from "@/src/utils/constants";
import "../global.css";

// Manter o splash screen visível até que esteja pronto
SplashScreen.preventAutoHideAsync();

export default function Index() {
  const { isLogged, isLoading } = useAuth();
  const router = useRouter();

  // OneSignal (inicializar 1x)
  useEffect(() => {
    // Verificar se o appId está disponível antes de inicializar
    if (oneSignalAppId && oneSignalAppId.trim()) {
      try {
        OneSignal.Debug.setLogLevel(LogLevel.Verbose);
        OneSignal.initialize(oneSignalAppId);
        if (Platform.OS === "ios") {
          OneSignal.Notifications.requestPermission(true);
        }
        const onClick = (event: any) => console.log("Notificação clicada:", event);
        OneSignal.Notifications.addEventListener("click", onClick);
        return () => OneSignal.Notifications.removeEventListener("click", onClick);
      } catch (error) {
        console.error("Erro ao inicializar OneSignal:", error);
      }
    } else {
      console.warn("OneSignal App ID não configurado. Notificações push não estarão disponíveis.");
    }
  }, []);

  // Redirecionar se já estiver logado e esconder splash screen
  useEffect(() => {
    const prepare = async () => {
      // Aguardar um mínimo de tempo para carregar recursos (imagens, etc)
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (!isLoading) {
        if (isLogged) {
          router.replace("/(main)/Home");
        }
        // Esconder splash screen após carregar tudo
        await SplashScreen.hideAsync();
      }
    };

    prepare();
  }, [isLogged, isLoading, router]);

  // Mostrar loading enquanto verifica autenticação
  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#FF6B47" />
      </View>
    );
  }

  // Se não estiver logado, mostrar onboarding
  if (!isLogged) {
    return <LetsStartedScreen />;
  }

  // Retornar null enquanto redireciona
  return null;
}
