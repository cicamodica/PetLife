import GradientButton from "@/components/gradient-button";
import { FormInput } from "@/components/ui/input";
import { useState } from "react";
import { View, Text } from "react-native";
import { send, EmailJSResponseStatus } from "@emailjs/react-native";
import { getJsonServerBaseUrl } from "@/lib/jsonServerBaseUrl";
import * as Crypto from "expo-crypto";

const base = getJsonServerBaseUrl();

const ForgotPasswordScreen = () => {
  const [email, setEmail] = useState<string>();
  const [error, setError] = useState<string | null>(null);

  const sendEmail = async (returnLink: string) => {
    try {
      await send(
        "service_gmjqyzk",
        "template_3a9c7g2",
        {
          email,
          message: `Acesse o link para redefinir sua senha: ${returnLink}`,
        },
        {
          publicKey: "vZ3uY9NwHJBe5NBUf",
        },
      ).then((res) => {
        if (res.status === 200) {
          console.log("email enviado com sucesso");
        }
      });
    } catch (err) {
      if (err instanceof EmailJSResponseStatus) {
        console.log("EmailJS Request Failed...", err);
      }
      console.log("ERROR", err);
    }
  };

  const handleSubmit = () => {
    setError(null);
    fetch(`${base}/users?email${email}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data.length) {
          setError("Email não cadastrado");
        } else
          return fetch(`${base}/users/${data[0].id}`, {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              recoveryToken: Crypto.randomUUID(),
            }),
          })
            .then((response) => response.json())
            .then((data) => {
              sendEmail(
                `petlife://recover/public-change-password/${data.recoveryToken}`,
              );
            })
            .catch((error) => console.error("Erro:", error));
      });
  };

  return (
    <View>
      {error && <Text>{error}</Text>}
      <FormInput
        inputMode="email"
        keyboardType="email-address"
        textContentType="emailAddress"
        placeholder="seu@email"
        value={email}
        onChangeText={setEmail}
      />
      <GradientButton text={"Enviar link"} handlePress={handleSubmit} />
    </View>
  );
};

export default ForgotPasswordScreen;
