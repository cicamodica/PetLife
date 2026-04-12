import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Text, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { Chip } from 'react-native-paper';
import { Calendar } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const AddCalendarioScreen = () => {
  const router = useRouter();

  const [titulo, setTitulo] = useState('');
  const [pet, setPet] = useState('');
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [tipo, setTipo] = useState('Lembrete');
  const [recorrencia, setRecorrencia] = useState('Sem recorrência');

  const handleSave = () => {
    const novoEvento = {
      titulo,
      pet,
      data,
      hora,
      tipo,
      recorrencia
    };

    console.log("Evento criado:", novoEvento);
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>

        <View style={styles.container}>

          <View style={styles.headerRow}>
            <Text style={styles.title}>Novo Evento</Text>

            <Chip
              icon={({ size, color }) => <Calendar size={size} color={color} />}
              mode="outlined"
              style={styles.calendarChip}
              textStyle={styles.calendarText}
            >
              Calendário
            </Chip>
          </View>

          <Text style={styles.label}>Título</Text>
          <TextInput
            placeholder="Ex: Banho e Tosa"
            style={styles.input}
            value={titulo}
            onChangeText={setTitulo}
          />

          <Text style={styles.label}>Pet (opcional)</Text>
          <TouchableOpacity style={styles.input}>
            <Text style={styles.placeholder}>
              {pet || "Selecione um pet"}
            </Text>
          </TouchableOpacity>

          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Data</Text>
              <TouchableOpacity style={styles.input}>
                <Text>{data || "dd/mm/aaaa"}</Text>
              </TouchableOpacity>
            </View>

            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.label}>Horário</Text>
              <TouchableOpacity style={styles.input}>
                <Text>{hora || "--:--"}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.label}>Tipo</Text>
          <TouchableOpacity style={styles.input}>
            <Text>{tipo}</Text>
          </TouchableOpacity>

          <Text style={styles.label}>Recorrência</Text>
          <TouchableOpacity style={styles.input}>
            <Text>{recorrencia}</Text>
          </TouchableOpacity>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.cancel} onPress={() => router.back()}>
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.save} onPress={handleSave}>
              <Text style={styles.saveText}>Salvar</Text>
            </TouchableOpacity>
          </View>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default AddCalendarioScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F3F4F6" },
  scrollContent: { flexGrow: 1 },
  container: { flex: 1, padding: 20 },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },

  title: { fontSize: 26, fontWeight: 'bold' },

  calendarChip: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderColor: '#E0E0E0',
  },

  calendarText: { fontWeight: '500' },

  label: { marginTop: 10, marginBottom: 5 },

  input: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  placeholder: { color: '#9CA3AF' },

  row: { flexDirection: 'row', marginTop: 10 },

  buttonRow: { flexDirection: 'row', marginTop: 30 },

  cancel: {
    flex: 1,
    padding: 15,
    marginRight: 10,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E5E7EB'
  },

  cancelText: { color: '#6B7280' },

  save: {
    flex: 1,
    backgroundColor: '#4F46E5',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  saveText: { color: '#FFF', fontWeight: 'bold' },
});