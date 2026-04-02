import GoBackButton from '@/components/go-back-button';
import GradientBanner from '@/components/gradient-banner';
import GradientButton from '@/components/gradient-button';
import { ThemedText } from '@/components/themed-text';
import { useRouter } from 'expo-router';
import { useState } from "react";
import { StyleSheet, TextInput, View } from 'react-native';

export default function LoginScreen() {
    const router = useRouter()

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    return (
      <View style={styles.view}>
        <GoBackButton/>
        <GradientBanner
          title="Bem-vindo"
          subtitle="Entre para cuidar do seu pet"
        />
        <View style={styles.inputContainer}>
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
            onChangeText={setSenha}
            value={senha}
            placeholder="Digite sua senha"
          />
        </View>
        <View style={styles.inputContainer}>
          <GradientButton
            text="Entrar"
            handlePress={() => {
              router.navigate("/choose-profile");
            }}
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
        height: '100%'
        },
    inputContainer: {
        marginBottom: 20,
        marginLeft: 20,
        marginRight: 20
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
        color: '#333',
    },
    input: {
        backgroundColor: 'white',
        height: 45,
        borderColor: 'grey',
        borderWidth: 0.3,
        paddingHorizontal: 10,
        borderRadius: 10,
    },
    linkedText: {
        color: "blue",
        textAlign: 'center',
        marginTop: 20
    },
})
