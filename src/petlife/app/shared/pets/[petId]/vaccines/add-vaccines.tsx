import { ThemedText } from '@/components/themed-text';
import { useRouter, Stack } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View, TextInput } from 'react-native';
import { ArrowLeftButton } from '@/components/icons';
import { useState } from 'react';
import { CancelButton } from '@/components/cancel-button';
import { SaveButton } from '@/components/SaveButton';

export default function AddVaccinesScreen() {
  const router = useRouter();

  const [nome, setNome] = useState('');
  const [dataAplicacao, setDataAplicacao] = useState('');
  const [proximaDose, setProximaDose] = useState('');
  const [observacoes, setObservacoes] = useState('');

const handleSave = () => {
    console.log("Salvando Vacina:", { nome, dataAplicacao, proximaDose, observacoes });
    router.back();
  };

  return (
    <View style={styles.containerPrincipal}>
      <View style={styles.cabecalho}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          
          <ArrowLeftButton 
            onPress={() => router.back()} 
            color="#000000" 
            size={24} 
          />
          <Text style={styles.titulo}>Nova Vacina</Text>
        </View>
      </View>

     

      <View style={[styles.formulario, { flex: 1 }]}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nome da Vacina</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Ex: V10" 
            placeholderTextColor="#A0AEC0"
            value={nome}
            onChangeText={setNome}
           />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Data de Aplicação</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Ex: 01/01/2023" 
            placeholderTextColor="#A0AEC0"
            value={dataAplicacao}
            onChangeText={setDataAplicacao}
           />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Próxima Dose</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Ex: 01/01/2024" 
            placeholderTextColor="#A0AEC0"
            value={proximaDose}
            onChangeText={setProximaDose}
           />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Observações</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Ex: Reação alérgica" 
            placeholderTextColor="#A0AEC0"
            value={observacoes}
            onChangeText={setObservacoes}
           />
        </View>


         <View style={styles.botoesContainer}>
       <CancelButton onPress={() => router.back()} />
        <SaveButton onPress={handleSave} />
         
        </View>
      
      </View>
      
        
    </View>
  );
}


 const styles = StyleSheet.create({
    
  containerPrincipal: {
    flex: 1,
    backgroundColor: '#F8FAFC', 
  },
  cabecalho: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 40,
    backgroundColor: '#FFFFFF', 
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
  },
 formulario: {
    paddingHorizontal: 20,
    paddingTop: 20, 
    paddingBottom: 40, 
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#1A202C',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2, 
  },
  botoesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    gap: 12, 
  },
  
 
});