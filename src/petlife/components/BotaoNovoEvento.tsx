import React from 'react';
import { StyleSheet } from "react-native";
import { Button } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { FontFamily } from '@/constants/theme';


export default function BotaoNovoEvento() {
  const router = useRouter();

  return (
    <Button
      mode="contained"
      icon="plus"
      buttonColor="#5C46FF"
      contentStyle={styles.buttonContent}
      style={styles.novoEventoBtn}
      labelStyle={styles.novoEventoLabel}
      onPress={() => router.push('/add-evento')}
    >
      Novo Evento
    </Button>
  );
}

const styles = StyleSheet.create({
  novoEventoBtn: {
    borderRadius: 12,
    elevation: 2,
    width: '100%',
    marginVertical: 10,
  },
  buttonContent: {
    height: 50,
  },
  novoEventoLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textTransform: 'none',
    fontFamily: FontFamily.primary,
  },
});