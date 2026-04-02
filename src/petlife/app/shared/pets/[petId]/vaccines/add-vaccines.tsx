import { ThemedText } from '@/components/themed-text';
import { useRouter, Stack } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View, TextInput } from 'react-native';
import { ArrowLeftButton } from '@/components/icons';

export default function AddVaccinesScreen() {
  const router = useRouter();

 

  return (
    <View style={styles.containerPrincipal}>
      <View style={styles.cabecalho}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          
          <ArrowLeftButton 
            onPress={() => router.back()} 
            color="#000000" 
            size={24} 
          />
          <Text style={styles.titulo}>Nova Vacina</Text>
        </View>
      </View>

      <View style={styles.formulario}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nome da Vacina</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Ex: V10" 
            placeholderTextColor="#A0AEC0"
          />
        </View>
      </View>

    </View>
  );
}


 const styles = StyleSheet.create({
    containerPrincipal: {
      flex: 1,
      backgroundColor: '#F5F7FA',
    },
    cabecalho: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 40,
  },
    titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
  },
  formulario: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A202C',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#1A202C',
  },
  });