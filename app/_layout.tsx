import AuthProvider from "@/src/context";
import useAuth from "@/src/hooks/useAuth";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";
import { StatusBar } from "react-native";

export default function RootLayout() {
  return (
    <>
      <AuthProvider>
        <QueryClientProvider client={new QueryClient()}>
          <StatusBar
            barStyle="dark-content"
            translucent
            backgroundColor="transparent"
          />
          <AuthHandler />
        </QueryClientProvider>
      </AuthProvider>
    </>
  );
}

function AuthHandler() {
  const { isLogged } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLogged) {
      router.replace("/");
    }
  }, [isLogged, router]);

  return <Stack screenOptions={{ headerShown: false }} />;
}
