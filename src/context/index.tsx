import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, type ReactNode, useEffect, useState } from "react";
import { User } from "../types/user";
import { projectConstants } from "../utils/constants";
import axiosInstance from "../axios";

interface AuthContextProps {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  isLogged: boolean;
  setIsLogged: React.Dispatch<React.SetStateAction<boolean>>;
  setToken: React.Dispatch<React.SetStateAction<string | null>>;
  isLoading: boolean;
}

export const AuthContext = createContext<AuthContextProps | undefined>(
  undefined
);

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLogged, setIsLogged] = useState<boolean>(false);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadStorageData = async () => {
      try {
        const storagedUser = await AsyncStorage.getItem(projectConstants.user);
        const storagedToken = await AsyncStorage.getItem(projectConstants.accessToken);

        if (storagedUser && storagedToken) {
          const parsedUser = JSON.parse(storagedUser);
          setUser(parsedUser);
          setToken(storagedToken);
          setIsLogged(true);
          
          // Configurar token no axios para requisições futuras
          axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${storagedToken}`;
        } else {
          setIsLogged(false);
        }
      } catch (error) {
        console.error("Erro ao carregar dados do storage:", error);
        setIsLogged(false);
      } finally {
        setIsLoading(false);
      }
    };

    loadStorageData();
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, setUser, isLogged, setIsLogged, setToken, isLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
