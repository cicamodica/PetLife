import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  ScrollView, 
  Switch,
  Pressable 
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context'; 
import { Feather } from '@expo/vector-icons';
import { useRouter, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Heart, Bell } from 'lucide-react-native';
import { Colors } from '@/constants/theme';

export default function AddTreatmentScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState('');
  const [duration, setDuration] = useState('');
  const [startDate, setStartDate] = useState('dd/mm/aaaa');
  const [endDate, setEndDate] = useState('dd/mm/aaaa');
  const [isRecurrent, setIsRecurrent] = useState(false);

  const handleSave = () => {
    console.log("Salvando:", { name, dosage, frequency, duration, startDate, endDate, isRecurrent });
    router.back();
  };

  return (
    
    <>
    <Stack.Screen options={{ headerShown: false }} />
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* === CABEÇALHO BRANCO (PET LIFE) === */}
      
      <View style={[styles.whiteHeader, { paddingTop: insets.top + 10 }]}>
        <View style={styles.logoRow}>
          <View style={styles.logoCircle}>
            <Heart size={22} color={Colors.orangeMedium} fill={Colors.orangeMedium} />
          </View>
          <View style={styles.logoTextRow}>
            <Text style={styles.logoPet}>Pet </Text>
            <Text style={styles.logoLife}>Life</Text>
          </View>
        </View>
        <Pressable style={styles.bellWrap} hitSlop={12}>
          <Bell size={26} color="#374151" strokeWidth={2} />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>4</Text>
          </View>
        </Pressable>
      </View>

      {/* === LINHA SEPARADORA === */}
      <View style={styles.separator} />
    
      {/* === TÍTULO DA TELA === */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="#1A202C" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Novo Medicamento</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView 
        style={styles.formContainer} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nome do Medicamento</Text>
          <TextInput 
            style={styles.input}
            placeholder="Ex: Antibiótico"
            placeholderTextColor="#A0AEC0"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Dosagem</Text>
          <TextInput 
            style={styles.input}
            placeholder="Ex: 500mg"
            placeholderTextColor="#A0AEC0"
            value={dosage}
            onChangeText={setDosage}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Frequência</Text>
          <TextInput 
            style={styles.input}
            placeholder="Ex: 12/12h"
            placeholderTextColor="#A0AEC0"
            value={frequency}
            onChangeText={setFrequency}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Duração</Text>
          <TextInput 
            style={styles.input}
            placeholder="Ex: 10 dias"
            placeholderTextColor="#A0AEC0"
            value={duration}
            onChangeText={setDuration}
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.inputGroup, styles.flex1, styles.marginRight10]}>
            <Text style={styles.label}>Data de Início</Text>
            <TouchableOpacity style={styles.dateInput}>
              <Text style={styles.dateText}>{startDate}</Text>
              <Feather name="calendar" size={18} color="#4A5568" />
            </TouchableOpacity>
          </View>

          <View style={[styles.inputGroup, styles.flex1]}>
            <Text style={styles.label}>Data de Término</Text>
            <TouchableOpacity style={styles.dateInput}>
              <Text style={styles.dateText}>{endDate}</Text>
              <Feather name="calendar" size={18} color="#4A5568" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.toggleGroup}>
          <View style={styles.toggleTextCol}>
            <Text style={styles.label}>Medicamento Recorrente</Text>
            <Text style={styles.toggleSubtitle}>Ex: vermífugo, antipulgas</Text>
          </View>
          <Switch
            trackColor={{ false: "#D1D5DB", true: "#E5006D" }}
            thumbColor="#FFF" 
            onValueChange={setIsRecurrent}
            value={isRecurrent}
          />
        </View>

        <View style={styles.buttonGroup}>
          <TouchableOpacity onPress={() => router.back()} style={styles.cancelButton}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
            <Text style={styles.saveButtonText}>Salvar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 10, paddingBottom: 15 },
  backButton: { padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1A202C' },
  placeholder: { width: 34 },
  formContainer: { flex: 1, backgroundColor: '#F7FAFC' },
  scrollContent: { padding: 20, paddingBottom: 40 }, // Adicionado um paddingBottom extra para o scroll não colar no pé da tela
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#4A5568', marginBottom: 8 },
  input: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#1A202C', elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.03, shadowRadius: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  flex1: { flex: 1 },
  marginRight10: { marginRight: 10 },
  dateInput: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFF', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14 },
  dateText: { fontSize: 16, color: '#1A202C' },
  toggleGroup: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFF', borderRadius: 16, padding: 20, marginBottom: 30, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 3 },
  toggleTextCol: { flex: 1, marginRight: 15 },
  toggleSubtitle: { fontSize: 12, color: '#718096', marginTop: 3 },
  buttonGroup: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, paddingBottom: 20 },
  cancelButton: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, flex: 1, marginRight: 15, paddingVertical: 16, alignItems: 'center', justifyContent: 'center' },
  cancelButtonText: { color: '#718096', fontSize: 16, fontWeight: 'bold' },
  saveButton: { backgroundColor: '#E5006D', borderRadius: 12, flex: 1, paddingVertical: 16, alignItems: 'center', justifyContent: 'center', elevation: 4, shadowColor: '#E5006D', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 6 },
  saveButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  whiteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: '#fff',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  logoTextRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  logoPet: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.orangeMedium,
  },
  logoLife: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.pinkMedium, 
  },
  bellWrap: {
    position: 'relative',
    padding: 4,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.pinkMedium,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  separator: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
});