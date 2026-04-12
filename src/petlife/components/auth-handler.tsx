import { User, UserContext } from "@/contexts/userContext";
import { getJsonServerBaseUrl } from "@/lib/jsonServerBaseUrl";
import { useRouter } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { View, Text } from "react-native";

interface AuthHandler {
  children: React.ReactNode;
}

const AuthHandler = ({ children }: AuthHandler) => {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(true);
  const { setUser } = useContext(UserContext);

  useEffect(() => {
    const base = getJsonServerBaseUrl();
    fetch(`${base}/users`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        const loggedUser = data.find((user: User) => user.isLoggedIn === true);
        if (loggedUser) {
          setUser(loggedUser);
          const homeUrl = loggedUser.perfil === "tutor" ? "/tutor" : "/vet";
          router.navigate(homeUrl);
        } else {
          router.navigate("/");
        }
      })
      .catch(() => {
        router.navigate("/");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <View>
        <Text>Carregando...</Text>
      </View>
    );

  return children;
};

export default AuthHandler;
