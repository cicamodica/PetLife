import GoBackButton from "@/components/go-back-button";
import GradientBanner from "@/components/gradient-banner";
import GradientButton from "@/components/gradient-button";
import { ThemedText } from "@/components/themed-text";
import { User, UserContext } from "@/contexts/userContext";
import { useRouter } from "expo-router";
import { useContext, useState } from "react";
import { StyleSheet, TextInput, View, Text } from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const { setUser } = useContext(UserContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isLoginDisabled = !email.length || password.length < 6;

  if (loading)
    return (
      <View>
        <Text>...</Text>
      </View>
    );

  const login = (data: User) => {
    if (password !== data.password) {
      setError("As informações de login que você inseriu estão incorretas.");
      setLoading(false);
      return;
    }
    fetch(`http://10.0.2.2:3000/users/${data.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        isLoggedIn: true,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        const homeUrl = data.perfil === "tutor" ? "/tutor" : "/vet";
        router.navigate(homeUrl);
      })
      .catch((error) => console.log(error));
  };

  const handleLogin = () => {
    setError(null);

    if (!email) {
      setError("O email é obrigatório.");
      return;
    }
    if (!password) {
      setError("A senha é obrigatória.");
      return;
    }

    setLoading(true);
    fetch(`http://10.0.2.2:3000/users?email=${email}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data.length) {
          setLoading(false);
          setError(
            "As informações de login que você inseriu estão incorretas.",
          );
        } else {
          login(data[0]);
        }
      })
      .catch((error) => console.log(error));
  };

  return (
    <View style={styles.view}>
      <GoBackButton />
      <GradientBanner
        title="Bem-vindo"
        subtitle="Entre para cuidar do seu pet"
      />

      <View style={styles.inputContainer}>
        {error && (
          <ThemedText style={styles.error} type="default">
            {error}
          </ThemedText>
        )}
        <ThemedText style={styles.label} type="default">
          E-mail
        </ThemedText>
        <TextInput
          style={styles.input}
          onChangeText={setEmail}
          value={email}
          placeholder="seu@email"
        />
      </View>
      <View style={styles.inputContainer}>
        <ThemedText style={styles.label} type="default">
          Senha
        </ThemedText>
        <TextInput
          secureTextEntry={true}
          style={styles.input}
          onChangeText={setPassword}
          value={password}
          placeholder="Digite sua senha"
        />
      </View>
      <View style={styles.inputContainer}>
        <GradientButton
          disabled={isLoginDisabled}
          text="Entrar"
          handlePress={handleLogin}
        />
      </View>
      <View>
        <ThemedText
          style={styles.linkedText}
          type="default"
          onPress={() => router.navigate("/register")}
        >
          Não tem conta? Criar agora
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  view: {
    height: "100%",
  },
  inputContainer: {
    marginBottom: 20,
    marginLeft: 20,
    marginRight: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: "#333",
  },
  error: {
    fontSize: 16,
    marginBottom: 5,
    color: "red",
  },
  input: {
    backgroundColor: "white",
    height: 45,
    borderColor: "grey",
    borderWidth: 0.3,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  linkedText: {
    color: "blue",
    textAlign: "center",
    marginTop: 20,
  },
});
