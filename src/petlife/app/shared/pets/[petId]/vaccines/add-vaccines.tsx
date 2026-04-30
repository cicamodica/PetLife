import { ThemedText } from '@/components/themed-text';
import { useRouter, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View, TextInput, Alert } from 'react-native';
import { ArrowLeftButton } from '@/components/icons';
import { useState } from 'react';
import { CancelButton } from '@/components/cancel-button';
import { SaveButton } from '@/components/SaveButton';
import { HomeHeader } from '@/components/home-header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart, Bell } from 'lucide-react-native';
import { Colors, Spacing, Radius, Typography, IconSize } from '@/constants/theme';
import { createVaccine } from '@/lib/VaccineApi';

export default function AddVaccinesScreen() {
  const router = useRouter();
  const { petId, veterinario_id } = useLocalSearchParams();
  const [isSaving, setIsSaving] = useState(false);
  const [nome, setNome] = useState('');
  const [dataAplicacao, setDataAplicacao] = useState('');
  const [proximaDose, setProximaDose] = useState('');
  const [observacoes, setObservacoes] = useState('');

  const handleSave = async () => {
    
    if (!nome.trim() || !dataAplicacao.trim()) {
      Alert.alert("Atenção", "Preencha o nome e a data da aplicação.");
      console.warn("Campos obrigatórios ausentes: nome ou data de aplicação.");
      return;
    }

    if (!petId) {
      Alert.alert("Erro", "ID do Pet não encontrado.");
      console.error("ID do Pet ausente nos parâmetros de navegação.");
      return;
      
    }

    try {
      console.log("Iniciando processo de salvamento da vacina...");
      setIsSaving(true);
      await createVaccine({
        pet_id: Number(petId),
        veterinario_id: veterinario_id ? String(veterinario_id) : null,
        tipo: nome,
        data_aplicacao: dataAplicacao,
        data_reforco: proximaDose || null,
        alerta_reforco: proximaDose.length > 0,
        observacao: observacoes || null,
      });

      Alert.alert("Sucesso!", "Vacina salva com sucesso.");
      router.back();
    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar a vacina.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
   <Stack.Screen options={{ headerShown: false }} />
    <SafeAreaView style={styles.safe} edges={['top']}>
      
          <View style={[styles.whiteHeader]}>
        <View style={styles.logoRow}>
          <View style={styles.logoCircle}>
            <Heart size={IconSize.lg} color={Colors.orangeMedium} fill={Colors.orangeMedium} />
          </View>
          <View style={styles.logoTextRow}>
            <Text style={styles.logoPet}>Pet </Text>
            <Text style={styles.logoLife}>Life</Text>
          </View>
          {/* Notificações*/}
        </View>
        <Pressable style={styles.bellWrap} hitSlop={12}>
          <Bell size={IconSize.lg + 2} color={Colors.textMuted} strokeWidth={2} />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>4</Text>
          </View>
        </Pressable>
      </View>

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
            editable={!isSaving}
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
            editable={!isSaving}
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
            editable={!isSaving}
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
            editable={!isSaving}
           />
        </View>


         <View style={styles.botoesContainer}>
       <CancelButton onPress={() => router.back()} />
        <SaveButton onPress={handleSave} />
         
        </View>
      
      </View>
      
        
    </View>
    </SafeAreaView>
    </>
  );
}


 const styles = StyleSheet.create({
    
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF', 
  },  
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
   whiteHeader: {
        backgroundColor: Colors.white,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.xl,
        paddingTop: Spacing.xl,
      },
      logoRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
      logoCircle: {
        width: 44, height: 44, borderRadius: Radius.pill, backgroundColor: Colors.white,
        alignItems: 'center', justifyContent: 'center',
      },
      logoTextRow: { flexDirection: 'row', alignItems: 'baseline' },
      logoPet: { fontSize: Typography.xxl - 2, fontWeight: '700', color: Colors.orangeMedium },
      logoLife: { fontSize: Typography.xxl - 2, fontWeight: '700', color: Colors.pinkMedium },
      bellWrap: { position: 'relative', padding: Spacing.xs },
      badge: {
        position: 'absolute', top: -2, right: -2, minWidth: 20, height: 20,
        borderRadius: Radius.pill, backgroundColor: Colors.pinkMedium,
        alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.xs,
      },
      badgeText: { color: Colors.white, fontSize: 11, fontWeight: '700' },
  
 
});