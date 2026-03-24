import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import {TextInput, StyleSheet,Button } from 'react-native'
import {useState} from "react"
import { useRouter } from 'expo-router';

export default function RegisterScreen() {
    const router = useRouter()

    const {nome, setNome} = useState('')
    const {email, setEmail} = useState('')
    const {senha, setSenha} = useState('')

    return (
        <ThemedView style={styles.view}>
            <ThemedView style={styles.titleContainer}>
                <ThemedText type="title">Criar conta</ThemedText>
                <ThemedText type="text">Preencha seus dados para começar</ThemedText>
            </ThemedView>
            <ThemedView style={styles.inputContainer}>
                <ThemedText style={styles.label} type="label">Nome completo</ThemedText>
                <TextInput style={styles.input} onChangeText={setNome} value={nome} />
            </ThemedView>
            <ThemedView style={styles.inputContainer}>
                <ThemedText style={styles.label} type="label">E-mail</ThemedText>
                <TextInput style={styles.input} onChangeText={setEmail} value={email} />
            </ThemedView>
            <ThemedView style={styles.inputContainer}>
                <ThemedText style={styles.label} type="label">Senha</ThemedText>
                <TextInput secureTextEntry={true} style={styles.input} onChangeText={setSenha} value={senha} />
            </ThemedView>
            <ThemedView style={styles.inputContainer}>
                <Button title="Criar conta"/>
            </ThemedView>
            <ThemedView>
                <ThemedText
                style={styles.linkedText}
                type="text"
                onPress={() => router.navigate('/login')}
                >
                Já tem conta? entrar
                </ThemedText>
            </ThemedView>
        </ThemedView>
        )
    }

const styles = StyleSheet.create({
    view: {
        height: '100%'
        },
    titleContainer: {
        flex: 0,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: '40%',
        marginBottom: 50
    },
    inputContainer: {
        marginBottom: 20,
        marginLeft: 20,
        marginRight: 20
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
        color: '#333',
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        paddingHorizontal: 10,
        borderRadius: 5,
    },
    linkedText: {
        color: "blue",
        textAlign: 'center',
        marginTop: 20
        }
})